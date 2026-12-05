/** Small lifecycle helpers so vanilla effects clean up on client navigation. */
export function lifecycle() {
  const ac = new AbortController();
  const ivs: number[] = [];
  const obs: IntersectionObserver[] = [];
  let alive = true;
  return {
    on: (t: EventTarget, type: string, fn: EventListenerOrEventListenerObject, o?: AddEventListenerOptions) =>
      t.addEventListener(type, fn, { ...(o || {}), signal: ac.signal }),
    every: (fn: () => void, ms: number) => { ivs.push(window.setInterval(fn, ms)); },
    raf: (fn: FrameRequestCallback) => { if (alive) requestAnimationFrame(fn); },
    io: (cb: IntersectionObserverCallback, opt?: IntersectionObserverInit) => { const o = new IntersectionObserver(cb, opt); obs.push(o); return o; },
    get alive() { return alive; },
    stop: () => { alive = false; ac.abort(); ivs.forEach(clearInterval); obs.forEach((o) => o.disconnect()); document.querySelectorAll("[data-fx-clone]").forEach((n) => n.remove()); },
  };
}
export const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
export const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
