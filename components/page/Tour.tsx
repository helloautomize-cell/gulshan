"use client";
import { useEffect, useRef, useState } from "react";

/** Silent clinic walk-through. Loads only when near the viewport, plays muted, and respects reduced motion. */
export default function Tour({ cap }: { cap: string }) {
  const box = useRef<HTMLElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = box.current, v = vid.current;
    if (!el || !v) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setOn(true); if (!calm) v.play().catch(() => {}); }
      else v.pause();
    }, { rootMargin: "200px 0px", threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const toggle = () => { const v = vid.current; if (!v) return; setOn(true); if (v.paused) v.play().catch(() => {}); else v.pause(); };

  return (
    <figure className="tour rv" ref={box}><div className="tour-v">
      <video ref={vid} muted loop playsInline preload="none" poster={on ? "/video/clinic-tour.webp" : undefined} aria-label={cap} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}>
        {on && <source src="/video/clinic-tour.webm" type="video/webm" />}
        {on && <source src="/video/clinic-tour.mp4" type="video/mp4" />}
      </video>
      <button type="button" className="tour-b" onClick={toggle} aria-label={playing ? "Pause the clinic video" : "Play the clinic video"}>
        <svg viewBox="0 0 24 24" aria-hidden="true">{playing ? <path d="M7 5h3v14H7zM14 5h3v14h-3z" /> : <path d="M8 5l11 7-11 7z" />}</svg>
      </button>
      </div>
      <figcaption className="tour-c">{cap}</figcaption>
    </figure>
  );
}
