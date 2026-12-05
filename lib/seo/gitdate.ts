import { execSync } from "node:child_process";

const cache = new Map<string, string | undefined>();
const iso = (s: string | undefined) => s && /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : undefined;

export function gitDate(relPath: string, fallback?: string): string | undefined {
  const key = `last:${relPath}`;
  if (!cache.has(key)) {
    let out: string | undefined;
    try {
      out = execSync(`git log -1 --format=%cs -- "${relPath}"`, { cwd: process.cwd(), stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
    } catch {
      out = undefined;
    }
    cache.set(key, iso(out) ?? fallback);
  }
  return cache.get(key);
}

export function gitDateFirst(relPath: string, fallback?: string): string | undefined {
  const key = `first:${relPath}`;
  if (!cache.has(key)) {
    let out: string | undefined;
    try {
      out = execSync(`git log --follow --format=%cs -- "${relPath}"`, { cwd: process.cwd(), stdio: ["ignore", "pipe", "ignore"] })
        .toString().trim().split("\n").filter(Boolean).pop();
    } catch {
      out = undefined;
    }
    cache.set(key, iso(out) ?? fallback);
  }
  return cache.get(key);
}
