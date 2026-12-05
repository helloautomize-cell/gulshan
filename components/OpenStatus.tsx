"use client";
import { useEffect, useState } from "react";
import { openStatus } from "./SiteFx";
import { site } from "@/lib/site-config";

/** Live open/closed chip in clinic time. Server renders the weekly hours; the browser swaps in the live status. */
export default function OpenStatus({ id, plain }: { id?: string; plain?: boolean }) {
  const [s, setS] = useState<{ open: boolean; t: string } | null>(null);
  useEffect(() => { const first = window.setTimeout(() => setS(openStatus()), 0); const i = setInterval(() => setS(openStatus()), 60000); return () => { window.clearTimeout(first); clearInterval(i); }; }, []);
  const t = s?.t ?? site.hours.text;
  if (plain) return <>{t}</>;
  return <span className={"status" + (s?.open ? " open" : "")} id={id}><i></i><span>{t}</span></span>;
}
