window.__ModuleLoader__.load({
	id: "dsh-balance-monitor",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

// src/client/index.tsx
var index_exports = {};
__export(index_exports, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(index_exports);

// src/client/api.ts
var RpcError = class extends Error {
};
function createRpc() {
  const call = async (endpoint, payload) => {
    const response = await fetch(`/dsh-balance-monitor/${endpoint}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      credentials: "same-origin",
      body: JSON.stringify(payload ?? {})
    });
    if (!response.ok) throw new RpcError(`RPC ${endpoint} failed: HTTP ${response.status}`);
    const body = await response.json();
    if (!body.ok) throw new RpcError(body.error?.message ?? `RPC ${endpoint} failed`);
    return body.value;
  };
  return call;
}

// src/client/styles.ts
var CSS = `
/* ---- sidebar oval floating plate (full row, above Settings) ---- */
.bm-widget{display:flex;align-items:center;gap:7px;width:100%;height:44px;padding:0 12px;border-radius:999px;cursor:pointer;color:var(--dsw-alias-label-primary);min-width:0;user-select:none;box-sizing:border-box;position:relative;overflow:hidden;background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-l2);box-shadow:0 3px 14px color-mix(in srgb,var(--dsw-alias-label-primary) 8%,transparent);transition:background .14s,border-color .14s,box-shadow .14s}
.bm-widget:hover{background:var(--dsw-alias-interactive-bg-hover);border-color:var(--dsw-alias-border-l1);box-shadow:0 5px 18px color-mix(in srgb,var(--dsw-alias-label-primary) 12%,transparent)}
.bm-widget[data-active="true"]{background:var(--dsw-alias-interactive-bg-hover);border-color:var(--dsw-alias-border-l1)}
/* collapsed rail: vertical oval plate (peak dot + balance only) */
.bm-widget-rail{flex-direction:column;align-items:center;justify-content:center;gap:8px;width:36px;height:84px;min-width:36px;max-width:36px;padding:10px 0}
.bm-rail-trend{display:grid;place-items:center;width:18px;height:18px}
.bm-rail-trend>i{width:9px;height:9px;border-radius:50%;background:var(--dsw-alias-state-success-primary,var(--dsw-alias-label-secondary))}
.bm-rail-trend[data-status="peak"]>i{background:var(--dsw-alias-state-warning-primary,#D97706)}
.bm-rail-balance{font-size:9px;font-weight:600;letter-spacing:.01em;color:var(--dsw-alias-label-primary);white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis}
.bm-rail-balance[data-warn="true"]{color:var(--dsw-alias-state-warning-primary,var(--dsw-alias-label-secondary))}
.bm-rail-balance[data-critical="true"]{color:var(--dsw-alias-state-error-primary)}
.bm-pill-main{flex:1;min-width:0;display:flex;align-items:center;gap:8px;overflow:hidden}
.bm-primary{font-size:13px;font-weight:600;color:var(--dsw-alias-label-primary);white-space:nowrap;letter-spacing:.01em}
.bm-secondary{font-size:11px;color:var(--dsw-alias-label-secondary);white-space:nowrap;min-width:0;overflow:hidden;text-overflow:ellipsis}
.bm-primary[data-warn="true"],.bm-secondary[data-warn="true"]{color:var(--dsw-alias-state-warning-primary,var(--dsw-alias-label-secondary))}
.bm-primary[data-critical="true"],.bm-critical{color:var(--dsw-alias-state-error-primary)!important}
/* last known balance: keep the number readable, mark it as not fresh */
.bm-primary[data-stale="true"],.bm-rail-balance[data-stale="true"]{opacity:.68}
/* peak/off-peak oval tag (left of the plate) */
.bm-trend{flex:none;display:inline-flex;align-items:center;gap:4px;font-size:10px;line-height:1;padding:4px 8px;border-radius:999px;white-space:nowrap}
.bm-trend>i{width:5px;height:5px;border-radius:50%;background:currentColor}
.bm-trend[data-status="off-peak"]{color:var(--dsw-alias-state-success-primary,#16A34A);background:color-mix(in srgb,var(--dsw-alias-state-success-primary,#16A34A) 12%,transparent)}
.bm-trend[data-status="peak"]{color:var(--dsw-alias-state-warning-primary,#D97706);background:color-mix(in srgb,var(--dsw-alias-state-warning-primary,#D97706) 16%,transparent)}
/* bottom quota strip inside the plate */
.bm-strip{position:absolute;left:14px;right:14px;bottom:5px;height:3px;border-radius:99px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 14%,transparent);overflow:hidden;pointer-events:none}
.bm-strip>i{display:block;height:100%;background:var(--dsw-alias-label-primary);border-radius:99px}
.bm-strip[data-warn="true"]{background:color-mix(in srgb,var(--dsw-alias-state-warning-primary,var(--dsw-alias-label-primary)) 22%,transparent)}
.bm-strip[data-warn="true"]>i{background:var(--dsw-alias-state-warning-primary,var(--dsw-alias-label-secondary))}
.bm-strip[data-critical="true"]>i{background:var(--dsw-alias-state-error-primary)}
.bm-iconbtn{appearance:none;border:0;background:0;color:var(--dsw-alias-label-secondary);width:24px;height:24px;padding:0;display:grid;place-items:center;border-radius:8px;cursor:pointer;flex:none}
.bm-iconbtn:hover:not(:disabled){color:var(--dsw-alias-label-primary);background:var(--dsw-alias-interactive-bg-hover)}
.bm-iconbtn:disabled{opacity:.4;cursor:default}
.bm-iconbtn svg{width:14px;height:14px}
/* ---- frosted-glass floating window ---- */
.bm-popover{position:fixed;z-index:50;display:flex;flex-direction:column;background:color-mix(in srgb,var(--dsw-alias-bg-layer-3) 42%,transparent);backdrop-filter:blur(24px) saturate(1.3);-webkit-backdrop-filter:blur(24px) saturate(1.3);border:1px solid color-mix(in srgb,var(--dsw-alias-label-primary) 14%,transparent);border-radius:24px;box-shadow:0 18px 48px color-mix(in srgb,var(--dsw-alias-label-primary) 24%,transparent);overflow:hidden}
.bm-pop-header{flex:none;display:flex;align-items:center;gap:6px;padding:10px 12px;border-bottom:1px solid color-mix(in srgb,var(--dsw-alias-label-primary) 8%,transparent);cursor:grab;user-select:none}
.bm-pop-header:active{cursor:grabbing}
.bm-popover[data-dragging],.bm-popover[data-resizing]{user-select:none}
.bm-popover[data-resizing]{pointer-events:none}
.bm-popover[data-resizing] .bm-pop-resize{pointer-events:auto}
.bm-pop-resize{position:absolute;right:3px;bottom:3px;width:22px;height:22px;cursor:nwse-resize;z-index:7;display:grid;place-items:end}
.bm-pop-resize::after{content:"";width:11px;height:11px;border-right:2.5px solid color-mix(in srgb,var(--dsw-alias-label-primary) 60%,transparent);border-bottom:2.5px solid color-mix(in srgb,var(--dsw-alias-label-primary) 60%,transparent);border-radius:2px}
.bm-pop-resize::before{content:"";position:absolute;right:6px;bottom:6px;width:7px;height:7px;border-right:2px solid color-mix(in srgb,var(--dsw-alias-label-primary) 35%,transparent);border-bottom:2px solid color-mix(in srgb,var(--dsw-alias-label-primary) 35%,transparent);border-radius:2px}
.bm-popover[data-size="narrow"] .bm-quota-grid{grid-template-columns:1fr}
.bm-popover[data-size="narrow"] .bm-big{font-size:24px}
.bm-popover[data-size="narrow"] .bm-model-chips{gap:4px}
.bm-popover[data-size="narrow"] .bm-model-chip{font-size:10px}
.bm-popover[data-size="narrow"] .bm-trend{font-size:9px;padding:3px 6px}
.bm-provider-chip{display:inline-flex;align-items:center;gap:6px;padding:3px 10px 3px 8px;border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-bg-layer-2) 70%,transparent);border:1px solid color-mix(in srgb,var(--dsw-alias-label-primary) 10%,transparent)}
.bm-pop-select{appearance:none;border:0;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;font-size:12px;font-weight:500;outline:none;padding:2px 4px;cursor:pointer;border-radius:8px}
.bm-pop-select option{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-3)}
.bm-pop-body{overflow-y:auto;flex:1;min-height:0;padding:14px;display:flex;flex-direction:column;gap:12px}
.bm-card{border:1px solid color-mix(in srgb,var(--dsw-alias-label-primary) 9%,transparent);border-radius:18px;background:color-mix(in srgb,var(--dsw-alias-bg-layer-2) 55%,transparent);padding:12px 14px;display:flex;flex-direction:column;gap:7px;min-width:0}
.bm-card-label{font-size:11px;color:var(--dsw-alias-label-secondary)}
.bm-card-head{display:flex;align-items:center;justify-content:space-between;gap:10px;min-width:0}
.bm-card-meta{font-size:10px;color:var(--dsw-alias-label-tertiary)}
.bm-card-meta-row{display:flex;justify-content:space-between;gap:10px;font-size:10px;color:var(--dsw-alias-label-secondary)}
.bm-big{font-size:28px;font-weight:600;color:var(--dsw-alias-label-primary);letter-spacing:.01em;line-height:1.15}
.bm-big-mid{font-size:22px}
.bm-big[data-warn="true"]{color:var(--dsw-alias-state-warning-primary,var(--dsw-alias-label-secondary))}
.bm-quota-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.bm-quota-grid>div{display:flex;flex-direction:column;gap:2px;min-width:0}
.bm-quota-grid span{font-size:10px;color:var(--dsw-alias-label-tertiary)}
.bm-quota-grid strong{font-size:14px;font-weight:600;color:var(--dsw-alias-label-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bm-quota-track{height:6px;border-radius:99px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 12%,transparent);overflow:hidden}
.bm-quota-track>i{display:block;height:100%;background:var(--dsw-alias-button-primary-fill,var(--dsw-alias-label-primary));border-radius:99px}
.bm-model-chips{display:flex;flex-wrap:wrap;gap:6px}
.bm-model-chip{display:inline-flex;align-items:center;gap:5px;font-size:11px;color:var(--dsw-alias-label-secondary);padding:3px 9px;border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-bg-layer-3) 70%,transparent);white-space:nowrap}
.bm-model-chip>i,.bm-model-name>i{width:7px;height:7px;border-radius:50%;flex:none}
.bm-model-name{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:500;color:var(--dsw-alias-label-primary);min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bm-model-tag{font-size:9px;color:var(--dsw-alias-label-secondary);padding:2px 7px;border-radius:999px;border:1px solid color-mix(in srgb,var(--dsw-alias-label-primary) 12%,transparent);flex:none}
.bm-models{display:flex;flex-direction:column;gap:8px}
.bm-row{display:flex;align-items:center;justify-content:space-between;gap:10px;min-width:0}
.bm-row>span:first-child{color:var(--dsw-alias-label-secondary);font-size:11px;flex:none}
.bm-row>span:last-child{color:var(--dsw-alias-label-primary);font-size:12px;text-align:right;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
/* charts + heatmap */
.bm-chart{display:flex;align-items:flex-end;gap:6px;height:160px;padding-top:4px;position:relative}
.bm-chart-col{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;gap:4px;height:100%;justify-content:flex-end;position:relative}
.bm-chart-bar{width:100%;max-width:26px;border-radius:6px 6px 3px 3px;background:var(--dsw-alias-label-primary);opacity:.85;min-height:2px}
.bm-chart-bar[data-active="true"]{background:var(--dsw-alias-button-primary-fill,var(--dsw-alias-label-primary))}
.bm-chart-label{font-size:10px;color:var(--dsw-alias-label-tertiary);white-space:nowrap}
.bm-chart-value{font-size:9px;color:var(--dsw-alias-label-tertiary);white-space:nowrap}
.bm-stack{width:100%;max-width:26px;display:flex;flex-direction:column-reverse;border-radius:6px 6px 3px 3px;overflow:hidden;min-height:2px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 6%,transparent)}
.bm-stack>i{display:block;width:100%;min-height:2px}
.bm-stacked-chart{width:100%;min-width:0}
.bm-stacked-main{display:flex;align-items:stretch;height:190px;gap:8px}
.bm-stacked-plot{position:relative;flex:1;min-width:0;height:100%}
.bm-stacked{position:absolute;inset:0;display:flex;align-items:stretch;gap:2px;height:100%;padding:0;z-index:1}
.bm-stacked .bm-chart-col{height:100%;gap:0;justify-content:flex-end}
.bm-stack-area{position:absolute;inset:8px 0 26px;display:flex;align-items:flex-end;justify-content:center}
.bm-stacked .bm-stack{position:absolute;bottom:0;width:100%;max-width:28px;max-height:100%;border-radius:3px 3px 0 0}
.bm-stacked .bm-stack>i{min-height:0}
.bm-stacked .bm-chart-value{position:absolute;z-index:2;max-width:100%;overflow:hidden;text-overflow:ellipsis;flex-shrink:0}
.bm-stacked .bm-chart-label{position:absolute;bottom:2px;font-size:10px}
.bm-stacked-overlay{position:absolute;inset:8px 0 26px;width:100%;height:calc(100% - 34px);overflow:visible;z-index:2;pointer-events:none}
.bm-chart-gridline{stroke:color-mix(in srgb,var(--dsw-alias-label-primary) 10%,transparent);stroke-width:1;vector-effect:non-scaling-stroke}
.bm-cache-line{fill:none;stroke:#8295ff;stroke-width:2;vector-effect:non-scaling-stroke;stroke-linecap:round;stroke-linejoin:round}
.bm-stacked-axis{display:flex;flex-direction:column;justify-content:space-between;flex:none;width:48px;padding:8px 0 26px;font-size:10px;color:var(--dsw-alias-label-tertiary)}
.bm-stacked-axis span{white-space:nowrap;text-align:right}
.bm-stacked-axis-right{width:34px}
.bm-stacked-axis-right span{text-align:left}
.bm-stacked-legend{gap:8px 14px}
.bm-stacked-legend>button{appearance:none;display:inline-flex;align-items:center;gap:5px;border:0;padding:0;background:none;color:var(--dsw-alias-label-secondary);font:inherit;font-size:10px;cursor:pointer;white-space:nowrap}
.bm-stacked-legend>button[data-on]{color:var(--dsw-alias-label-primary)}
.bm-stacked-legend>button:not([data-on]){opacity:.45}
.bm-stacked-legend>button:hover{color:var(--dsw-alias-label-primary)}
.bm-stacked-legend>button:focus-visible{outline:2px solid var(--dsw-alias-border-l3);outline-offset:3px;border-radius:3px}
.bm-stacked .bm-stack>i[data-dim]{opacity:.22}
.bm-stacked .bm-stack>i[data-highlight]{filter:brightness(1.28);opacity:1}
.bm-legend{display:flex;flex-wrap:wrap;gap:6px 10px;margin-top:8px;position:static}
.bm-legend span{display:inline-flex;align-items:center;gap:5px;font-size:10px;color:var(--dsw-alias-label-secondary)}
.bm-legend i{width:7px;height:7px;border-radius:50%}
.bm-legend-col{flex-direction:column;gap:6px;flex:1;min-width:0}
.bm-legend-row{display:flex;align-items:center;justify-content:space-between;gap:10px;min-width:0;outline-offset:2px}.bm-legend-row[data-active] .bm-legend-name,.bm-legend-row[data-active] .bm-legend-num{color:var(--dsw-alias-label-primary);font-weight:600}.bm-legend-row:focus-visible{outline:2px solid var(--dsw-alias-border-l3);border-radius:4px}
.bm-legend-name{display:inline-flex;align-items:center;gap:6px;font-size:13px;color:var(--dsw-alias-label-secondary);min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.bm-legend-num{font-size:12px;color:var(--dsw-alias-label-primary);white-space:nowrap}
.bm-legend-num small{color:var(--dsw-alias-label-tertiary);margin-left:4px;font-size:11px}
.bm-donut-wrap{display:flex;align-items:center;gap:16px;min-width:0}
.bm-donut{width:210px;height:210px;flex:none}.bm-donut-segment{cursor:pointer;transition:stroke-width .14s,opacity .14s,filter .14s}.bm-donut-segment[data-dim]{opacity:.32}.bm-donut-segment[data-active]{filter:brightness(1.2)}
.bm-donut-total{font-size:14px;font-weight:600;fill:var(--dsw-alias-label-primary)}
.bm-donut-sub{font-size:7px;fill:var(--dsw-alias-label-tertiary)}
.bm-heat-scroll{padding:26px 2px 2px;overflow-x:auto}
.bm-heat-wrap{width:144px;max-width:100%}
.bm-heat-scroll[data-days] .bm-heat-wrap{width:100%}
.bm-heat-scroll[data-year] .bm-heat-wrap{width:100%;min-width:600px}
.bm-heat-scroll[data-month] .bm-heat-wrap{width:100%}
.bm-heat-scroll[data-month] .bm-heat{grid-template-columns:repeat(7,minmax(0,1fr));grid-template-rows:repeat(var(--bm-heat-weeks),auto);grid-auto-flow:row}
.bm-heat-scroll[data-month] .bm-heat-months{grid-template-columns:repeat(7,minmax(0,1fr))}
.bm-heat{display:grid;grid-template-columns:repeat(var(--bm-heat-weeks),minmax(0,1fr));grid-template-rows:repeat(var(--bm-heat-rows,7),auto);grid-auto-flow:column;gap:3px}
.bm-heat-months{display:grid;grid-template-columns:repeat(var(--bm-heat-weeks),minmax(0,1fr));gap:3px;margin-top:10px;font-size:10px;color:var(--dsw-alias-label-tertiary)}
.bm-heat-months>span{white-space:nowrap}
.bm-heat-cell{aspect-ratio:1;border-radius:3px;display:block;background:color-mix(in srgb,var(--dsw-alias-label-primary) 8%,var(--dsw-alias-bg-layer-3));cursor:default;position:relative;overflow:visible;outline-offset:2px}
.bm-heat-cell:focus-visible{outline:2px solid var(--bm-heat-accent,#008cff)}
.bm-heat-cell[data-today="true"]{box-shadow:0 0 0 1px var(--dsw-alias-border-l1)}
.bm-heat-empty{visibility:hidden}
.bm-heat-cell[data-tip]:hover::after,.bm-heat-cell[data-tip]:focus-visible::after,.bm-chart-col[data-tip]:hover::after{content:attr(data-tip);position:absolute;bottom:calc(100% + 6px);left:50%;transform:translateX(-50%);background:var(--dsw-alias-bg-layer-3);color:var(--dsw-alias-label-primary);border:1px solid var(--dsw-alias-border-l2);border-radius:9px;padding:4px 9px;font-size:10px;white-space:nowrap;z-index:6;box-shadow:0 6px 16px color-mix(in srgb,var(--dsw-alias-label-primary) 12%,transparent);pointer-events:none}
.bm-heat-cell[data-tip]:hover::after,.bm-heat-cell[data-tip]:focus-visible::after{left:0;transform:none}
.bm-heat-cell[data-side="left"]:hover::after,.bm-heat-cell[data-side="left"]:focus-visible::after{left:auto;right:-4px;transform:none}
.bm-months{display:flex;align-items:center;justify-content:space-between;gap:8px}
.bm-months>span{font-size:12px;color:var(--dsw-alias-label-primary);font-weight:500}
.bm-cal-title{font-size:12px;color:var(--dsw-alias-label-secondary);margin:2px 0 0}
.bm-list{display:flex;flex-direction:column;gap:6px;max-height:220px;overflow-y:auto}
.bm-list-row{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:12px;min-width:0;background:color-mix(in srgb,var(--dsw-alias-bg-layer-2) 70%,transparent)}
.bm-list-row-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.bm-list-title{font-size:12px;color:var(--dsw-alias-label-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bm-list-sub{font-size:10px;color:var(--dsw-alias-label-tertiary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bm-list-cost{font-size:12px;color:var(--dsw-alias-label-primary);flex:none}
.bm-empty{font-size:12px;color:var(--dsw-alias-label-tertiary);text-align:center;padding:12px 0}
.bm-note{font-size:10px;color:var(--dsw-alias-label-tertiary);line-height:16px}
.bm-progress-lg{height:6px;flex:none;width:100%;border-radius:99px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 12%,transparent);overflow:hidden}
.bm-progress-lg>i{display:block;height:100%;background:var(--dsw-alias-label-primary);border-radius:99px}
.bm-progress-lg[data-warn="true"]>i{background:var(--dsw-alias-state-warning-primary,var(--dsw-alias-label-secondary))}
.bm-progress-lg[data-critical="true"]>i{background:var(--dsw-alias-state-error-primary)}
.bm-spin{animation:bm-spin .8s linear infinite}
@keyframes bm-spin{to{transform:rotate(360deg)}}
/* ---- settings page (soft rounded) ---- */
.bm-settings{display:flex;flex-direction:column;gap:18px}
.bm-group{border:1px solid var(--dsw-alias-border-l2);border-radius:20px;background:var(--dsw-alias-bg-layer-2);padding:14px 16px;display:flex;flex-direction:column;gap:12px}
.bm-group-title{font-size:13px;font-weight:500;color:var(--dsw-alias-label-primary)}
.bm-stats-head{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.bm-stats-summary{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));border:1px solid var(--dsw-alias-border-l2);border-radius:16px;overflow:hidden;background:var(--dsw-alias-bg-layer-3)}
.bm-stats-summary>div{min-width:0;padding:10px 8px;text-align:center}
.bm-stats-summary>div+div{border-left:1px solid var(--dsw-alias-border-l2)}
.bm-stats-summary strong{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:14px;font-weight:600;color:var(--dsw-alias-label-primary)}
.bm-stats-summary span{display:block;margin-top:4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:10px;color:var(--dsw-alias-label-secondary)}
.bm-stats-summary .bm-stats-summary-model{font-size:11px}
@media(max-width:760px){.bm-stats-summary{grid-template-columns:repeat(3,minmax(0,1fr))}.bm-stats-summary>div:nth-child(4){border-left:0}.bm-stats-summary>div:nth-child(n+4){border-top:1px solid var(--dsw-alias-border-l2)}}
.bm-tabs{display:inline-flex;gap:4px;padding:3px;border-radius:999px;background:var(--dsw-alias-bg-layer-3);border:1px solid var(--dsw-alias-border-l2)}
.bm-tab{appearance:none;border:0;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:11px;border-radius:999px;padding:3px 10px;cursor:pointer}
.bm-tab[data-active]{background:var(--dsw-alias-label-primary);color:var(--dsw-alias-bg-layer-3)}
.bm-stacked-card{min-height:230px;display:block}
.bm-grid2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.bm-field{display:flex;flex-direction:column;gap:4px;min-width:0}
.bm-field>label{font-size:11px;color:var(--dsw-alias-label-secondary)}
.bm-input,.bm-select{appearance:none;border:1px solid var(--dsw-alias-border-l2);height:36px;color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-3);font:inherit;font-size:12px;border-radius:12px;outline:none;padding:0 12px;min-width:0;width:100%}
.bm-input:focus-visible,.bm-select:focus-visible{box-shadow:0 0 0 2px var(--dsw-alias-border-l3)}
.bm-input:disabled,.bm-select:disabled{opacity:.45;cursor:default}
.bm-limit-card .bm-input,.bm-limit-card .bm-select{height:34px;font-size:12px}
/* session tree */
.bm-session-group{display:flex;flex-direction:column;gap:4px;min-width:0}
.bm-session-chevron{flex:none;width:14px;height:14px;color:var(--dsw-alias-label-tertiary);transition:transform .14s}
.bm-session-chevron[data-open]{transform:rotate(90deg)}
.bm-session-leaf{display:block}
.bm-session-children{display:flex;flex-direction:column;gap:4px;margin-left:16px;padding-left:8px;border-left:1px solid color-mix(in srgb,var(--dsw-alias-label-primary) 10%,transparent)}
.bm-session-detail{display:flex;flex-direction:column;gap:6px;padding:8px 10px;border-radius:10px;background:color-mix(in srgb,var(--dsw-alias-bg-layer-3) 60%,transparent);margin-left:24px}
.bm-session-detail-row{display:flex;justify-content:space-between;gap:10px;font-size:11px;color:var(--dsw-alias-label-secondary)}
.bm-session-detail-row span:last-child{color:var(--dsw-alias-label-primary)}
.bm-session-chips{display:flex;flex-wrap:wrap;gap:5px}
.bm-session-chips span{display:inline-flex;align-items:center;gap:4px;font-size:10px;color:var(--dsw-alias-label-secondary);padding:2px 7px;border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-bg-layer-3) 70%,transparent)}
.bm-session-chips i{width:6px;height:6px;border-radius:50%}
/* model filter chips */
.bm-model-filter{display:flex;flex-wrap:nowrap;overflow-x:auto;align-items:center;gap:6px;padding-bottom:2px;scrollbar-width:thin}
.bm-filter-chip{appearance:none;display:inline-flex;align-items:center;gap:5px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-3);color:var(--dsw-alias-label-tertiary);font:inherit;font-size:10px;border-radius:999px;padding:4px 9px;cursor:pointer;opacity:.6;white-space:nowrap;flex:none}
.bm-filter-chip>i{width:6px;height:6px;border-radius:50%}
.bm-filter-chip[data-on]{color:var(--dsw-alias-label-primary);opacity:1;border-color:var(--dsw-alias-border-l1)}
.bm-secret{position:relative;display:flex;gap:6px}
.bm-secret-grow{flex:1;min-width:0}
.bm-key-row{display:flex;align-items:center;gap:12px;min-width:0}
.bm-key-name{flex:none;width:110px;font-size:12px;color:var(--dsw-alias-label-secondary)}
.bm-key-block{display:flex;flex-direction:column;gap:6px;min-width:0}
.bm-source-field{padding-left:122px}
.bm-toggle{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:34px}
.bm-toggle>span{font-size:12px;color:var(--dsw-alias-label-secondary)}
.bm-switch{position:relative;display:inline-block;width:36px;height:21px;flex:none}
.bm-switch>input{clip:rect(0 0 0 0);clip-path:inset(50%);width:1px;height:1px;position:absolute;overflow:hidden}
.bm-switch>i{display:block;height:100%;background:var(--dsw-alias-bg-layer-2);box-shadow:inset 0 0 0 1px var(--dsw-alias-border-l2);border-radius:999px;transition:background .14s;position:relative}
.bm-switch>i::after{content:"";display:block;width:15px;height:15px;background:var(--dsw-alias-bg-layer-3);box-shadow:0 1px 3px color-mix(in srgb,var(--dsw-alias-label-primary) 22%,transparent);border-radius:50%;transition:transform .14s;position:absolute;top:3px;left:3px}
.bm-switch>input:checked+i{background:var(--dsw-alias-label-primary);box-shadow:none}
.bm-switch>input:checked+i::after{transform:translate(15px)}
.bm-limit-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.bm-limit-card{border:1px solid var(--dsw-alias-border-l2);border-radius:16px;background:var(--dsw-alias-bg-layer-3);padding:12px;display:flex;flex-direction:column;gap:8px;min-width:0}
.bm-limit-name{font-size:12px;font-weight:500;color:var(--dsw-alias-label-primary);display:flex;align-items:center;justify-content:space-between;gap:8px}
.bm-advanced{border:1px solid var(--dsw-alias-border-l2);border-radius:20px;background:var(--dsw-alias-bg-layer-2);padding:0 16px;overflow:hidden}
.bm-advanced>summary{cursor:pointer;list-style:none;font-size:13px;font-weight:500;color:var(--dsw-alias-label-secondary);padding:14px 0;display:flex;align-items:center;gap:8px;user-select:none}
.bm-advanced>summary::-webkit-details-marker{display:none}
.bm-advanced>summary::after{content:"›";margin-left:auto;color:var(--dsw-alias-label-tertiary);font-size:16px;transition:transform .16s;transform:rotate(90deg)}
.bm-advanced[open]>summary::after{transform:rotate(-90deg)}
.bm-advanced[open]>summary{border-bottom:1px solid var(--dsw-alias-border-l2)}
.bm-advanced-body{display:flex;flex-direction:column;gap:12px;padding:12px 0 16px}
.bm-pricing-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:12px;background:var(--dsw-alias-bg-layer-3);border:1px solid var(--dsw-alias-border-l2)}
.bm-pricing-state{font-size:12px;color:var(--dsw-alias-label-primary)}
.bm-pricing-ago{font-size:10px;color:var(--dsw-alias-label-tertiary);flex:none}
.bm-save{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:2px 2px 0}
.bm-save-hint{font-size:11px;color:var(--dsw-alias-state-success-primary,var(--dsw-alias-label-tertiary))}
.bm-save-hint[data-error]{color:var(--dsw-alias-state-error-primary)}
.bm-dashed{appearance:none;border:1px dashed var(--dsw-alias-border-l2);min-height:34px;color:var(--dsw-alias-label-secondary);cursor:pointer;background:none;border-radius:12px;font-size:11px;padding:0 12px}
.bm-dashed:hover{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-interactive-bg-hover)}
.bm-pill-button{appearance:none;border:1px solid var(--dsw-alias-border-l2);border-radius:999px;height:34px;color:var(--dsw-alias-label-primary);cursor:pointer;background:var(--dsw-alias-bg-layer-2);padding:0 16px;font-size:12px}
.bm-pill-button:hover{background:var(--dsw-alias-interactive-bg-hover-solid)}
/* ---- pricing-change notice popup ---- */
.bm-notice{width:100%;min-width:0;overflow-x:auto}
.bm-notice-dialog{width:min(640px,94vw)!important}
.bm-notice-table{width:100%;border-collapse:collapse;font-size:12px;color:var(--dsw-alias-label-primary)}
.bm-notice-table th{text-align:left;font-weight:500;font-size:11px;color:var(--dsw-alias-label-secondary);padding:5px 6px;border-bottom:1px solid var(--dsw-alias-border-l2);white-space:nowrap}
.bm-notice-table td{padding:6px;border-bottom:1px solid var(--dsw-alias-border-l3,var(--dsw-alias-border-l2));white-space:nowrap}
.bm-notice-table tr:last-child>td{border-bottom:0}
.bm-notice-model{font-family:var(--dsw-font-mono,ui-monospace,SFMono-Regular,monospace);font-size:11px}
.bm-notice-price{display:inline-flex;gap:4px;align-items:baseline}
.bm-notice-old{color:var(--dsw-alias-label-tertiary,var(--dsw-alias-label-secondary))}
.bm-notice-new[data-changed="true"]{font-weight:600}
.bm-notice-tag{display:inline-block;margin-left:6px;padding:1px 7px;border-radius:999px;font-size:10px;line-height:1.5;vertical-align:1px}
.bm-notice-tag[data-kind="added"]{color:var(--dsw-alias-state-success-primary,#16A34A);background:color-mix(in srgb,var(--dsw-alias-state-success-primary,#16A34A) 12%,transparent)}
.bm-notice-tag[data-kind="removed"]{color:var(--dsw-alias-state-error-primary,#DC2626);background:color-mix(in srgb,var(--dsw-alias-state-error-primary,#DC2626) 12%,transparent)}
.bm-notice-nomodels{font-size:12px;color:var(--dsw-alias-label-secondary);padding:6px 0}
.bm-notice-rules{margin-top:12px;padding-top:10px;border-top:1px solid var(--dsw-alias-border-l2);display:grid;gap:5px;font-size:12px}
.bm-notice-rules-title{font-size:11px;font-weight:500;color:var(--dsw-alias-label-secondary)}
.bm-notice-rule{display:flex;align-items:baseline;gap:12px}
.bm-notice-rule-label{color:var(--dsw-alias-label-secondary);flex:none;min-width:9em}
.bm-notice-rule-value{display:inline-flex;gap:6px;align-items:baseline}
/* fallback modal chrome (host primitives unavailable) */
.bm-notice-fallback-title{font-size:15.5px;font-weight:600;margin:0;letter-spacing:.01em}
.bm-notice-fallback-desc{margin-top:8px;font-size:12.5px;line-height:1.65;color:var(--dsw-alias-label-secondary,#6b7280)}
.bm-notice-fallback-footer{display:flex;justify-content:flex-end;padding:10px 22px 18px}
.bm-notice-ack{appearance:none;border:0;cursor:pointer;background:var(--dsw-alias-interactive-bg-primary,var(--dsw-alias-label-primary,#14161a));color:var(--dsw-alias-label-on-accent,#fff);border-radius:999px;padding:7px 20px;font-size:12.5px;font-weight:500;letter-spacing:.02em}
.bm-notice-ack:hover:not(:disabled){filter:brightness(1.15)}
.bm-notice-ack:disabled{opacity:.55;cursor:default}
/* ---- global main panel: the sidebar's 余额监控 row selects this ---- */
.bm-page{box-sizing:border-box;height:100%;color:var(--dsw-alias-label-primary);flex-direction:column;align-items:center;gap:32px;padding:0 clamp(24px,4vw,48px) 48px;display:flex;overflow:auto}
.bm-page>*{width:100%;max-width:960px}
.bm-page-head{box-sizing:border-box;justify-content:space-between;align-items:flex-start;gap:16px;padding-top:28px;display:flex}
[data-platform='darwin'] .bm-page-head{padding-top:calc(28px + var(--dsh-frame-top-clearance,0px))}
.bm-page-heading{min-width:0}
.bm-page-title{margin:0;font-size:20px;font-weight:500;line-height:28px}
.bm-page-intro{margin:4px 0 0;font-size:13px;line-height:20px;color:var(--dsw-alias-label-secondary)}
.bm-back{appearance:none;box-sizing:border-box;flex:none;display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 12px;border-radius:999px;border:1px solid var(--dsw-alias-border-l2);background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:12px;cursor:pointer}
.bm-back:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
`;
var injected = false;
function injectStyles() {
  if (injected || typeof document === "undefined") return;
  const tagId = "dsh-balance-monitor/styles.css";
  if (document.querySelector(`style[data-plugin-css="${tagId}"]`) !== null) return;
  const tag = document.createElement("style");
  tag.dataset.plugin = "dsh-balance-monitor";
  tag.dataset.pluginCss = tagId;
  tag.textContent = CSS;
  document.head.appendChild(tag);
  injected = true;
}

// src/client/locales.ts
var NS = "balance";
var zh = {
  name: "余额监控",
  settingsNav: "余额监控",
  pageIntro: "账户余额 · 消耗统计 · 上限与刷新设置",
  back: "返回",
  noKey: "未配置",
  today: "今日",
  official: "官方",
  refresh: "刷新",
  peak: "高峰",
  offpeak: "谷时",
  peakShort: "高峰",
  offpeakShort: "空闲",
  peakFull: "高峰时段",
  offpeakFull: "空闲时段",
  running: "运行中",
  openSettings: "打开设置",
  consumptionStats: "消耗统计",
  summaryTokens: "累计 Token 数",
  summarySessions: "会话数量",
  summaryRequests: "请求次数",
  summaryCacheRate: "平均命中缓存率",
  summaryActiveDays: "使用天数",
  summaryMostUsed: "最常使用的模型",
  dailyTokens: "每日 Token 用量 · 按模型堆叠",
  modelUsage: "模型用量",
  providerUsage: "供应商用量",
  daysUnit: "天",
  reqLabel: "请求",
  subSessions: "个子会话",
  dragHint: "拖动移动面板",
  resizeHint: "拖拽调整大小",
  modelFilter: "模型筛选",
  available: "可用",
  used: "已用",
  granted: "赠送",
  toppedUp: "充值",
  updated: "更新于",
  staleHint: "最近一次刷新失败，显示的是上次成功的余额",
  req: "次",
  totalCost: "累计消耗",
  quotaTotal: "总金额",
  quotaSpent: "总消费",
  quotaUsed: "额度使用",
  tokensTotal: "Token 总消耗",
  consumption: "消耗",
  quotaShare: "占总额度",
  cacheHitRate: "缓存命中率",
  history7: "近 7 天消耗",
  heatYear: "一年",
  heatMonth: "{n}月",
  heatNote: "颜色越深，当日 DeepSeek 计价消耗越多",
  unpriced: "未计价",
  sessions: "会话消耗",
  noSessions: "暂无消耗数据",
  untitled: "未命名会话",
  sessionCount: "次会话",
  groupsUnit: "组",
  showAll: "全部",
  collapse: "收起",
  settingsHint: "在 DSH 设置 → 余额监控 中配置 API Key、上限与显示项",
  loading: "加载中…",
  enable: "启用插件",
  refreshInterval: "余额刷新频率",
  providerKeys: "平台 API Key",
  apiKey: "API Key",
  keySet: "已设置（输入新值替换）",
  keyUnset: "未设置",
  deepseekAutoKey: "留空时自动复用 DSH 凭据中的 DEEPSEEK_API_KEY；已登录 DeepSeek 账号则无需填写",
  balanceSource: "DeepSeek 余额来源",
  sourceAuto: "自动（已登录账号优先）",
  sourceAccount: "仅账号登录",
  sourceKey: "仅 API Key",
  sourceAccountTag: "账号登录",
  accountSignedOut: "未登录 DeepSeek 账号，且未配置 API Key",
  accountFailed: "账号余额查询失败",
  displayTitle: "侧边栏显示",
  defaultProvider: "默认平台",
  balanceField: "余额口径",
  fieldTotal: "账户余额",
  fieldAvailable: "可用余额",
  setShowBalance: "显示余额",
  setShowToday: "显示今日消耗",
  setShowRemaining: "显示上限进度",
  setShowPeak: "显示峰谷状态",
  setShowRefresh: "显示刷新按钮",
  advanced: "高级",
  advancedHint: "以下设置适用于进阶场景",
  baseURLs: "平台接口地址（Base URL）",
  pricingStatus: "计费规则",
  pricingBuiltin: "使用内置默认价目（官方同步未完成）",
  pricingSynced: "已自动同步 DeepSeek 官方价目（{n} 个模型）",
  pricingUnknown: "未同步（保持上次结果）",
  pricingNote: "计费规则由插件自动从 DeepSeek 官方文档查证，无需手动配置",
  limitsTitle: "消耗上限",
  "limit.daily": "每日金额上限",
  "limit.total": "累计金额上限",
  "limit.requests": "请求次数上限",
  limitValue: "上限值",
  limitAction: "超限行为",
  actionWarn: "仅提醒",
  actionBlock: "提醒并终止",
  showInSidebar: "侧边栏显示",
  saving: "保存中…",
  saved: "已保存",
  saveError: "保存失败",
  retry: "重试",
  saveNow: "立即保存",
  noticeTitle: "计价规则已更新",
  noticeDesc: "已自动同步 DeepSeek 官方价目并按新价计费。以下为调整前后对比（元 / 百万 tokens，高峰价）。",
  noticeAck: "知道了",
  noticeClose: "关闭",
  noticeNoModels: "模型价目无变化",
  noticeRulesTitle: "计费规则",
  noticeColModel: "模型",
  noticeColHit: "缓存命中",
  noticeColMiss: "未命中",
  noticeColOut: "输出",
  noticeAdded: "新增",
  noticeRemoved: "移除",
  rulePeakWindows: "高峰时段",
  ruleOffPeakFactor: "空闲价系数",
  ruleWeekend: "周末全天空闲价",
  ruleHoliday: "中国法定节假日全天空闲价",
  on: "开",
  off: "关"
};
var en = {
  name: "Balance Monitor",
  settingsNav: "Balance Monitor",
  pageIntro: "Account balance · usage · limits and refresh settings",
  back: "Back",
  noKey: "No key",
  today: "Today",
  official: "Official",
  refresh: "Refresh",
  peak: "Peak",
  offpeak: "Off-peak",
  peakShort: "Peak",
  offpeakShort: "Idle",
  peakFull: "Peak hours",
  offpeakFull: "Off-peak",
  running: "Live",
  openSettings: "Open settings",
  consumptionStats: "Usage statistics",
  summaryTokens: "Total tokens",
  summarySessions: "Sessions",
  summaryRequests: "Requests",
  summaryCacheRate: "Avg. cache hit",
  summaryActiveDays: "Usage days",
  summaryMostUsed: "Most used model",
  dailyTokens: "Daily tokens · stacked by model",
  modelUsage: "Model usage",
  providerUsage: "Provider usage",
  daysUnit: "d",
  reqLabel: "requests",
  subSessions: "sub-sessions",
  dragHint: "Drag to move",
  resizeHint: "Drag to resize",
  modelFilter: "Model filter",
  available: "available",
  used: "used",
  granted: "granted",
  toppedUp: "top-up",
  updated: "updated",
  staleHint: "Latest refresh failed — showing the last successful balance",
  req: "req",
  totalCost: "Total spend",
  quotaTotal: "Total amount",
  quotaSpent: "Total spent",
  quotaUsed: "Quota used",
  tokensTotal: "Total tokens",
  consumption: "spend",
  quotaShare: "share",
  cacheHitRate: "cache hit",
  history7: "Last 7 days",
  heatYear: "1 year",
  heatMonth: "{n}",
  heatNote: "Darker = more priced DeepSeek spend that day",
  unpriced: "unpriced",
  sessions: "Sessions",
  noSessions: "No usage data yet",
  untitled: "Untitled session",
  sessionCount: "sessions",
  groupsUnit: "groups",
  showAll: "all",
  collapse: "collapse",
  settingsHint: "Configure API keys, limits and display in DSH Settings → Balance Monitor",
  loading: "Loading…",
  enable: "Enable plugin",
  refreshInterval: "Balance refresh interval",
  providerKeys: "Provider API keys",
  apiKey: "API Key",
  keySet: "Set (type a new value to replace)",
  keyUnset: "Not set",
  deepseekAutoKey: "Left empty, DeepSeek reuses the DSH credential DEEPSEEK_API_KEY; a signed-in account needs no key",
  balanceSource: "DeepSeek balance source",
  sourceAuto: "Automatic (signed-in account first)",
  sourceAccount: "Account login only",
  sourceKey: "API key only",
  sourceAccountTag: "account",
  accountSignedOut: "Not signed in to a DeepSeek account and no API key configured",
  accountFailed: "Account balance query failed",
  displayTitle: "Sidebar display",
  defaultProvider: "Default provider",
  balanceField: "Balance figure",
  fieldTotal: "Account balance",
  fieldAvailable: "Available balance",
  setShowBalance: "Show balance",
  setShowToday: "Show today's spend",
  setShowRemaining: "Show limit progress",
  setShowPeak: "Show peak/off-peak",
  setShowRefresh: "Show refresh button",
  advanced: "Advanced",
  advancedHint: "Settings below are for advanced scenarios",
  baseURLs: "Provider base URLs",
  pricingStatus: "Billing rules",
  pricingBuiltin: "Using the built-in default price table (official sync pending)",
  pricingSynced: "Auto-synced from official DeepSeek docs ({n} models)",
  pricingUnknown: "Not synced (keeping the last result)",
  pricingNote: "Billing rules are verified automatically from the official DeepSeek docs — nothing to configure",
  limitsTitle: "Spending limits",
  "limit.daily": "Daily amount",
  "limit.total": "Total amount",
  "limit.requests": "Request count",
  limitValue: "Limit",
  limitAction: "When exceeded",
  actionWarn: "Warn only",
  actionBlock: "Warn and block",
  showInSidebar: "Show in sidebar",
  saving: "Saving…",
  saved: "Saved",
  saveError: "Save failed",
  retry: "Retry",
  saveNow: "Save now",
  noticeTitle: "Pricing rules updated",
  noticeDesc: "Synced from the official DeepSeek pricing page; billing now uses the new rates. Before → after (CNY / 1M tokens, peak):",
  noticeAck: "Got it",
  noticeClose: "Close",
  noticeNoModels: "No model price changes",
  noticeRulesTitle: "Billing rules",
  noticeColModel: "Model",
  noticeColHit: "Cache hit",
  noticeColMiss: "Cache miss",
  noticeColOut: "Output",
  noticeAdded: "new",
  noticeRemoved: "removed",
  rulePeakWindows: "Peak hours",
  ruleOffPeakFactor: "Off-peak factor",
  ruleWeekend: "Weekends all-day off-peak",
  ruleHoliday: "Chinese statutory holidays all-day off-peak",
  on: "on",
  off: "off"
};
var localeService = null;
function attachLocale(service) {
  localeService = service;
}
function activeLocale() {
  return localeService?.getSnapshot().active ?? (typeof navigator !== "undefined" ? navigator.language : "en") ?? "en";
}
function t(key, params) {
  const dict = activeLocale().toLowerCase().startsWith("zh") ? zh : en;
  let text = dict[key] ?? en[key] ?? key;
  if (params) {
    for (const [name, value] of Object.entries(params)) text = text.replaceAll(`{${name}}`, String(value));
  }
  return text;
}

// src/client/settings.tsx
var import_react2 = require("react");

// src/client/charts.tsx
var import_react = require("react");
var import_jsx_runtime = require("react/jsx-runtime");
function fmtMoney(value) {
  if (value === null || value === void 0 || !Number.isFinite(value)) return "—";
  if (value >= 1e3) return value.toFixed(0);
  if (value >= 1) return value.toFixed(2);
  if (value >= 0.01) return value.toFixed(3);
  return value.toFixed(4);
}
function fmtTokens(value) {
  if (!Number.isFinite(value) || value <= 0) return "0";
  for (const [scale, unit] of [[1e8, "亿"], [1e7, "千万"], [1e6, "百万"], [1e4, "万"], [100, "百"]]) {
    if (value >= scale) return String(Number((value / scale).toFixed(2))) + unit;
  }
  return String(Math.round(value));
}
function fmtChartTokens(value) {
  if (!Number.isFinite(value) || value <= 0) return "0";
  for (const [scale, unit] of [[1e9, "B"], [1e6, "M"], [1e3, "K"]]) {
    if (value >= scale) return String(Number((value / scale).toFixed(2))) + unit;
  }
  return String(Math.round(value));
}
var MODEL_COLORS = ["#4D6BFE", "#8B5CF6", "#06B6D4", "#F59E0B", "#EC4899", "#10B981", "#94A3B8", "#F97316", "#14B8A6", "#A855F7"];
function modelColor(model) {
  let hash = 0;
  for (let i = 0; i < model.length; i += 1) hash = hash * 31 + model.charCodeAt(i) >>> 0;
  return MODEL_COLORS[hash % MODEL_COLORS.length];
}
function modelTokens(stat) {
  if (!stat) return 0;
  return (stat.input ?? 0) + (stat.cacheRead ?? 0) + (stat.output ?? 0);
}
function dayLabel(date) {
  return `${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
function dayKeyOf(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
function BarChart({ daily, days = 7 }) {
  const today = /* @__PURE__ */ new Date();
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate() - (days - 1));
  const buckets = [];
  let max = 0;
  for (let i = 0; i < days; i += 1) {
    const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
    const key = dayKeyOf(date);
    const cost = daily[key]?.cost ?? 0;
    max = Math.max(max, cost);
    buckets.push({ key, label: dayLabel(date), cost, isToday: i === days - 1 });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bm-chart", children: buckets.map((bucket) => {
    const ratio = max > 0 ? bucket.cost / max : 0;
    const heightPct = ratio <= 0 ? 2 : Math.max(6, ratio * 100);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bm-chart-col", "data-tip": `${bucket.label}  ¥${fmtMoney(bucket.cost)}`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bm-chart-value", children: bucket.cost > 0 ? fmtMoney(bucket.cost) : "" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bm-chart-bar", "data-active": bucket.isToday || void 0, style: { height: `${heightPct}%` } }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bm-chart-label", children: bucket.label })
    ] }, bucket.key);
  }) });
}
function heatmapRange(year, month, months = 1, days) {
  const now = /* @__PURE__ */ new Date();
  const end = days && year === now.getFullYear() && month === now.getMonth() ? new Date(year, month, now.getDate()) : new Date(year, month + 1, 0);
  const first = days ? new Date(end.getFullYear(), end.getMonth(), end.getDate() - days + 1) : new Date(year, month - months + 1, 1);
  return { first, end };
}
function MonthHeatmap({ daily, year, month, months = 1, days }) {
  const { first, end } = heatmapRange(year, month, months, days);
  const rows = days ? days / 30 : 7;
  const start = days ? first : new Date(first.getFullYear(), first.getMonth(), first.getDate() - first.getDay());
  const labelMonths = (end.getFullYear() - first.getFullYear()) * 12 + end.getMonth() - first.getMonth() + 1;
  const dates = [];
  for (let i = 0; ; i += 1) {
    const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
    if (date > end && (days || i % 7 === 0)) break;
    dates.push(date);
  }
  const weeks = dates.length / rows;
  const todayKey = dayKeyOf(/* @__PURE__ */ new Date());
  const inRange = dates.filter((date) => date >= first && date <= end);
  const maxCost = Math.max(0, ...inRange.map((date) => daily[dayKeyOf(date)]?.cost ?? 0));
  const cells = dates.map((date, index) => {
    const key = dayKeyOf(date);
    if (date < first || date > end) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bm-heat-cell bm-heat-empty" }, key);
    const entry = daily[key];
    const cost = entry?.cost ?? 0;
    const tokens = Object.values(entry?.models ?? {}).reduce((sum, stat) => sum + modelTokens(stat), 0);
    const unpriced = cost <= 0 && tokens > 0;
    const tip = key + " · " + t("consumption") + " " + (unpriced ? t("unpriced") : "¥" + fmtMoney(cost)) + " · Token " + fmtTokens(tokens);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "span",
      {
        className: "bm-heat-cell",
        "data-spent": cost > 0 || void 0,
        "data-today": key === todayKey || void 0,
        "data-side": Math.floor(index / rows) >= weeks / 2 ? "left" : void 0,
        "data-tip": tip,
        "aria-label": tip,
        tabIndex: 0,
        style: cost > 0 ? { background: "color-mix(in srgb, var(--bm-heat-accent, #008cff) " + Math.round(25 + cost / maxCost * 75) + "%, var(--dsw-alias-bg-layer-3))" } : void 0
      },
      key
    );
  });
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bm-heat-scroll", "data-year": !days && months > 1 || void 0, "data-month": !days && months === 1 || void 0, "data-days": days, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bm-heat-wrap", style: { "--bm-heat-weeks": weeks, "--bm-heat-rows": rows }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bm-heat", children: cells }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bm-heat-months", children: Array.from({ length: labelMonths }, (_, index) => {
      const date = index === 0 ? first : new Date(first.getFullYear(), first.getMonth() + index, 1);
      const column = Math.floor(dates.findIndex((day) => dayKeyOf(day) === dayKeyOf(date)) / rows) + 1;
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { gridColumn: column }, title: dayKeyOf(date).slice(0, 7), children: t("heatMonth", { n: date.getMonth() + 1 }) }, dayKeyOf(date));
    }) })
  ] }) });
}
function StackedBarChart({ daily, days, modelIds, visibleModels, onToggleModel }) {
  const [hoveredModel, setHoveredModel] = (0, import_react.useState)(null);
  const today = /* @__PURE__ */ new Date();
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate() - (days - 1));
  const isModelVisible = (id) => visibleModels === void 0 || visibleModels.length === 0 || visibleModels.includes(id);
  const activeHoveredModel = hoveredModel !== null && isModelVisible(hoveredModel) ? hoveredModel : null;
  const buckets = [];
  let max = 0;
  for (let i = 0; i < days; i += 1) {
    const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
    const key = dayKeyOf(date);
    const entry = daily[key];
    const values = modelIds.map((id) => isModelVisible(id) ? modelTokens(entry?.models?.[id]) : 0);
    const total = values.reduce((sum, value) => sum + value, 0);
    const cached = modelIds.reduce((sum, id) => sum + (isModelVisible(id) ? entry?.models?.[id]?.cacheRead ?? 0 : 0), 0);
    max = Math.max(max, total);
    buckets.push({ key, label: dayLabel(date), values, total, rate: total > 0 ? Math.min(1, cached / total) : null });
  }
  const labelEvery = days > 14 ? 3 : 1;
  const labelAnchor = (days - 1) % labelEvery;
  const linePath = buckets.reduce((path, bucket, index) => {
    if (bucket.rate === null) return path;
    const point = index * 100 + 50 + "," + (100 - bucket.rate * 100);
    return path + (path.endsWith("M") || !path ? "M" : " L") + point;
  }, "");
  const ticks = [1, 0.75, 0.5, 0.25, 0].map((fraction) => ({ fraction, tokens: max * fraction }));
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bm-stacked-chart", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bm-stacked-main", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bm-stacked-axis bm-stacked-axis-left", children: ticks.map((tick) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: fmtChartTokens(tick.tokens) }, tick.fraction)) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bm-stacked-plot", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { className: "bm-stacked-overlay", viewBox: `0 0 ${days * 100} 100`, preserveAspectRatio: "none", "aria-hidden": "true", children: [
          [0, 25, 50, 75, 100].map((y) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", { x1: "0", y1: y, x2: days * 100, y2: y, className: "bm-chart-gridline" }, y)),
          linePath && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: linePath, className: "bm-cache-line" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bm-chart bm-stacked", children: buckets.map((bucket, index) => {
          const height = max > 0 ? bucket.total / max * 100 : 0;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bm-chart-col", "data-tip": `${bucket.key} · ${fmtChartTokens(bucket.total)} tokens · ${t("cacheHitRate")} ${bucket.rate === null ? "—" : Math.round(bucket.rate * 100) + "%"}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bm-stack-area", children: [
              bucket.total > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bm-stack", style: { height: `${height}%` }, children: bucket.values.map((value, modelIndex) => {
                const modelId = modelIds[modelIndex];
                return value > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  "i",
                  {
                    "data-highlight": activeHoveredModel === modelId || void 0,
                    "data-dim": activeHoveredModel !== null && activeHoveredModel !== modelId || void 0,
                    style: { height: value / bucket.total * 100 + "%", background: modelColor(modelId) }
                  },
                  modelId
                ) : null;
              }) }),
              days <= 14 && bucket.total > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bm-chart-value", style: { bottom: `calc(${height}% + 3px)` }, children: fmtChartTokens(bucket.total) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bm-chart-label", children: index % labelEvery === labelAnchor ? bucket.label : " " })
          ] }, bucket.key);
        }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bm-stacked-axis bm-stacked-axis-right", children: [100, 75, 50, 25, 0].map((value, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
        value,
        "%"
      ] }, value)) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bm-legend bm-stacked-legend", role: "group", "aria-label": t("modelFilter"), children: [
      modelIds.map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          type: "button",
          "aria-pressed": isModelVisible(id),
          "data-on": isModelVisible(id) || void 0,
          onClick: () => onToggleModel(id),
          onPointerEnter: () => setHoveredModel(id),
          onPointerLeave: () => setHoveredModel(null),
          onFocus: () => setHoveredModel(id),
          onBlur: () => setHoveredModel(null),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { style: { background: modelColor(id) } }),
            id
          ]
        },
        id
      )),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: "bm-cache-key" }),
        t("cacheHitRate")
      ] })
    ] })
  ] });
}
function DonutChart({ models, visibleModels }) {
  const [hoveredId, setHoveredId] = (0, import_react.useState)(null);
  const rows = Object.entries(models).map(([id, stat]) => ({ id, tokens: modelTokens(stat), cost: stat.cost })).filter((row) => row.tokens > 0).filter((row) => visibleModels === void 0 || visibleModels.length === 0 || visibleModels.includes(row.id)).sort((a, b) => b.tokens - a.tokens);
  const total = rows.reduce((sum, row) => sum + row.tokens, 0);
  if (total <= 0 || rows.length === 0) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bm-empty", children: "暂无数据" });
  }
  const R = 42;
  const C = 2 * Math.PI * R;
  let offset = 0;
  const segments = rows.map((row) => {
    const length = row.tokens / total * C;
    const seg = { id: row.id, length, offset, color: modelColor(row.id) };
    offset += length;
    return seg;
  });
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bm-donut-wrap", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { className: "bm-donut", viewBox: "0 0 100 100", role: "img", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "50", cy: "50", r: R, fill: "none", stroke: "var(--dsw-alias-bg-layer-2)", strokeWidth: "12" }),
      segments.map((seg) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "circle",
        {
          cx: "50",
          cy: "50",
          r: R,
          fill: "none",
          className: "bm-donut-segment",
          stroke: seg.color,
          strokeWidth: hoveredId === seg.id ? 16 : 12,
          strokeDasharray: `${seg.length} ${C - seg.length}`,
          strokeDashoffset: -seg.offset,
          "data-active": hoveredId === seg.id || void 0,
          "data-dim": hoveredId !== null && hoveredId !== seg.id || void 0,
          onMouseEnter: () => setHoveredId(seg.id),
          onMouseLeave: () => setHoveredId(null)
        },
        seg.id
      )),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", { x: "50", y: "48", textAnchor: "middle", className: "bm-donut-total", children: fmtTokens(total) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", { x: "50", y: "60", textAnchor: "middle", className: "bm-donut-sub", children: "tokens" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bm-legend bm-legend-col", children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "div",
      {
        className: "bm-legend-row",
        "data-active": hoveredId === row.id || void 0,
        tabIndex: 0,
        onMouseEnter: () => setHoveredId(row.id),
        onMouseLeave: () => setHoveredId(null),
        onFocus: () => setHoveredId(row.id),
        onBlur: () => setHoveredId(null),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "bm-legend-name", title: row.id, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { style: { background: modelColor(row.id) } }),
            row.id
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "bm-legend-num", children: [
            fmtTokens(row.tokens),
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
              total > 0 ? (row.tokens / total * 100).toFixed(1) : 0,
              "%"
            ] })
          ] })
        ]
      },
      row.id
    )) })
  ] });
}

// src/client/settings.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
var LIMIT_KEYS = ["daily", "total", "requests"];
var PROVIDERS = ["deepseek", "zhipu", "openrouter", "tavily"];
var PROVIDER_LABELS = {
  deepseek: "DeepSeek",
  zhipu: "Zhipu GLM",
  openrouter: "OpenRouter",
  tavily: "Tavily"
};
function toDraft(value) {
  const providersIn = value.providers ?? {};
  const limitsIn = value.limits ?? {};
  const displayIn = value.display ?? {};
  return {
    enabled: Boolean(value.enabled),
    refreshInterval: value.refreshInterval ?? 60,
    providers: Object.fromEntries(
      PROVIDERS.map((id) => [
        id,
        { baseURL: providersIn[id]?.baseURL ?? "", source: providersIn[id]?.source ?? "auto" }
      ])
    ),
    display: {
      provider: String(displayIn.provider ?? "deepseek"),
      field: displayIn.field === "available" ? "available" : "total",
      visibleModels: Array.isArray(displayIn.visibleModels) ? displayIn.visibleModels.map(String) : [],
      knownModels: Array.isArray(displayIn.knownModels) ? displayIn.knownModels.map(String) : [],
      showBalance: displayIn.showBalance !== false,
      showToday: displayIn.showToday !== false,
      showRemaining: displayIn.showRemaining !== false,
      showPeak: displayIn.showPeak !== false,
      showRefresh: displayIn.showRefresh !== false
    },
    limits: Object.fromEntries(
      LIMIT_KEYS.map((key) => [
        key,
        {
          enabled: Boolean(limitsIn[key]?.enabled),
          value: String(limitsIn[key]?.value ?? 10),
          action: limitsIn[key]?.action === "block" ? "block" : "warn",
          showInSidebar: Boolean(limitsIn[key]?.showInSidebar)
        }
      ])
    )
  };
}
function toPatch(draft) {
  return {
    enabled: draft.enabled,
    refreshInterval: draft.refreshInterval,
    providers: Object.fromEntries(
      Object.entries(draft.providers).map(([id, entry]) => [id, { baseURL: entry.baseURL, source: entry.source }])
    ),
    display: draft.display,
    limits: Object.fromEntries(
      LIMIT_KEYS.map((key) => [
        key,
        {
          enabled: draft.limits[key].enabled,
          value: Number(draft.limits[key].value) || 0,
          action: draft.limits[key].action,
          showInSidebar: draft.limits[key].showInSidebar
        }
      ])
    )
  };
}
function statusLabel(overview) {
  const pricing = overview?.pricing;
  if (!pricing) return t("pricingUnknown");
  if (pricing.source !== "deepseek-docs") return t("pricingBuiltin");
  return t("pricingSynced", { n: pricing.modelCount });
}
function syncAgo(overview) {
  const fetchedAt = overview?.pricing?.fetchedAt ?? 0;
  if (!fetchedAt) return "—";
  const hours = Math.floor((Date.now() - fetchedAt) / 36e5);
  if (hours < 1) return "< 1h";
  if (hours < 24) return `${hours}h`;
  return `${Math.floor(hours / 24)}d`;
}
function SettingsCard({ rpc }) {
  const [draft, setDraft] = (0, import_react2.useState)(null);
  const draftRef = (0, import_react2.useRef)(null);
  const [secrets, setSecrets] = (0, import_react2.useState)([]);
  const [revision, setRevision] = (0, import_react2.useState)(0);
  const [saveState, setSaveState] = (0, import_react2.useState)("idle");
  const [overview, setOverview] = (0, import_react2.useState)(null);
  const [history, setHistory] = (0, import_react2.useState)(null);
  const [statMonthYear, setStatMonthYear] = (0, import_react2.useState)(() => {
    const now2 = /* @__PURE__ */ new Date();
    return { year: now2.getFullYear(), month: now2.getMonth() };
  });
  const [heatDays, setHeatDays] = (0, import_react2.useState)(void 0);
  const [rangeDays, setRangeDays] = (0, import_react2.useState)(7);
  const [errorDetail, setErrorDetail] = (0, import_react2.useState)("");
  const saveTimer = (0, import_react2.useRef)(null);
  const secretTimer = (0, import_react2.useRef)(null);
  const secretQueue = (0, import_react2.useRef)(Promise.resolve());
  const showError = (error) => {
    setErrorDetail(error instanceof Error ? error.message : String(error));
    setSaveState("error");
  };
  const load = async () => {
    try {
      const config = await rpc("config/get");
      const nextDraft = toDraft(config.value ?? {});
      draftRef.current = nextDraft;
      setDraft(nextDraft);
      setSecrets(config.secrets ?? []);
      setRevision(config.revision);
      const overviewData = await rpc("overview");
      setOverview(overviewData);
      const historyData = await rpc("history");
      setHistory(historyData);
      setSaveState("idle");
    } catch (error) {
      showError(error);
    }
  };
  const refreshAfterWrite = async () => {
    try {
      const config = await rpc("config/get");
      setSecrets(config.secrets ?? []);
      setRevision(config.revision);
      const overviewData = await rpc("overview");
      setOverview(overviewData);
      const historyData = await rpc("history");
      setHistory(historyData);
    } catch (error) {
      showError(error);
    }
  };
  (0, import_react2.useEffect)(() => {
    void load();
    const poll = window.setInterval(() => void refreshAfterWrite(), 6e4);
    return () => {
      window.clearInterval(poll);
      if (saveTimer.current !== null) clearTimeout(saveTimer.current);
      if (secretTimer.current !== null) clearTimeout(secretTimer.current);
    };
  }, [rpc]);
  const mutate = (updater) => {
    const current = draftRef.current;
    if (!current) return;
    const next = updater(current);
    draftRef.current = next;
    setDraft(next);
    scheduleSave();
  };
  const scheduleSave = () => {
    setSaveState("saving");
    if (saveTimer.current !== null) clearTimeout(saveTimer.current);
    saveTimer.current = window.setTimeout(() => void save(), 800);
  };
  const save = async () => {
    const current = draftRef.current;
    if (!current) return;
    try {
      await rpc("config/patch", { patch: toPatch(current), revision });
      await refreshAfterWrite();
      setSaveState("saved");
    } catch (error) {
      showError(error);
      void load();
    }
  };
  const queueSecret = (provider, value) => {
    if (secretTimer.current !== null) clearTimeout(secretTimer.current);
    secretTimer.current = window.setTimeout(() => {
      secretTimer.current = null;
      secretQueue.current = secretQueue.current.then(async () => {
        setSaveState("saving");
        await rpc("config/setSecret", { path: ["providers", provider, "apiKey"], value, revision });
        await refreshAfterWrite();
        setSaveState("saved");
      }).catch((error) => showError(error));
    }, 600);
  };
  const secretSet = (provider) => {
    const slot = secrets.find((entry) => entry.path.join(".") === `providers.${provider}.apiKey`);
    return Boolean(slot?.set);
  };
  if (!draft) {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "bm-empty", children: t("loading") });
  }
  const shiftStatMonth = (delta) => {
    const next = new Date(statMonthYear.year, statMonthYear.month + delta, 1);
    setStatMonthYear({ year: next.getFullYear(), month: next.getMonth() });
  };
  const { first: statStart, end: statEnd } = heatmapRange(statMonthYear.year, statMonthYear.month, 12, heatDays);
  const heatDateLabel = (date) => `${date.getFullYear()} / ${String(date.getMonth() + 1).padStart(2, "0")} / ${String(date.getDate()).padStart(2, "0")}`;
  const now = /* @__PURE__ */ new Date();
  const statIsCurrent = statMonthYear.year === now.getFullYear() && statMonthYear.month === now.getMonth();
  const summaryModels = Object.entries(overview?.models ?? {});
  const providerModels = summaryModels.reduce((groups, [id, stat]) => {
    const slash = id.indexOf("/");
    const provider = slash < 0 ? "deepseek-official" : id.slice(0, slash);
    const total = groups[provider] ?? (groups[provider] = { requests: 0, input: 0, cacheRead: 0, output: 0, cost: 0 });
    total.requests += stat.requests;
    total.input += stat.input;
    total.cacheRead += stat.cacheRead;
    total.output += stat.output;
    total.cost += stat.cost;
    return groups;
  }, {});
  const summaryTokens = summaryModels.reduce((sum, [, stat]) => sum + modelTokens(stat), 0);
  const summaryPromptTokens = summaryModels.reduce((sum, [, stat]) => sum + stat.input + stat.cacheRead, 0);
  const summaryCacheTokens = summaryModels.reduce((sum, [, stat]) => sum + stat.cacheRead, 0);
  const summaryCacheRate = summaryPromptTokens > 0 ? (summaryCacheTokens / summaryPromptTokens * 100).toFixed(1) + "%" : "—";
  const summaryActiveDays = Object.values(history?.daily ?? {}).filter((day) => day.requests > 0).length;
  const mostUsedModel = summaryModels.reduce(
    (best, row) => !best || row[1].requests > best[1].requests ? row : best,
    null
  );
  const allModelIds = Object.keys(overview?.models ?? {});
  const visibleModels = draft.display.visibleModels;
  const newlyDiscoveredModels = allModelIds.filter((id) => !draft.display.knownModels.includes(id));
  const filteredModels = visibleModels.length > 0 ? [.../* @__PURE__ */ new Set([...visibleModels, ...newlyDiscoveredModels])] : allModelIds;
  const toggleModel = (modelId) => {
    mutate((c) => {
      const current = c.display.visibleModels.length > 0 ? [...c.display.visibleModels, ...newlyDiscoveredModels] : allModelIds;
      const nextSet = new Set(current);
      if (nextSet.has(modelId)) nextSet.delete(modelId);
      else nextSet.add(modelId);
      return {
        ...c,
        display: {
          ...c.display,
          visibleModels: [...nextSet],
          knownModels: [.../* @__PURE__ */ new Set([...c.display.knownModels, ...allModelIds])]
        }
      };
    });
  };
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "bm-settings", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "bm-group bm-stats-group", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "bm-stats-head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "bm-group-title", children: t("consumptionStats") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "bm-tabs", children: [30, 90, void 0].map((days) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "button",
          {
            type: "button",
            className: "bm-tab",
            "data-active": heatDays === days || void 0,
            "aria-pressed": heatDays === days,
            onClick: () => setHeatDays(days),
            children: days ? days + " " + t("daysUnit") : t("heatYear")
          },
          days ?? "year"
        )) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "bm-stats-summary", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("strong", { children: overview ? fmtTokens(summaryTokens) : "—" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("summaryTokens") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("strong", { children: typeof overview?.sessionCount === "number" ? overview.sessionCount.toLocaleString() : "—" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("summarySessions") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("strong", { children: overview ? overview.totals.requests.toLocaleString() : "—" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("summaryRequests") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("strong", { children: overview ? summaryCacheRate : "—" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("summaryCacheRate") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("strong", { children: history ? summaryActiveDays.toLocaleString() : "—" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("summaryActiveDays") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("strong", { className: "bm-stats-summary-model", title: mostUsedModel?.[0] ?? "—", children: mostUsedModel?.[0] ?? "—" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("summaryMostUsed") })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "bm-months", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "bm-iconbtn", onClick: () => shiftStatMonth(-1), "aria-label": "previous", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("svg", { viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M10 3.5L5.5 8l4.5 4.5" }) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { children: [
          heatDateLabel(statStart),
          " — ",
          heatDateLabel(statEnd)
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "bm-iconbtn", onClick: () => shiftStatMonth(1), disabled: statIsCurrent, "aria-label": "next", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("svg", { viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M6 3.5l4.5 4.5L6 12.5" }) }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(MonthHeatmap, { daily: history?.daily ?? {}, year: statMonthYear.year, month: statMonthYear.month, months: 12, days: heatDays }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "bm-note", children: t("heatNote") })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "bm-group", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "bm-stats-head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "bm-group-title", children: t("dailyTokens") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "bm-tabs", children: [7, 14, 30].map((days) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
          "button",
          {
            type: "button",
            className: "bm-tab",
            "data-active": rangeDays === days || void 0,
            onClick: () => setRangeDays(days),
            children: [
              days,
              " ",
              t("daysUnit")
            ]
          },
          days
        )) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "bm-stacked-card", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StackedBarChart, { daily: history?.daily ?? {}, days: rangeDays, modelIds: allModelIds, visibleModels: filteredModels, onToggleModel: toggleModel }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "bm-group", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "bm-group-title", children: t("modelUsage") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(DonutChart, { models: overview?.models ?? {}, visibleModels: filteredModels })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "bm-group", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "bm-group-title", children: t("providerUsage") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(DonutChart, { models: providerModels })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "bm-group", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "bm-toggle", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("enable") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "bm-switch", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { type: "checkbox", checked: draft.enabled, onChange: (event) => mutate((c) => ({ ...c, enabled: event.target.checked })) }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("i", {})
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "bm-grid2", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "bm-field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { children: t("refreshInterval") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
          "select",
          {
            className: "bm-select",
            value: draft.refreshInterval,
            onChange: (event) => mutate((c) => ({ ...c, refreshInterval: Number(event.target.value) })),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: 5, children: "5s" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: 30, children: "30s" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: 60, children: "60s" })
            ]
          }
        )
      ] }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "bm-group bm-keys-card", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "bm-group-title", children: t("providerKeys") }),
      PROVIDERS.map((id) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "bm-key-block", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "bm-key-row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "bm-key-name", children: PROVIDER_LABELS[id] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "bm-secret bm-secret-grow", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "input",
            {
              className: "bm-input",
              type: "password",
              autoComplete: "off",
              placeholder: secretSet(id) ? t("keySet") : t("keyUnset"),
              value: "",
              onChange: (event) => {
                if (event.target.value) queueSecret(id, event.target.value);
                event.target.value = "";
              }
            }
          ) })
        ] }),
        id === "deepseek" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "bm-field bm-source-field", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { children: t("balanceSource") }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
            "select",
            {
              className: "bm-select",
              value: draft.providers[id]?.source ?? "auto",
              onChange: (event) => mutate((c) => ({
                ...c,
                providers: { ...c.providers, [id]: { ...c.providers[id], source: event.target.value } }
              })),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "auto", children: t("sourceAuto") }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "account", children: t("sourceAccount") }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "key", children: t("sourceKey") })
              ]
            }
          )
        ] }) : null
      ] }, id)),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "bm-note", children: t("deepseekAutoKey") })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "bm-group", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "bm-group-title", children: t("displayTitle") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "bm-grid2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "bm-field", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { children: t("defaultProvider") }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "select",
            {
              className: "bm-select",
              value: draft.display.provider,
              onChange: (event) => mutate((c) => ({ ...c, display: { ...c.display, provider: event.target.value } })),
              children: PROVIDERS.map((id) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: id, children: PROVIDER_LABELS[id] }, id))
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "bm-field", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { children: t("balanceField") }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
            "select",
            {
              className: "bm-select",
              value: draft.display.field,
              onChange: (event) => mutate((c) => ({ ...c, display: { ...c.display, field: event.target.value } })),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "total", children: t("fieldTotal") }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "available", children: t("fieldAvailable") })
              ]
            }
          )
        ] })
      ] }),
      [
        ["showBalance", "setShowBalance"],
        ["showToday", "setShowToday"],
        ["showRemaining", "setShowRemaining"],
        ["showPeak", "setShowPeak"],
        ["showRefresh", "setShowRefresh"]
      ].map(([key, labelKey]) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "bm-toggle", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t(labelKey) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "bm-switch", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "input",
            {
              type: "checkbox",
              checked: draft.display[key],
              onChange: (event) => mutate((c) => ({ ...c, display: { ...c.display, [key]: event.target.checked } }))
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("i", {})
        ] })
      ] }, key))
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "bm-group", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "bm-group-title", children: t("limitsTitle") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "bm-limit-grid", children: LIMIT_KEYS.map((key) => {
        const limit = draft.limits[key];
        return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "bm-limit-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "bm-limit-name", children: [
            t(`limit.${key}`),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "bm-switch", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { type: "checkbox", checked: limit.enabled, onChange: (event) => mutate((c) => ({ ...c, limits: { ...c.limits, [key]: { ...c.limits[key], enabled: event.target.checked } } })) }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("i", {})
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "bm-field", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { children: t("limitValue") }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              "input",
              {
                className: "bm-input",
                value: limit.value,
                disabled: !limit.enabled,
                onChange: (event) => mutate((c) => ({ ...c, limits: { ...c.limits, [key]: { ...c.limits[key], value: event.target.value } } }))
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "bm-field", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { children: t("limitAction") }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
              "select",
              {
                className: "bm-select",
                value: limit.action,
                disabled: !limit.enabled,
                onChange: (event) => mutate((c) => ({ ...c, limits: { ...c.limits, [key]: { ...c.limits[key], action: event.target.value } } })),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "warn", children: t("actionWarn") }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "block", children: t("actionBlock") })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "bm-toggle", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("showInSidebar") }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "bm-switch", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { type: "checkbox", checked: limit.showInSidebar, disabled: !limit.enabled, onChange: (event) => mutate((c) => ({ ...c, limits: { ...c.limits, [key]: { ...c.limits[key], showInSidebar: event.target.checked } } })) }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("i", {})
            ] })
          ] })
        ] }, key);
      }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("details", { className: "bm-advanced", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("summary", { children: t("advanced") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "bm-advanced-body", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "bm-note", children: t("advancedHint") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "bm-field", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { children: t("pricingStatus") }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "bm-pricing-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "bm-pricing-state", children: statusLabel(overview) }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "bm-pricing-ago", children: syncAgo(overview) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "bm-note", children: t("pricingNote") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "bm-grid2", children: PROVIDERS.map((id) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "bm-field", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { children: [
            PROVIDER_LABELS[id],
            " Base URL"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "input",
            {
              className: "bm-input",
              value: draft.providers[id]?.baseURL ?? "",
              onChange: (event) => mutate((c) => ({
                ...c,
                providers: { ...c.providers, [id]: { baseURL: event.target.value } }
              }))
            }
          )
        ] }, id)) })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "bm-save", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "bm-save-hint", "data-error": saveState === "error" || void 0, children: saveState === "saving" ? t("saving") : saveState === "saved" ? t("saved") : saveState === "error" ? `${t("saveError")}${errorDetail ? ` · ${errorDetail}` : ""}` : "" }),
      saveState === "error" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "bm-dashed", style: { borderStyle: "solid" }, onClick: () => void save(), children: t("retry") }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "bm-pill-button", onClick: () => void save(), children: t("saveNow") })
    ] })
  ] });
}

// src/client/page.tsx
var import_jsx_runtime3 = require("react/jsx-runtime");
function BalancePanelIcon({ size = 16 }) {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
    "svg",
    {
      viewBox: "0 0 24 24",
      width: size,
      height: size,
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("rect", { x: "3", y: "6", width: "18", height: "13", rx: "2" }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M3 10h18" }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M16 14.5h2" })
      ]
    }
  );
}
function BalanceMonitorPage({ rpc, goBack }) {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "bm-page", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "bm-page-head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "bm-page-heading", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h1", { className: "bm-page-title", children: t("name") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "bm-page-intro", children: t("pageIntro") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { type: "button", className: "bm-back", onClick: goBack, children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
          "svg",
          {
            viewBox: "0 0 24 24",
            width: 14,
            height: 14,
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            "aria-hidden": "true",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M19 12H5" }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "m12 19-7-7 7-7" })
            ]
          }
        ),
        t("back")
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(SettingsCard, { rpc })
  ] });
}

// src/client/widget.tsx
var import_react4 = require("react");
var import_react_dom2 = require("react-dom");

// src/client/pricing-notice.tsx
var import_react3 = require("react");
var import_react_dom = require("react-dom");

// src/client/store.ts
var listeners = /* @__PURE__ */ new Set();
var state = {
  overview: null,
  history: null,
  sessions: [],
  loading: true,
  error: null,
  refreshedAt: 0
};
var snapshot = { ...state };
function notify() {
  snapshot = { ...state };
  for (const listener of [...listeners]) listener();
}
function subscribe(listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
function getSnapshot() {
  return snapshot;
}
var inflight = null;
async function refreshAll(rpc, includeSessions = false) {
  if (inflight !== null) return inflight;
  inflight = (async () => {
    try {
      const [overview, history, sessionPage] = await Promise.all([
        rpc("overview"),
        rpc("history"),
        includeSessions ? rpc("sessions", { limit: 200 }) : Promise.resolve(null)
      ]);
      state.overview = overview;
      state.history = history;
      if (sessionPage) state.sessions = sessionPage.rows;
      state.error = null;
      state.refreshedAt = Date.now();
    } catch (error) {
      state.error = error instanceof Error ? error.message : String(error);
    } finally {
      state.loading = false;
      notify();
    }
  })();
  await inflight;
  inflight = null;
}
async function manualRefresh(rpc) {
  try {
    await rpc("refresh");
  } catch {
  }
  await refreshAll(rpc, true);
}

// src/client/pricing-notice.tsx
var import_jsx_runtime4 = require("react/jsx-runtime");
var PrimitivesModal = null;
var PrimitivesButton = null;
try {
  const primitives = require("@deepseek-ai/dsh-client-ui-primitives/client");
  PrimitivesModal = primitives?.Modal ?? null;
  PrimitivesButton = primitives?.Button ?? null;
} catch {
}
function diffModels(notice) {
  const rows = [];
  const ids = [.../* @__PURE__ */ new Set([...Object.keys(notice.old?.models ?? {}), ...Object.keys(notice.new?.models ?? {})])];
  for (const id of ids) {
    const prev = notice.old?.models?.[id];
    const next = notice.new?.models?.[id];
    if (!prev && next) rows.push({ id, status: "added", prev: next, next });
    else if (prev && !next) rows.push({ id, status: "removed", prev, next });
    else if (prev && next && (prev.input !== next.input || prev.cacheHit !== next.cacheHit || prev.output !== next.output)) {
      rows.push({ id, status: "changed", prev, next });
    }
  }
  return rows.sort((a, b) => a.id.localeCompare(b.id));
}
var fmtWindows = (windows) => (windows ?? []).map(([start, end]) => `${start}–${end}`).join("、") || "—";
function PriceCell({ before, after }) {
  const changed = before !== after;
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "bm-notice-price", children: [
    changed && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("s", { className: "bm-notice-old", children: before }),
    changed && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { "aria-hidden": "true", children: " → " }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "bm-notice-new", "data-changed": changed || void 0, children: after })
  ] });
}
function PricingChangeNotice({ rpc }) {
  const { overview } = (0, import_react3.useSyncExternalStore)(subscribe, getSnapshot);
  const notice = overview?.pricingNotice ?? null;
  const [busy, setBusy] = (0, import_react3.useState)(false);
  if (!notice || !rpc) return null;
  const dismiss = async () => {
    if (busy) return;
    setBusy(true);
    try {
      await rpc("pricing-notice/ack");
    } catch {
    } finally {
      setBusy(false);
      void refreshAll(rpc);
    }
  };
  const rows = diffModels(notice);
  const oldRules = notice.old;
  const newRules = notice.new;
  const rules = [];
  if (oldRules && newRules) {
    if (JSON.stringify(oldRules.peakWindows) !== JSON.stringify(newRules.peakWindows)) {
      rules.push({ key: "peakWindows", label: t("rulePeakWindows"), before: fmtWindows(oldRules.peakWindows), after: fmtWindows(newRules.peakWindows) });
    }
    if (oldRules.offPeakFactor !== newRules.offPeakFactor) {
      rules.push({ key: "offPeakFactor", label: t("ruleOffPeakFactor"), before: `×${oldRules.offPeakFactor}`, after: `×${newRules.offPeakFactor}` });
    }
    if (oldRules.weekendOffPeak !== newRules.weekendOffPeak) {
      rules.push({ key: "weekendOffPeak", label: t("ruleWeekend"), before: t(oldRules.weekendOffPeak ? "on" : "off"), after: t(newRules.weekendOffPeak ? "on" : "off") });
    }
    if (oldRules.holidayOffPeak !== newRules.holidayOffPeak) {
      rules.push({ key: "holidayOffPeak", label: t("ruleHoliday"), before: t(oldRules.holidayOffPeak ? "on" : "off"), after: t(newRules.holidayOffPeak ? "on" : "off") });
    }
  }
  const when = new Date(notice.fetchedAt).toLocaleString();
  const description = `${t("noticeDesc")} (${t("updated")} ${when})`;
  const body = /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "bm-notice", children: [
    rows.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("table", { className: "bm-notice-table", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("tr", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("th", { children: t("noticeColModel") }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("th", { children: t("noticeColHit") }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("th", { children: t("noticeColMiss") }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("th", { children: t("noticeColOut") })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("tbody", { children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("tr", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("td", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "bm-notice-model", children: row.id }),
          row.status !== "changed" && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "bm-notice-tag", "data-kind": row.status, children: row.status === "added" ? t("noticeAdded") : t("noticeRemoved") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(PriceCell, { before: row.prev.cacheHit, after: row.next.cacheHit }) }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(PriceCell, { before: row.prev.input, after: row.next.input }) }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(PriceCell, { before: row.prev.output, after: row.next.output }) })
      ] }, row.id)) })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "bm-notice-nomodels", children: t("noticeNoModels") }),
    rules.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "bm-notice-rules", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "bm-notice-rules-title", children: t("noticeRulesTitle") }),
      rules.map((rule) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "bm-notice-rule", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "bm-notice-rule-label", children: rule.label }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "bm-notice-rule-value", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("s", { className: "bm-notice-old", children: rule.before }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { "aria-hidden": "true", children: "→" }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "bm-notice-new", "data-changed": "true", children: rule.after })
        ] })
      ] }, rule.key))
    ] })
  ] });
  if (PrimitivesModal && PrimitivesButton) {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
      PrimitivesModal,
      {
        open: true,
        onClose: dismiss,
        className: "bm-notice-dialog",
        title: t("noticeTitle"),
        closeLabel: t("noticeClose"),
        description,
        footer: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(PrimitivesButton, { variant: "primary", size: "sm", onClick: dismiss, disabled: busy, children: t("noticeAck") }),
        children: body
      }
    );
  }
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
    FallbackModal,
    {
      title: t("noticeTitle"),
      description,
      onClose: dismiss,
      footer: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { type: "button", className: "bm-notice-ack", onClick: dismiss, disabled: busy, children: t("noticeAck") }),
      children: body
    }
  );
}
function FallbackModal({ title, description, onClose, footer, children }) {
  (0, import_react3.useEffect)(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);
  return (0, import_react_dom.createPortal)(
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
      "div",
      {
        onClick: onClose,
        style: {
          position: "fixed",
          inset: 0,
          zIndex: 9999,
          display: "grid",
          placeItems: "center",
          background: "rgba(15,18,25,.45)",
          backdropFilter: "blur(6px)",
          WebkitBackdropFilter: "blur(6px)"
        },
        children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
          "div",
          {
            role: "dialog",
            "aria-modal": "true",
            "aria-label": title,
            onClick: (event) => event.stopPropagation(),
            style: {
              width: "min(640px, 94vw)",
              background: "var(--dsw-alias-bg-layer-1, #fff)",
              borderRadius: 16,
              boxShadow: "0 24px 64px rgba(15,18,25,.28), 0 2px 8px rgba(15,18,25,.12)",
              overflow: "hidden",
              color: "var(--dsw-alias-label-primary, #14161a)",
              fontFamily: "inherit"
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { style: { padding: "20px 22px 6px" }, children: [
                /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between" }, children: [
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h2", { className: "bm-notice-fallback-title", children: title }),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                    "button",
                    {
                      type: "button",
                      onClick: onClose,
                      "aria-label": t("noticeClose"),
                      style: { appearance: "none", border: 0, background: "none", cursor: "pointer", width: 26, height: 26, borderRadius: 8, color: "var(--dsw-alias-label-tertiary, #9aa1ad)", fontSize: 13 },
                      children: "✕"
                    }
                  )
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "bm-notice-fallback-desc", children: description }),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { style: { padding: "14px 0 4px" }, children })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "bm-notice-fallback-footer", children: footer })
            ]
          }
        )
      }
    ),
    document.body
  );
}

// src/client/widget.tsx
var import_jsx_runtime5 = require("react/jsx-runtime");
var PROVIDER_LABELS2 = {
  deepseek: "DeepSeek",
  zhipu: "Zhipu GLM",
  openrouter: "OpenRouter",
  tavily: "Tavily"
};
var WIN_KEY = "dsh-balance-monitor.window";
var MIN_W = 320;
var MIN_H = 420;
function currencySymbol(currency) {
  return currency === "USD" ? "$" : "¥";
}
function providerPrimary(provider, field) {
  if (!provider) return null;
  const value = field === "available" ? provider.available : provider.total;
  return typeof value === "number" ? value : null;
}
function timeAgo(ms) {
  const seconds = Math.max(0, Math.round((Date.now() - ms) / 1e3));
  if (seconds < 60) return `${seconds}s`;
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h`;
  return `${Math.round(hours / 24)}d`;
}
function openSettingsSection() {
  const triggers = Array.from(document.querySelectorAll('button[aria-haspopup="dialog"]'));
  const trigger = triggers.find((button) => {
    const rect = button.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0 && rect.left < 340;
  });
  if (!trigger) return;
  trigger.click();
  window.setTimeout(() => {
    const dialog = document.querySelector('[role="dialog"]');
    if (!dialog) return;
    const rows = Array.from(dialog.querySelectorAll("nav button"));
    const row = rows.find((button) => (button.textContent ?? "").trim() === t("settingsNav"));
    row?.click();
  }, 600);
}
function failureText(error) {
  if (error === "no-api-key") return t("noKey");
  if (error === "account-signed-out") return t("accountSignedOut");
  if (error === "account-failed") return t("accountFailed");
  return error ?? null;
}
var SafeBoundary = class extends import_react4.Component {
  constructor() {
    super(...arguments);
    __publicField(this, "state", { failed: false });
  }
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
};
function Card({ children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(SafeBoundary, { fallback: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "bm-empty", children: "—" }), children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "bm-card", children }) });
}
function RefreshIcon({ spinning }) {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("svg", { className: spinning ? "bm-spin" : void 0, viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round", children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: "M13.5 8a5.5 5.5 0 1 1-1.6-3.9" }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: "M13.7 1.8v3.4h-3.4" })
  ] });
}
function CloseIcon() {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("svg", { viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: "M4 4l8 8M12 4l-8 8" }) });
}
function GearIcon() {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("svg", { viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: "1.4", strokeLinecap: "round", strokeLinejoin: "round", children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("circle", { cx: "8", cy: "8", r: "2.2" }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: "M8 1.6l.9 1.6 1.8.2 1.3-1.1 1.3 1.3-1.1 1.3.2 1.8 1.6.9-1.6.9-.2 1.8 1.1 1.3-1.3 1.3-1.3-1.1-1.8.2-.9 1.6-.9-1.6-1.8-.2-1.3 1.1L2.7 9.8l1.1-1.3-.2-1.8L2 5.8l1.6-.9.2-1.8L2.7 1.8 4 .5l1.3 1.1 1.8-.2z" })
  ] });
}
function loadWindowPrefs() {
  try {
    const raw = localStorage.getItem(WIN_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (typeof parsed?.x === "number" && typeof parsed?.y === "number" && typeof parsed?.w === "number" && typeof parsed?.h === "number") return parsed;
  } catch {
  }
  return null;
}
function SidebarWidget({ wide, rpc }) {
  const snapshot2 = (0, import_react4.useSyncExternalStore)(subscribe, getSnapshot);
  const { overview, error } = snapshot2;
  const [open, setOpen] = (0, import_react4.useState)(false);
  const [anchor, setAnchor] = (0, import_react4.useState)(null);
  const buttonRef = (0, import_react4.useRef)(null);
  const [spinning, setSpinning] = (0, import_react4.useState)(false);
  const openedAt = (0, import_react4.useRef)(0);
  const lastStatsPoll = (0, import_react4.useRef)(0);
  const display = overview?.display;
  const providerId = display?.provider ?? "deepseek";
  const provider = overview?.providers?.[providerId];
  const primary = providerPrimary(provider, display?.field ?? "total");
  const currency = currencySymbol(provider?.currency);
  const peak = overview?.peak?.status ?? "off-peak";
  const todayCost = overview?.today.cost ?? 0;
  const dailyLimit = overview?.limits?.find((row) => row.key === "daily");
  const totalLimit = overview?.limits?.find((row) => row.key === "total");
  const anyLimitExceeded = overview?.limits?.some((row) => row.enabled && row.exceeded) ?? false;
  const anyBlocked = overview?.limits?.some((row) => row.enabled && row.exceeded && row.action === "block") ?? false;
  const showRemaining = display?.showRemaining && (dailyLimit?.enabled || totalLimit?.enabled);
  const limitRow = dailyLimit?.enabled ? dailyLimit : totalLimit;
  (0, import_react4.useEffect)(() => {
    if (!rpc) return;
    void manualRefresh(rpc);
    const timer = setInterval(() => void refreshAll(rpc), (overview?.refreshInterval ?? 60) * 1e3);
    return () => clearInterval(timer);
  }, [rpc, overview?.refreshInterval]);
  (0, import_react4.useEffect)(() => {
    if (!rpc) return;
    const refreshStatsSoon = () => {
      const now = Date.now();
      if (now - lastStatsPoll.current < 4e3) return;
      lastStatsPoll.current = now;
      void refreshAll(rpc);
    };
    const timer = window.setInterval(refreshStatsSoon, 6e3);
    document.addEventListener("visibilitychange", refreshStatsSoon);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refreshStatsSoon);
    };
  }, [rpc]);
  const openPanel = () => {
    const now = Date.now();
    if (open && now - openedAt.current < 350) return;
    openedAt.current = now;
    const rect = buttonRef.current?.getBoundingClientRect();
    if (rect) {
      const viewportHeight = window.innerHeight;
      const placeAbove = rect.bottom + 480 > viewportHeight && rect.top > 480;
      setAnchor({ x: rect.right, y: placeAbove ? rect.top : rect.bottom, top: placeAbove });
    }
    setOpen((previous) => !previous);
    if (!open) void refreshAll(rpc, true);
  };
  const doRefresh = async () => {
    setSpinning(true);
    try {
      await manualRefresh(rpc);
    } finally {
      setSpinning(false);
    }
  };
  const balanceLabel = provider?.ok === false && (provider?.error === "no-api-key" || provider?.error === "account-signed-out") ? t("noKey") : `${currency}${fmtMoney(primary)}`;
  const balanceStale = provider?.ok === false && typeof primary === "number";
  const plateTitle = balanceStale ? `${t("name")} · ${t("staleHint")}` : t("name");
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(SafeBoundary, { fallback: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "bm-empty", children: "—" }), children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
      "div",
      {
        ref: buttonRef,
        className: `bm-widget${wide ? "" : " bm-widget-rail"}`,
        "data-active": open || void 0,
        style: { borderRadius: 999 },
        role: "button",
        tabIndex: 0,
        "aria-haspopup": "dialog",
        "aria-expanded": open,
        onClick: openPanel,
        onKeyDown: (event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openPanel();
          }
        },
        title: plateTitle,
        children: wide ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
          display?.showPeak !== false && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "bm-trend", "data-status": peak, "data-tip": peak === "peak" ? t("peak") : t("offpeak"), children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("i", {}),
            peak === "peak" ? t("peakShort") : t("offpeakShort")
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "bm-pill-main", children: [
            display?.showBalance !== false && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              "span",
              {
                className: "bm-primary",
                "data-warn": anyLimitExceeded || void 0,
                "data-critical": anyBlocked || void 0,
                "data-stale": balanceStale || void 0,
                children: balanceLabel
              }
            ),
            display?.showToday !== false && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "bm-secondary", children: [
              t("today"),
              " ",
              currency,
              fmtMoney(todayCost),
              showRemaining && limitRow ? ` · ${fmtMoney(limitRow.remaining)} / ${fmtMoney(limitRow.value)}` : ""
            ] })
          ] }),
          display?.showRefresh !== false && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
            "button",
            {
              type: "button",
              className: "bm-iconbtn",
              disabled: spinning,
              "aria-label": t("refresh"),
              title: t("refresh"),
              onClick: (event) => {
                event.stopPropagation();
                void doRefresh();
              },
              children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(RefreshIcon, { spinning })
            }
          ),
          showRemaining && limitRow && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "bm-strip", "data-warn": limitRow.exceeded || void 0, "data-critical": limitRow.action === "block" && limitRow.exceeded || void 0, children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("i", { style: { width: `${Math.min(100, Math.round(limitRow.progress * 100))}%` } }) })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
          display?.showPeak !== false && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
            "span",
            {
              className: "bm-rail-trend",
              "data-status": peak,
              title: peak === "peak" ? t("peak") : t("offpeak"),
              children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("i", {})
            }
          ),
          display?.showBalance !== false && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
            "span",
            {
              className: "bm-rail-balance",
              "data-warn": anyLimitExceeded || void 0,
              "data-critical": anyBlocked || void 0,
              "data-stale": balanceStale || void 0,
              children: balanceLabel
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(PricingChangeNotice, { rpc }),
    open && anchor && overview && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(FloatWindow, { anchor, onClose: () => setOpen(false), rpc, providerId }),
    open && !overview && error && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "bm-empty", children: error })
  ] });
}
function FloatWindow({
  anchor,
  onClose,
  rpc,
  providerId
}) {
  const snapshot2 = (0, import_react4.useSyncExternalStore)(subscribe, getSnapshot);
  const { overview, history, sessions } = snapshot2;
  const [provider, setProvider] = (0, import_react4.useState)(providerId);
  const [year, setYear] = (0, import_react4.useState)((/* @__PURE__ */ new Date()).getFullYear());
  const [month, setMonth] = (0, import_react4.useState)((/* @__PURE__ */ new Date()).getMonth());
  const [spinning, setSpinning] = (0, import_react4.useState)(false);
  const [showAllSessions, setShowAllSessions] = (0, import_react4.useState)(false);
  const [expanded, setExpanded] = (0, import_react4.useState)(/* @__PURE__ */ new Set());
  const [pos, setPos] = (0, import_react4.useState)(() => {
    const saved = loadWindowPrefs();
    if (saved) return { x: saved.x, y: saved.y };
    const viewportHeight = window.innerHeight;
    return anchor.top ? { x: anchor.x + 10, y: Math.max(12, anchor.y - 420) } : { x: anchor.x + 10, y: Math.min(viewportHeight - 460, anchor.y + 10) };
  });
  const [size, setSize] = (0, import_react4.useState)(() => {
    const saved = loadWindowPrefs();
    return {
      w: saved?.w ?? 380,
      h: saved?.h ?? Math.min(640, Math.max(480, window.innerHeight - 120))
    };
  });
  const [dragging, setDragging] = (0, import_react4.useState)(false);
  const [resizing, setResizing] = (0, import_react4.useState)(false);
  const dragState = (0, import_react4.useRef)(null);
  (0, import_react4.useEffect)(() => {
    try {
      localStorage.setItem(WIN_KEY, JSON.stringify({ x: pos.x, y: pos.y, w: size.w, h: size.h }));
    } catch {
    }
  }, [pos, size]);
  (0, import_react4.useEffect)(() => {
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);
  const startDrag = (event) => {
    if (event.button !== 0) return;
    dragState.current = { dx: event.clientX - pos.x, dy: event.clientY - pos.y };
    setDragging(true);
    event.preventDefault();
  };
  const startResize = (event) => {
    if (event.button !== 0) return;
    dragState.current = { dx: event.clientX, dy: event.clientY, w0: size.w, h0: size.h };
    setResizing(true);
    event.preventDefault();
  };
  (0, import_react4.useEffect)(() => {
    if (!dragging && !resizing) return;
    const onMove = (event) => {
      if (!dragState.current) return;
      if (dragging) {
        setPos({
          x: Math.min(Math.max(8, event.clientX - dragState.current.dx), window.innerWidth - 120),
          y: Math.min(Math.max(8, event.clientY - dragState.current.dy), window.innerHeight - 80)
        });
      } else {
        const w = Math.max(MIN_W, Math.min(window.innerWidth - 20, dragState.current.w0 + (event.clientX - dragState.current.dx)));
        const h = Math.max(MIN_H, Math.min(window.innerHeight - 20, dragState.current.h0 + (event.clientY - dragState.current.dy)));
        setSize({ w, h });
      }
    };
    const onUp = () => {
      setDragging(false);
      setResizing(false);
      dragState.current = null;
    };
    document.addEventListener("pointermove", onMove);
    document.addEventListener("pointerup", onUp);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerup", onUp);
    };
  }, [dragging, resizing]);
  if (!overview) return null;
  const prov = overview.providers[provider];
  const field = overview.display?.field ?? "total";
  const primary = providerPrimary(prov, field);
  const currency = currencySymbol(prov?.currency);
  const peak = overview.peak?.status ?? "off-peak";
  const today = overview.today ?? { cost: 0, requests: 0, models: {} };
  const limits = overview.limits ?? [];
  const enabledLimits = limits.filter((row) => row.enabled);
  const displayOptions = Object.keys(overview.providers);
  const totalTokens = Object.values(overview.models ?? {}).reduce((sum, stat) => sum + modelTokens(stat), 0);
  const topModels = Object.entries(overview.models ?? {}).map(([id, stat]) => ({ id, tokens: modelTokens(stat) })).filter((row) => row.tokens > 0).sort((a, b) => b.tokens - a.tokens).slice(0, 3);
  const providerTotal = providerPrimary(prov, "total");
  const quotaProgress = providerTotal && providerTotal > 0 ? Math.min(1, overview.totals.cost / providerTotal) : 0;
  const providerError = prov?.ok === false ? failureText(prov.error) : null;
  const providerSource = prov?.source === "account" ? t("sourceAccountTag") : null;
  const hasBalance = typeof primary === "number";
  const todayModels = Object.entries(today.models ?? {}).map(([id, stat]) => ({ id, stat })).filter((row) => row.stat.cost > 0 || modelTokens(row.stat) > 0).sort((a, b) => modelTokens(b.stat) - modelTokens(a.stat));
  const doRefresh = async () => {
    setSpinning(true);
    try {
      await manualRefresh(rpc);
    } finally {
      setSpinning(false);
    }
  };
  const shiftMonth = (delta) => {
    const next = new Date(year, month + delta, 1);
    setYear(next.getFullYear());
    setMonth(next.getMonth());
  };
  const byId = new Map(sessions.map((session) => [session.id, session]));
  const childrenOf = (id) => sessions.filter((session) => session.parentSession === id).sort((a, b) => (b.lastEvent ?? 0) - (a.lastEvent ?? 0));
  const toggleExpand = (key) => {
    setExpanded((previous) => {
      const next = new Set(previous);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };
  const UNTITLED = t("untitled");
  const groupMap = /* @__PURE__ */ new Map();
  for (const session of sessions) {
    if (session.parentSession && byId.has(session.parentSession)) continue;
    const key = session.title || UNTITLED;
    const list = groupMap.get(key) ?? [];
    list.push(session);
    groupMap.set(key, list);
  }
  const titleGroups = [...groupMap.entries()].map(([title, list]) => {
    const sorted = [...list].sort((a, b) => (b.lastEvent ?? 0) - (a.lastEvent ?? 0));
    const cost = sorted.reduce((sum, s) => sum + s.cost, 0);
    const requests = sorted.reduce((sum, s) => sum + s.requests, 0);
    return { key: `title:${title}`, title, list: sorted, cost, requests, lastEvent: sorted[0]?.lastEvent ?? 0 };
  }).sort((a, b) => b.lastEvent - a.lastEvent);
  const visibleGroups = showAllSessions ? titleGroups : titleGroups.slice(0, 6);
  const totalGroups = titleGroups.length;
  const now = /* @__PURE__ */ new Date();
  const isCurrentMonth = year === now.getFullYear() && month === now.getMonth();
  const renderSessionDetail = (session) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "bm-session-detail", children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "bm-session-detail-row", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: session.id.slice(0, 8) }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { children: [
        currency,
        fmtMoney(session.cost)
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "bm-session-detail-row", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { children: [
        t("reqLabel"),
        " ",
        session.requests,
        " ",
        t("req")
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { children: [
        fmtTokens(session.tokens.uncached + session.tokens.cacheRead + session.tokens.output),
        " tokens"
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "bm-session-chips", children: Object.entries(session.models).map(([id, count]) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("i", { style: { background: modelColor(id) } }),
      id,
      " ×",
      count
    ] }, id)) })
  ] });
  const renderSessionRow = (session) => {
    const children = childrenOf(session.id);
    const isOpen = expanded.has(session.id);
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "bm-session-group", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
        "div",
        {
          className: "bm-list-row",
          role: "button",
          tabIndex: 0,
          onClick: () => toggleExpand(session.id),
          onKeyDown: (event) => {
            if (event.key === "Enter") toggleExpand(session.id);
          },
          children: [
            children.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("svg", { className: "bm-session-chevron", "data-open": isOpen || void 0, viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: "M6 3.5l4.5 4.5L6 12.5" }) }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "bm-session-chevron bm-session-leaf" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "bm-list-row-main", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "bm-list-sub", children: [
              session.lastEvent ? new Date(session.lastEvent).toLocaleString() : "",
              " · ",
              t("reqLabel"),
              " ",
              session.requests,
              " ",
              t("req")
            ] }) }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "bm-list-cost", children: [
              currency,
              fmtMoney(session.cost)
            ] })
          ]
        }
      ),
      isOpen && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "bm-session-children", children: [
        renderSessionDetail(session),
        children.map((child) => renderSessionRow(child))
      ] })
    ] }, session.id);
  };
  const renderTitleGroup = (group) => {
    const isOpen = expanded.has(group.key);
    const multiple = group.list.length > 1;
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "bm-session-group", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
        "div",
        {
          className: "bm-list-row",
          role: "button",
          tabIndex: 0,
          onClick: () => multiple ? toggleExpand(group.key) : void renderSessionRow(group.list[0]),
          onKeyDown: (event) => {
            if (event.key === "Enter" && multiple) toggleExpand(group.key);
          },
          children: [
            multiple ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("svg", { className: "bm-session-chevron", "data-open": isOpen || void 0, viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: "M6 3.5l4.5 4.5L6 12.5" }) }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "bm-session-chevron bm-session-leaf" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "bm-list-row-main", children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "bm-list-title", children: group.title }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "bm-list-sub", children: [
                t("reqLabel"),
                " ",
                group.requests,
                " ",
                t("req"),
                multiple ? ` · ${group.list.length} ${t("sessionCount")}` : ""
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "bm-list-cost", children: [
              currency,
              fmtMoney(group.cost)
            ] })
          ]
        }
      ),
      isOpen && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "bm-session-children", children: group.list.map((session) => renderSessionRow(session)) })
    ] }, group.key);
  };
  return (0, import_react_dom2.createPortal)(
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
      "div",
      {
        className: "bm-popover",
        "data-size": size.w < 350 ? "narrow" : size.w < 460 ? "mid" : "wide",
        "data-dragging": dragging || void 0,
        "data-resizing": resizing || void 0,
        style: { left: pos.x, top: pos.y, width: size.w, height: size.h },
        role: "dialog",
        "aria-label": t("name"),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "bm-pop-header", onPointerDown: startDrag, title: t("dragHint"), children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "bm-provider-chip", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              "select",
              {
                className: "bm-pop-select",
                value: provider,
                onChange: (event) => {
                  setProvider(event.target.value);
                  void refreshAll(rpc);
                },
                onPointerDown: (event) => event.stopPropagation(),
                children: displayOptions.map((id) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("option", { value: id, children: PROVIDER_LABELS2[id] ?? id }, id))
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "bm-trend", "data-status": peak, "data-tip": peak === "peak" ? t("peak") : t("offpeak"), children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("i", {}),
              peak === "peak" ? t("peakFull") : t("offpeakFull")
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { style: { flex: 1 } }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "bm-iconbtn", onClick: () => void doRefresh(), disabled: spinning, "aria-label": t("refresh"), title: t("refresh"), onPointerDown: (event) => event.stopPropagation(), children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(RefreshIcon, { spinning }) }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "bm-iconbtn", onClick: openSettingsSection, "aria-label": t("openSettings"), title: t("openSettings"), onPointerDown: (event) => event.stopPropagation(), children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(GearIcon, {}) }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "bm-iconbtn", onClick: onClose, "aria-label": "close", title: "close", onPointerDown: (event) => event.stopPropagation(), children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(CloseIcon, {}) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "bm-pop-body", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(Card, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "bm-card-head", children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "bm-card-label", children: PROVIDER_LABELS2[provider] ?? provider }),
                prov?.fetchedAt ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "bm-card-meta", children: [
                  t("updated"),
                  " ",
                  timeAgo(prov.fetchedAt)
                ] }) : null
              ] }),
              providerError !== null && !hasBalance ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "bm-big", "data-warn": true, children: "—" }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "bm-note", children: providerError })
              ] }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "bm-big", children: [
                  currency,
                  fmtMoney(primary)
                ] }),
                providerError !== null ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "bm-note", children: [
                  t("staleHint"),
                  typeof prov?.fetchedAt === "number" && prov.fetchedAt > 0 ? ` · ${t("updated")} ${timeAgo(prov.fetchedAt)}` : ""
                ] }) : null,
                /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "bm-quota-grid", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: t("quotaTotal") }),
                    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("strong", { children: [
                      currency,
                      fmtMoney(providerTotal)
                    ] })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: t("quotaSpent") }),
                    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("strong", { children: [
                      currency,
                      fmtMoney(overview.totals.cost)
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "bm-row", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: t("totalCost") }),
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { children: [
                    currency,
                    fmtMoney(overview.totals.cost),
                    " · ",
                    t("reqLabel"),
                    " ",
                    overview.totals.requests,
                    " ",
                    t("req")
                  ] })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "bm-quota-track", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("i", { style: { width: `${Math.round(quotaProgress * 100)}%` } }) }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "bm-note", children: [
                  t("quotaUsed"),
                  " ",
                  Math.round(quotaProgress * 100),
                  "%",
                  providerSource !== null ? ` · ${providerSource}` : "",
                  typeof prov?.granted === "number" ? ` · ${t("granted")} ${currency}${fmtMoney(prov.granted ?? 0)} · ${t("toppedUp")} ${currency}${fmtMoney(prov.toppedUp ?? 0)}` : ""
                ] })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(Card, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "bm-row", children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: t("today") }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { children: [
                  currency,
                  fmtMoney(today.cost),
                  " · ",
                  t("reqLabel"),
                  " ",
                  today.requests,
                  " ",
                  t("req")
                ] })
              ] }),
              enabledLimits.map((row) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "bm-row", children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: t(row.labelKey) ?? row.key }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { "data-warn": row.exceeded || void 0, children: [
                  fmtMoney(row.current),
                  " / ",
                  row.key === "requests" ? `${row.value} ${t("req")}` : `${currency}${fmtMoney(row.value)}`
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                  "div",
                  {
                    className: "bm-progress-lg",
                    "data-warn": row.exceeded || void 0,
                    "data-critical": row.action === "block" && row.exceeded || void 0,
                    style: { flex: "none", width: 72 },
                    children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("i", { style: { width: `${Math.round(row.progress * 100)}%` } })
                  }
                )
              ] }, row.key))
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(Card, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "bm-card-label", children: t("tokensTotal") }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "bm-big bm-big-mid", children: fmtTokens(totalTokens) }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "bm-model-chips", children: topModels.map((row) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "bm-model-chip", children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("i", { style: { background: modelColor(row.id) } }),
                row.id,
                " ",
                fmtTokens(row.tokens)
              ] }, row.id)) })
            ] }),
            todayModels.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "bm-models", children: todayModels.map(({ id, stat }) => {
              const tokens = modelTokens(stat);
              const share = overview.totals.cost > 0 ? Math.min(1, stat.cost / overview.totals.cost) : 0;
              const cache = stat.cacheRead ?? 0;
              const cacheRate = tokens > 0 ? Math.min(1, cache / tokens) : 0;
              return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(Card, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "bm-card-head", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "bm-model-name", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("i", { style: { background: modelColor(id) } }),
                    id
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "bm-model-tag", children: t("today") })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "bm-quota-grid", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { children: [
                      "Token ",
                      t("consumption")
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("strong", { children: fmtTokens(tokens) })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: t("consumption") }),
                    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("strong", { children: [
                      currency,
                      fmtMoney(stat.cost)
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "bm-quota-track", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("i", { style: { width: `${Math.round(share * 100)}%` } }) }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "bm-card-meta-row", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { children: [
                    t("quotaShare"),
                    " ",
                    Math.round(share * 100),
                    "%"
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { children: [
                    t("cacheHitRate"),
                    " ",
                    Math.round(cacheRate * 100),
                    "%"
                  ] })
                ] })
              ] }, id);
            }) }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(Card, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "bm-cal-title", children: t("history7") }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(BarChart, { daily: history?.daily ?? {}, days: 7 })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(Card, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "bm-months", children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "bm-iconbtn", onClick: () => shiftMonth(-1), "aria-label": "previous", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("svg", { viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: "M10 3.5L5.5 8l4.5 4.5" }) }) }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { children: [
                  year,
                  " / ",
                  String(month + 1).padStart(2, "0")
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "bm-iconbtn", onClick: () => shiftMonth(1), disabled: isCurrentMonth, "aria-label": "next", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("svg", { viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: "M6 3.5l4.5 4.5L6 12.5" }) }) })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(MonthHeatmap, { daily: history?.daily ?? {}, year, month }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "bm-note", children: t("heatNote") })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(Card, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "bm-row", children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "bm-cal-title", children: [
                  t("sessions"),
                  " (",
                  totalGroups,
                  " ",
                  t("groupsUnit"),
                  " · ",
                  sessions.length,
                  ")"
                ] }),
                totalGroups > 6 && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                  "button",
                  {
                    type: "button",
                    className: "bm-iconbtn",
                    onClick: () => setShowAllSessions((value) => !value),
                    title: showAllSessions ? t("collapse") : t("showAll"),
                    children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("svg", { viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round", children: showAllSessions ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: "M4 10l4-4 4 4" }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: "M4 6l4 4 4-4" }) })
                  }
                )
              ] }),
              visibleGroups.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "bm-empty", children: t("noSessions") }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "bm-list", children: visibleGroups.map((group) => renderTitleGroup(group)) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "bm-note", children: t("settingsHint") })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "bm-pop-resize", onPointerDown: startResize, title: t("resizeHint") })
        ]
      }
    ),
    document.body
  );
}

// src/client/index.tsx
var PANEL_ID = "balance-monitor";
var PANEL_ORDER = 40;
function apply(ctx) {
  injectStyles();
  attachLocale(ctx.locale);
  ctx.effect(() => ctx.locale.register(NS, { zh, en }), "dsh-balance-monitor: dictionaries");
  const rpc = createRpc();
  let previousPanelId = null;
  let lastPanelId = ctx.layout.panelInfo.getSnapshot().activePanelId;
  ctx.effect(
    () => ctx.layout.panelInfo.subscribe(() => {
      const next = ctx.layout.panelInfo.getSnapshot().activePanelId;
      if (next === PANEL_ID && lastPanelId !== PANEL_ID) previousPanelId = lastPanelId;
      lastPanelId = next;
    }),
    "dsh-balance-monitor: panel history"
  );
  const goBack = () => {
    if (previousPanelId === null || previousPanelId === PANEL_ID) {
      ctx.layout.selectPanel(null);
      return;
    }
    try {
      ctx.layout.selectPanel(previousPanelId);
    } catch {
      ctx.layout.selectPanel(null);
    }
  };
  ctx.effect(() => {
    const disposer = ctx.slots.inject(
      "main",
      () => ctx.slots.register(
        {
          name: "main",
          key: PANEL_ID,
          inject: () => ({ rpc, goBack })
        },
        BalanceMonitorPage
      )
    );
    return disposer;
  }, "dsh-balance-monitor: main panel");
  ctx.effect(() => {
    const disposer = ctx.slots.inject(
      "sidebar.panellist",
      () => ctx.slots.register(
        {
          name: "sidebar.panellist",
          id: PANEL_ID,
          order: PANEL_ORDER,
          label: () => t("name")
        },
        BalancePanelIcon
      )
    );
    return disposer;
  }, "dsh-balance-monitor: sidebar panel row");
  ctx.effect(() => {
    const disposer = ctx.slots.inject(
      "sidebar.footer.action",
      () => ctx.slots.register(
        {
          name: "sidebar.footer.action",
          id: "dsh-balance-monitor",
          order: 0,
          label: () => t("name"),
          inject: () => ({ rpc })
        },
        SidebarWidget
      )
    );
    return disposer;
  }, "dsh-balance-monitor: sidebar widget");
  void refreshAll(rpc, true);
}
var inject = ["slots", "locale", "layout"];

		return module.exports;
	}
});
