"use client";
import { useEffect } from "react";
import { pageFx } from "./SiteFx";

/** Reveal-on-scroll and text size for pages without their own effects component. */
export default function PageFx() {
  useEffect(() => { const ac = new AbortController(); const io = pageFx(ac.signal); return () => { ac.abort(); io.disconnect(); }; }, []);
  return null;
}
