export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://ritualdentistry.com").replace(/\/$/, "");

export function abs(path = "/"): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function canonicalPath(path = "/"): string {
  if (path === "") return "/";
  const withSlash = path.startsWith("/") ? path : `/${path}`;
  return withSlash === "/" ? "/" : withSlash.endsWith("/") ? withSlash : `${withSlash}/`;
}
