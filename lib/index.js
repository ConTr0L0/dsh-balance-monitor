/**
 * dsh-balance-monitor — host half.
 *
 * Responsibilities:
 *  - track provider-reported LLM usage from persisted session logs and price
 *    it with the official DeepSeek price table, synchronized automatically
 *    from the vendor docs page (billing rules are plugin-managed, never
 *    user-entered);
 *  - poll provider balance/usage endpoints (DeepSeek, Zhipu GLM, OpenRouter,
 *    Tavily) and cache the results;
 *  - evaluate daily / total / request-count limits, optionally blocking new
 *    LLM requests through the `llm/stream` waterfall;
 *  - expose an RPC channel to the client half.
 *
 * @module dsh-balance-monitor
 */
import { join } from "node:path";
import { randomUUID } from "node:crypto";
import { createRequire } from "node:module";
import { resolveDshHome } from "@deepseek-ai/dsh-home-paths";
import { PREFS_VERSION, PrefsSchema, dayKey, peakStatus } from "./config.js";
import { listSessionFiles, syncSessionFile, createSessionState, foldEvent } from "./sessions.js";
import { fetchProviderBalanceWithRetry, normalizeAccountWallets, planBalanceSource } from "./balance.js";
import { emptyState, loadState, saveState } from "./store.js";
import { loadPrefs, savePrefs, redactPrefs, secretSlots } from "./prefs.js";
import { defaultPricing, fetchOfficialPricing, sanitizePricing, diffPricing } from "./pricing.js";
import { holidayYears } from "./holidays.js";
import { CHANNEL, createRpcRoute } from "./rpc.js";

/** Resolution root for the host release version reported to Platform. */
const require_ = createRequire(import.meta.url);

/** Official-pricing re-verification interval (24h). */
const PRICING_SYNC_INTERVAL_MS = 24 * 60 * 60 * 1000;
/** Re-arm a failed balance poll this soon (capped by refreshInterval). */
const BALANCE_RETRY_DELAY_MS = 10_000;
/** Same, while nothing has been shown yet — the empty plate is worth a retry sooner. */
const BALANCE_COLD_RETRY_DELAY_MS = 3000;
/** Skip a provider whose last attempt is younger than this. */
const BALANCE_MIN_INTERVAL_MS = 4000;

/** DeepSeek credential reference used by the llm-deepseek adapter. */
const DEEPSEEK_KEY_REF = "DEEPSEEK_API_KEY";

/** Deep merge JSON-compatible plain objects (later wins; arrays replaced;
 *  a literal `null` value deletes the key — the patch deletion convention). */
function deepMerge(base, patch) {
  if (patch === null) return undefined;
  if (patch === undefined || typeof patch !== "object" || Array.isArray(patch)) return patch;
  if (base === null || typeof base !== "object" || Array.isArray(base)) base = {};
  const next = { ...base };
  for (const [key, value] of Object.entries(patch)) {
    if (value === null) {
      delete next[key];
    } else {
      next[key] = deepMerge(base[key], value);
    }
  }
  return next;
}

/** Wrap an error into the RPC error branch (catch-all 'internal' code). */
function rpcError(error) {
  return {
    ok: false,
    error: { code: "internal", message: error instanceof Error ? error.message : String(error) },
  };
}

/** RPC success branch. */
function rpcOk(value) {
  return { ok: true, value };
}

/**
 * Plugin apply body.
 * @param ctx - plugin context.
 * @param config - the profile entry's `config`, parsed through {@link PrefsSchema}.
 */
export function apply(ctx, config = {}) {
  const home = resolveDshHome();
  const initialPricingState = loadState(home); // one load; reused for pricing
  const providerModelBackfill = initialPricingState.modelProviderTrackingVersion !== 2;
  if (providerModelBackfill) {
    // Re-read old logs for provider/model rows and to price DeepSeek account
    // traffic. Existing aggregates and seenIds stay intact; foldEvent repairs
    // only the account-route costs for already-counted completions.
    for (const session of Object.values(initialPricingState.sessions)) {
      session.offsets = {};
      delete session.offset;
    }
    initialPricingState.modelProviderTrackingVersion = 2;
  }
  // Preferences: the plugin's own document (lib/prefs.js), seeded from the
  // Loader-parsed Config defaults on first run.
  const storedPrefs = loadPrefs(home, config ?? {});
  const monitor = {
    home,
    state: initialPricingState,
    prefs: storedPrefs.value,
    /** Revision the client must echo back on a write (optimistic concurrency). */
    prefsRevision: storedPrefs.revision,
    /** Re-arms the poll loop after a preference change. */
    refreshPrefs: null,
    credentials: null,
    /** DSH account service (`deepseekAccount`); null when this host has none. */
    account: null,
    /** Cached host release version (Platform client metadata). */
    accountVersion: null,
    balanceCache: new Map(),
    /** In-flight balance run shared by the poll, the manual refresh and retries. */
    balanceInflight: null,
    /** One-shot timer re-arming a failed balance poll. */
    balanceRetryTimer: null,
    syncing: false,
    saveTimer: null,
    /** unrecognized session log names already warned about (dedupe key: "id::name") */
    unknownLogNames: new Set(),
    /** Official pricing (auto-synced; billing rules are plugin-managed). */
    pricing: sanitizePricing(initialPricingState.pricing) ?? defaultPricing(),
  };

  // -------------------------------------------------------------------------
  // Live completion observer (real-time freshness)
  // -------------------------------------------------------------------------

  // Events that can move the aggregates (or the metadata shown for a session).
  // Everything else — tool traffic, streaming text, goal/todo churn — only costs
  // a Set lookup instead of reaching the fold.
  const LEDGER_EVENTS = new Set(["session", "session/title", "request/header", "assistant/message", "assistant/attempt"]);

  // `session/event` fires as each event is durably appended, so a completion
  // reaches the aggregates the moment it settles instead of waiting for the next
  // log scan (previously up to `refreshInterval` seconds, default 60). Both
  // paths run the SAME fold and share `state.seenIds` — keyed on the stable
  // message.id — so whichever observes a completion first counts it once and the
  // other suppresses it: no double counting and no second accounting path.
  // Deliberately NOT a second aggregate source: the per-session cursor scan in
  // syncStats() stays authoritative for history, crash recovery, and the
  // workspace/title metadata a live Session object does not expose.
  ctx.on("session/event", (session, event) => {
    if (event === null || typeof event !== "object" || !LEDGER_EVENTS.has(event.type)) return;
    const id = session?.id;
    if (typeof id !== "string" || id === "") return;
    let accumulator = monitor.state.sessions[id];
    if (accumulator === undefined) {
      accumulator = createSessionState(id, "");
      monitor.state.sessions[id] = accumulator;
    }
    if (foldEvent(accumulator, monitor.state, event, currentPrices())) persistSoon();
  });

  // -------------------------------------------------------------------------
  // Pricing / limits helpers (pure over monitor state)
  // -------------------------------------------------------------------------

  function currentPrices() {
    return monitor.pricing;
  }

  function todayKey() {
    return dayKey(Date.now());
  }

  function evaluateLimits(now = Date.now()) {
    const limits = monitor.prefs.limits ?? {};
    const today = monitor.state.daily[todayKey()] ?? { cost: 0, requests: 0 };
    const rows = [
      {
        key: "daily",
        labelKey: "limit.daily",
        enabled: Boolean(limits.daily?.enabled),
        value: limits.daily?.value ?? 0,
        action: limits.daily?.action ?? "warn",
        current: today.cost,
      },
      {
        key: "total",
        labelKey: "limit.total",
        enabled: Boolean(limits.total?.enabled),
        value: limits.total?.value ?? 0,
        action: limits.total?.action ?? "warn",
        current: monitor.state.totals.cost,
      },
      {
        key: "requests",
        labelKey: "limit.requests",
        enabled: Boolean(limits.requests?.enabled),
        value: limits.requests?.value ?? 0,
        action: limits.requests?.action ?? "warn",
        current: monitor.state.totals.requests,
      },
    ];
    return rows.map((row) => ({
      ...row,
      exceeded: row.enabled && row.value > 0 && row.current >= row.value,
      remaining: row.enabled && row.value > 0 ? Math.max(0, row.value - row.current) : null,
      progress: row.enabled && row.value > 0 ? Math.min(1, row.current / row.value) : 0,
    }));
  }

  /** First blocking limit, or null when the next request may proceed. */
  function blockedReason() {
    for (const row of evaluateLimits()) {
      if (row.enabled && row.exceeded && row.action === "block") {
        return row.key === "requests"
          ? `dsh-balance-monitor: request limit reached (${row.value})`
          : `dsh-balance-monitor: spending limit reached (${row.key}, ${row.value})`;
      }
    }
    return null;
  }

  // -------------------------------------------------------------------------
  // Preferences persistence
  // -------------------------------------------------------------------------

  /**
   * Persist the preference document. A write failure must never take the monitor
   * down: the in-memory values stay live and the next write retries.
   */
  function persistPrefs() {
    try {
      savePrefs(monitor.home, {
        version: PREFS_VERSION,
        revision: monitor.prefsRevision,
        value: monitor.prefs,
      });
    } catch (error) {
      ctx.logger.warn("dsh-balance-monitor: prefs save failed: %s", error?.message ?? error);
    }
  }

  // -------------------------------------------------------------------------
  // Stats sync (incremental session-log replay)
  // -------------------------------------------------------------------------

  function persistSoon() {
    if (monitor.saveTimer !== null) return;
    monitor.saveTimer = setTimeout(() => {
      monitor.saveTimer = null;
      try {
        saveState(monitor.home, monitor.state);
      } catch (error) {
        ctx.logger.warn("dsh-balance-monitor: state save failed: %s", error?.message ?? error);
      }
    }, 3000);
    if (monitor.saveTimer.unref) monitor.saveTimer.unref();
  }
  if (providerModelBackfill) persistSoon();

  async function syncStats() {
    if (monitor.syncing) return;
    monitor.syncing = true;
    try {
      const files = listSessionFiles(join(monitor.home, "sessions"), (sessionId, fileName) => {
        const key = `${sessionId}::${fileName}`;
        if (monitor.unknownLogNames.has(key)) return;
        monitor.unknownLogNames.add(key);
        ctx.logger.warn(
          "dsh-balance-monitor: unrecognized session log format %s in session %s — update the plugin or its usage is under-counted",
          fileName,
          sessionId,
        );
      });
      let changed = false;
      for (const entry of files) {
        let session = monitor.state.sessions[entry.id];
        if (!session) {
          session = createSessionState(entry.id, entry.workspace);
          monitor.state.sessions[entry.id] = session;
          changed = true;
        }
        if (syncSessionFile(session, monitor.state, currentPrices(), entry.file, entry.fileName)) changed = true;
      }
      if (changed) persistSoon();
    } catch (error) {
      ctx.logger.warn("dsh-balance-monitor: stats sync failed: %s", error?.message ?? error);
    } finally {
      monitor.syncing = false;
    }
  }

  // -------------------------------------------------------------------------
  // Official pricing sync (billing rules are plugin-managed, never user-set)
  // -------------------------------------------------------------------------

  /** Verify the published price table against the official docs page. */
  async function refreshOfficialPricing() {
    const result = await fetchOfficialPricing();
    if (result.ok) {
      const previous = monitor.pricing;
      monitor.pricing = result.pricing;
      monitor.state.pricing = result.pricing;
      // When the published rules changed against the last officially synced
      // table, queue a one-shot popup with the before/after diff. The client
      // shows it on its next overview fetch and acks it once seen. Only a
      // genuine deepseek-docs snapshot counts as "previous" — the built-in
      // defaults are fallback values, not a rule change.
      if (previous?.source === "deepseek-docs" && diffPricing(previous, result.pricing).any) {
        monitor.state.pricingNotice = {
          fetchedAt: Date.now(),
          old: sanitizePricing(previous),
          new: sanitizePricing(result.pricing),
        };
        ctx.logger.info("dsh-balance-monitor: official pricing changed — notice queued for display");
      }
      persistSoon();
      ctx.logger.info("dsh-balance-monitor: official pricing synced (%d models)", Object.keys(result.pricing.models).length);
      // ponytail: once per daily sync - a real reminder to extend the table.
      const bjYear = new Date(Date.now() + 8 * 3600_000).getUTCFullYear();
      if (!holidayYears().includes(bjYear)) {
        ctx.logger.warn(
          "dsh-balance-monitor: no Chinese holiday table for %d - statutory holidays bill at peak prices; add it to lib/holidays.js",
          bjYear,
        );
      }
    } else {
      ctx.logger.warn("dsh-balance-monitor: official pricing sync failed: %s", result.error);
    }
    return result;
  }

  // -------------------------------------------------------------------------
  // Balance polling
  // -------------------------------------------------------------------------

  /** Host release version for the Platform client metadata (cached, best effort). */
  function hostVersion() {
    if (monitor.accountVersion !== null) return monitor.accountVersion;
    let version = "0.0.0";
    try {
      version = require_("@deepseek-ai/dsh-home-paths/package.json").version ?? version;
    } catch {
      /* not resolvable from this plugin — the header value is informational */
    }
    monitor.accountVersion = version;
    return version;
  }

  /** `AccountClientMetadata` for one Host-side Platform call. */
  function accountClient() {
    return {
      version: hostVersion(),
      locale: Intl.DateTimeFormat().resolvedOptions().locale || "en-US",
      timezoneOffsetSeconds: -new Date().getTimezoneOffset() * 60,
    };
  }

  /**
   * Read the balance of the logged-in DSH account.
   *
   * `getBalance` answers null while signed out, `{ status: "failed" }` when the
   * Platform query failed, and the wallet projection when it succeeded. A failed
   * query must never become a zero balance, so the outcomes stay distinct.
   */
  async function probeAccountBalance() {
    if (monitor.account === null) return { state: "unsupported" };
    let details;
    try {
      details = await monitor.account.getBalance(accountClient());
    } catch (error) {
      return { state: "failed", error: error instanceof Error ? error.message : String(error) };
    }
    if (details === null || details === undefined) return { state: "signed-out" };
    if (details.status !== "ready") return { state: "failed", error: "account balance query failed" };
    const result = normalizeAccountWallets(details.value, details.bonusWallets);
    return result.ok ? { state: "ready", result } : { state: "failed", error: result.error };
  }

  /**
   * Poll a provider that has only an API-key path.
   * @returns the normalized balance plus `configured`; a missing key is not an error.
   */
  async function pollApiKeyProvider(provider) {
    const key = await providerKey(provider);
    if (!key) return { ok: false, error: "no-api-key", configured: false };
    const config = monitor.prefs.providers?.[provider] ?? {};
    const result = await fetchProviderBalanceWithRetry(provider, config.baseURL, key);
    return { ...result, configured: true, source: "key" };
  }

  /**
   * Poll DeepSeek over the path the preference selects: the DSH account login
   * (Platform wallets, no key required) or the API key. "auto" prefers the
   * account and falls back to the key, so a signed-out user with a key keeps
   * working and a signed-in user needs no key at all.
   */
  async function pollDeepSeek() {
    const config = monitor.prefs.providers?.deepseek ?? {};
    const source = config.source ?? "auto";
    const key = await providerKey("deepseek");
    const probe = source === "key" ? { state: "unsupported" } : await probeAccountBalance();
    const plan = planBalanceSource(source, probe.state, key !== "");
    if (plan.use === "account") return { ...probe.result, configured: true, source: "account" };
    if (plan.use === "key") {
      const result = await fetchProviderBalanceWithRetry("deepseek", config.baseURL, key);
      return { ...result, configured: true, source: "key" };
    }
    return { ok: false, error: plan.error, configured: plan.configured, retryable: false, source: "account" };
  }

  /** Resolve one provider's credentials (DeepSeek falls back to DSH creds). */
  async function providerKey(provider) {
    const config = monitor.prefs.providers?.[provider];
    if (provider === "deepseek") {
      if (config?.apiKey) return config.apiKey;
      try {
        const resolved = await monitor.credentials?.resolve(DEEPSEEK_KEY_REF);
        if (resolved?.value) return resolved.value;
      } catch {
        /* credentials unavailable */
      }
      return "";
    }
    return config?.apiKey ?? "";
  }

  /**
   * Publish a failed poll without discarding the last known balance.
   *
   * A momentary provider outage (or a local TLS scanner breaking the
   * connection) must not blank the sidebar: the last successful snapshot is
   * kept, flagged `stale`, and re-published until a poll succeeds again.
   */
  function failedBalanceEntry(previous, result) {
    const lastGood = previous !== undefined && (previous.ok === true || typeof previous.total === "number") ? previous : null;
    return {
      ...(lastGood ?? {}),
      ...result,
      ok: false,
      configured: true,
      stale: lastGood !== null,
      failedAt: Date.now(),
      attemptedAt: Date.now(),
      fetchedAt: lastGood?.fetchedAt ?? 0,
    };
  }

  /**
   * Re-arm a failed poll well before the next scheduled tick. Only transport
   * failures qualify: a rejected credential or request (401/403) must not
   * hammer the provider every few seconds.
   */
  function scheduleBalanceRetry(cold = false) {
    if (monitor.balanceRetryTimer !== null) return;
    const ceiling = Math.min(BALANCE_RETRY_DELAY_MS, (monitor.prefs.refreshInterval ?? 60) * 1000);
    const delay = cold ? Math.min(BALANCE_COLD_RETRY_DELAY_MS, ceiling) : ceiling;
    monitor.balanceRetryTimer = setTimeout(() => {
      monitor.balanceRetryTimer = null;
      void refreshBalance(true);
    }, delay);
    if (monitor.balanceRetryTimer.unref) monitor.balanceRetryTimer.unref();
  }

  /**
   * Refresh every configured provider's balance. Concurrent callers — the poll
   * tick, the manual refresh button, a retry — share one in-flight run, so a
   * burst of clicks cannot stack provider requests.
   */
  async function refreshBalance(force = false) {
    if (monitor.balanceInflight !== null) return monitor.balanceInflight;
    monitor.balanceInflight = refreshBalanceOnce(force).finally(() => {
      monitor.balanceInflight = null;
    });
    return monitor.balanceInflight;
  }

  async function refreshBalanceOnce(force) {
    for (const provider of Object.keys(monitor.prefs.providers ?? {})) {
      const cached = monitor.balanceCache.get(provider);
      if (!force && cached?.attemptedAt && Date.now() - cached.attemptedAt < BALANCE_MIN_INTERVAL_MS) continue;
      try {
        // DeepSeek has two credential paths (account login or API key); every
        // other provider has only its own key.
        const result = provider === "deepseek" ? await pollDeepSeek() : await pollApiKeyProvider(provider);
        if (!result.configured) {
          monitor.balanceCache.set(provider, {
            ok: false,
            fetchedAt: Date.now(),
            attemptedAt: Date.now(),
            error: result.error,
            configured: false,
          });
          continue;
        }
        if (result.ok) {
          if (cached?.ok === false) ctx.logger.info("dsh-balance-monitor: %s balance restored", provider);
          monitor.balanceCache.set(provider, {
            ...result,
            fetchedAt: Date.now(),
            attemptedAt: Date.now(),
            configured: true,
          });
        } else {
          if (cached?.ok !== false) {
            ctx.logger.warn("dsh-balance-monitor: %s balance fetch failed: %s", provider, result.error);
          }
          const entry = failedBalanceEntry(cached, result);
          monitor.balanceCache.set(provider, entry);
          if (result.retryable !== false) scheduleBalanceRetry(typeof entry.total !== "number");
        }
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        if (cached?.ok !== false) {
          ctx.logger.warn("dsh-balance-monitor: %s balance fetch failed: %s", provider, message);
        }
        const entry = failedBalanceEntry(cached, { ok: false, error: message, retryable: true });
        monitor.balanceCache.set(provider, entry);
        scheduleBalanceRetry(typeof entry.total !== "number");
      }
    }
  }

  // -------------------------------------------------------------------------
  // LLM request interception (spending-limit enforcement)
  // -------------------------------------------------------------------------

  ctx.on("llm/stream", (options, next) => {
    if (monitor.prefs.enabled) {
      const reason = blockedReason();
      if (reason !== null) {
        const error = new Error(reason);
        error.name = "BalanceLimitExceeded";
        throw error;
      }
    }
    const stream = next();
    // DSH does not persist these calls' usage in assistant/message. Ordinary
    // replies and failed attempts remain owned by the durable event fold.
    if (options.purpose !== "session-title" && options.purpose !== "compaction") return stream;
    return (async function* () {
      let accounted = false;
      const id = `aux:${randomUUID()}`;
      for await (const chunk of stream) {
        if (!accounted && chunk.type === "usage") {
          const sessionId = options.sessionId;
          const session = typeof sessionId === "string" && sessionId
            ? (monitor.state.sessions[sessionId] ??= createSessionState(sessionId, ""))
            : createSessionState("", "");
          // Accounting input only: never append a synthetic event to DSH logs.
          accounted = foldEvent(session, monitor.state, {
            type: "assistant/message",
            time: Date.now(),
            data: {
              message: { id, source: { provider: options.provider, model: options.model } },
              usage: chunk.usage,
            },
          }, currentPrices());
          if (accounted) persistSoon();
        }
        yield chunk;
      }
    })();
  }, { global: true });

  // -------------------------------------------------------------------------
  // Credentials + poll loop + pricing verification
  // -------------------------------------------------------------------------

  // DeepSeek falls back to the DSH credential when no key is configured here.
  ctx.inject(["credentials"], (sctx) => {
    monitor.credentials = sctx.credentials;
  });

  // The account-login path (DSH 0.2+). Optional on purpose: a host without the
  // account provider leaves this null and the plugin keeps using the API key.
  ctx.inject(["deepseekAccount"], (sctx) => {
    monitor.account = sctx.deepseekAccount ?? null;
  });

  // Poll loop: re-arms whenever the preferences change (refreshInterval included),
  // so new limits and intervals apply live.
  let timer = null;
  const arm = () => {
    if (timer !== null) clearInterval(timer);
    const seconds = monitor.prefs.refreshInterval ?? 60;
    timer = setInterval(() => {
      void refreshBalance(false);
      void syncStats();
    }, seconds * 1000);
    if (timer.unref) timer.unref();
    void refreshBalance(false);
    void syncStats();
  };
  monitor.refreshPrefs = arm;
  arm();

  // Official pricing verification: on boot, then daily.
  void refreshOfficialPricing();
  const pricingTimer = setInterval(() => void refreshOfficialPricing(), PRICING_SYNC_INTERVAL_MS);
  if (pricingTimer.unref) pricingTimer.unref();

  ctx.effect(
    () => () => {
      monitor.refreshPrefs = null;
      if (timer !== null) clearInterval(timer);
      if (monitor.balanceRetryTimer !== null) clearTimeout(monitor.balanceRetryTimer);
      clearInterval(pricingTimer);
      void refreshBalance(true);
      void syncStats();
      persistSoon();
    },
    "dsh-balance-monitor: poll + pricing timers",
  );

  // -------------------------------------------------------------------------
  // Client RPC route (DSH 0.2: the plugin mounts its own fenced web route)
  // -------------------------------------------------------------------------

  ctx.inject(["webServer"], (sctx) => {
    /**
     * Persist a config write with optimistic concurrency: on a stale-revision
     * conflict, refresh the descriptor and retry once (the client may have
     * re-queued a save while another write landed — e.g. a debounced patch
     * racing a secret update).
     */
    const saveConfig = async (expectedRevision, buildMerged) => {
      const run = async (revision) => {
        if (typeof revision === "number" && revision !== monitor.prefsRevision) {
          const error = new Error("preferences changed elsewhere; reload the page and retry");
          error.code = "SETTINGS_CONFLICT";
          throw error;
        }
        monitor.prefs = PrefsSchema(buildMerged());
        monitor.prefsRevision += 1;
        persistPrefs();
        monitor.refreshPrefs?.();
        return true;
      };
      try {
        return await run(expectedRevision);
      } catch (error) {
        if (error?.code !== "SETTINGS_CONFLICT") throw error;
        // The stored revision is authoritative and local, so the retry always
        // reads it live rather than a cached descriptor.
        return await run(monitor.prefsRevision);
      }
    };

    const handler = async (endpoint, payload) => {
      try {
        switch (endpoint) {
          case "overview": {
            return rpcOk({
              enabled: monitor.prefs.enabled,
              refreshInterval: monitor.prefs.refreshInterval,
              providers: Object.fromEntries(monitor.balanceCache.entries()),
              display: monitor.prefs.display,
              today: monitor.state.daily[todayKey()] ?? { cost: 0, requests: 0, models: {} },
              totals: monitor.state.totals,
              sessionCount: Object.keys(monitor.state.sessions).length,
              models: monitor.state.models ?? {},
              lastEventAt: monitor.state.lastEventAt,
              limits: evaluateLimits(),
              peak: {
                status: peakStatus(Date.now(), currentPrices().peakWindows, currentPrices().weekendOffPeak),
                windows: currentPrices().peakWindows,
                offPeakFactor: currentPrices().offPeakFactor,
                weekendOffPeak: currentPrices().weekendOffPeak !== false,
              },
              pricing: {
                source: monitor.pricing.source,
                fetchedAt: monitor.pricing.fetchedAt,
                modelCount: Object.keys(monitor.pricing.models).length,
              },
              pricingNotice: monitor.state.pricingNotice ?? null,
              savedAt: monitor.state.savedAt,
            });
          }
          case "refresh": {
            await refreshBalance(true);
            return rpcOk({ refreshedAt: Date.now() });
          }
          case "sessions": {
            const limit = typeof payload?.limit === "number" ? payload.limit : 200;
            const rows = Object.values(monitor.state.sessions)
              .filter((session) => session.cost > 0 || session.requests > 0)
              .sort((a, b) => (b.lastEvent ?? 0) - (a.lastEvent ?? 0))
              .slice(0, limit)
              .map((session) => ({
                id: session.id,
                title: session.title,
                workspace: session.workspace,
                cost: session.cost,
                requests: session.requests,
                firstEvent: session.firstEvent,
                lastEvent: session.lastEvent,
                parentSession: session.parentSession ?? "",
                tokens: session.tokens,
                models: session.requestsByModel,
              }));
            return rpcOk({ rows, total: Object.keys(monitor.state.sessions).length });
          }
          case "history": {
            return rpcOk({
              daily: monitor.state.daily,
              totals: monitor.state.totals,
            });
          }
          case "config/get": {
            // Secrets never cross the wire: the client receives the value with
            // every `apiKey` removed plus a {path, set} slot per provider.
            return rpcOk({
              value: redactPrefs(monitor.prefs),
              secrets: secretSlots(monitor.prefs),
              revision: monitor.prefsRevision,
            });
          }
          case "config/patch": {
            const patch = payload?.patch;
            if (!patch || typeof patch !== "object") throw new TypeError("patch must be an object");
            const ok = await saveConfig(payload?.revision, () => deepMerge(monitor.prefs, patch));
            return rpcOk({ ok });
          }
          case "config/setSecret": {
            const path = payload?.path;
            if (!Array.isArray(path) || path.length === 0) throw new TypeError("path must be a non-empty array");
            const value = typeof payload?.value === "string" ? payload.value : "";
            const ok = await saveConfig(payload?.revision, () => deepMerge(monitor.prefs, setPath({}, path, value)));
            return rpcOk({ ok });
          }
          case "pricing-notice/ack": {
            // The user has seen the before/after popup; clear it for good.
            monitor.state.pricingNotice = null;
            persistSoon();
            return rpcOk({ ok: true });
          }
          case "stats/reset": {
            monitor.state = emptyState();
            monitor.balanceCache.clear();
            persistSoon();
            return rpcOk({ ok: true });
          }
          default:
            return rpcError(new Error(`unknown endpoint: ${endpoint}`));
        }
      } catch (error) {
        return rpcError(error);
      }
    };
    // DSH exposes no `connection` service to profile plugins, so the channel
    // is an ordinary fenced prefix route on the shared web server; the client
    // half POSTs to `${CHANNEL}/<endpoint>` (see lib/rpc.js for the wire contract).
    return sctx.webServer.register(
      createRpcRoute({
        // DSH 0.3 removed `webRuntime`; the web-startup service owns
        // `--trusted-host` authorities now. Read it lazily so the route keeps
        // working in isolated host harnesses that only provide webServer.
        trustedHosts: () => ctx.get?.("webStartup")?.trustedHosts ?? [],
        handler,
        logger: ctx.logger,
      }),
    );
  });
}

/** Build a nested {path[0]: {path[1]: ... value}} object for a dotted path. */
function setPath(root, path, value) {
  const [head, ...rest] = path;
  if (rest.length === 0) {
    root[head] = value;
  } else {
    root[head] = setPath({}, rest, value);
  }
  return root;
}

/**
 * The plugin's Config: DSH parses the profile entry's `config` through it, and
 * the settings service projects it into the plugin's form (see lib/config.js).
 */
export { PrefsSchema, PrefsSchema as Config };
