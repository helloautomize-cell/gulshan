import Link from "next/link";
import type { ReactNode } from "react";
import { resolveHref } from "@/content/answers";

const LINK = /\[([^\]]+)\]\(([^)]+)\)/g;

/** Renders copy that contains [text](href) links. Links to pages that are not published yet show as plain text. */
export default function Rich({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let last = 0;
  let k = 0;
  for (const m of text.matchAll(LINK)) {
    const at = m.index ?? 0;
    if (at > last) out.push(text.slice(last, at));
    const to = resolveHref(m[2]);
    out.push(to ? <Link key={k++} href={to}>{m[1]}</Link> : m[1]);
    last = at + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}
