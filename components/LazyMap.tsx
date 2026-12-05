"use client";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site-config";

/** Loads the Google map iframe only when it scrolls near the viewport. The drawn map stays as the placeholder. */
export default function LazyMap() {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { setOn(true); io.disconnect(); } }, { rootMargin: "300px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className="lazymap">
      {on && <iframe src={site.maps.embed} title="Ritual Dentistry on Google Maps" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />}
    </div>
  );
}
