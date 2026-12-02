/**
 * "Lite" devices: older or low-memory phones, or a visitor who asked to save data. The inline script in the root layout
 * decides once, before first paint, and sets `data-lite="1"` on <html>; CSS drops the costly effects (backdrop blur, big
 * filters) and the motion skips the pinned, scrubbed hero and smooth scrolling. Everything still works, it just costs less.
 *
 * Signals (any one): Chrome's `deviceMemory` of 4 or less (that bucket covers phones up to about 7 GB), 4 or fewer logical cores, `saveData`, or a slow
 * connection (2g / slow-2g). Desktop browsers report neither low memory nor few cores.
 */
export const LITE_SCRIPT = `(function(){try{var n=navigator,c=n.connection||{},m=n.deviceMemory,k=n.hardwareConcurrency;if((m&&m<=4)||(k&&k<=4)||c.saveData||/2g/.test(c.effectiveType||"")){document.documentElement.dataset.lite="1"}}catch(e){}})();`;

export const isLite = () => typeof document !== "undefined" && document.documentElement.dataset.lite === "1";
