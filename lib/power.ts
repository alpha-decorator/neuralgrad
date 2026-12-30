/** Everything here keeps the site light, so that a weak phone stays cool and fast. */

/** Runs in the page before the first paint: marks a weak device, a browser that saves data, or one that was too slow before (`slow`). */
export const earlyLite = `try{var n=navigator,m=n.deviceMemory,c=n.hardwareConcurrency||8;if((n.connection&&n.connection.saveData)||(m?m<=2||c<=4||(m<=4&&c<=8):c<=2)||sessionStorage.getItem("lite"))document.documentElement.dataset.lite=""}catch{}`;
/** Phones and tablets, also in “desktop site” mode. An iPad says that it is a Mac, but a Mac has no touch screen. They don’t get the tutor (`[data-phone]` in globals.css), because its model takes too much memory there and froze a phone. */
export const earlyPhone = `try{var v=navigator,u=v.userAgent,d=v.userAgentData;if((d&&d.mobile)||/Android|iPhone|iPad|iPod|Mobile/.test(u)||(/Mac/.test(u)&&v.maxTouchPoints>1)||(!/Windows|CrOS/.test(u)&&v.maxTouchPoints>0&&matchMedia("(pointer: coarse) and (hover: none)").matches))document.documentElement.dataset.phone=""}catch{}`;
export const phone = () => "phone" in document.documentElement.dataset;
/** The light version: fewer dots, coarser canvases, no blur (`[data-lite]` in globals.css). */
export const lite = () => "lite" in document.documentElement.dataset;
/** A picture took too long to draw, whatever the device says about itself. */
export const slow = () => { document.documentElement.dataset.lite = ""; try { sessionStorage.setItem("lite", "1"); } catch {} };
/** Canvas pixels for each CSS pixel. */
export const sharp = () => Math.min(lite() ? 1.25 : 2, devicePixelRatio);

/** A clock for decoration. It runs for `stay` milliseconds after the last `wake`, then slows down to a stop, so nothing freezes with a jerk and nothing moves forever. */
export function clock(stay: number) {
  let t = 0, last = 0, until = 0, speed = 0;
  return {
    wake: () => { until = performance.now() + stay; },
    /** The time of the decoration. */
    tick: (now: number) => { const dt = Math.max(0, Math.min(60, now - last)), to = now < until ? 1 : 0; last = now; speed += (to - speed) * Math.min(1, dt / 400); if (!to && speed < 0.02) speed = 0; t += dt * speed; return t; },
    resting: () => speed === 0 && performance.now() >= until,
  };
}
