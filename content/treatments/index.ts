import type { Treatment } from "../types";
import rootCanal from "./root-canal";

/** Treatment pages that are written. Pages not listed here are not built yet. */
export const PAGES: Treatment[] = [rootCanal];
export const page = (slug: string) => PAGES.find((p) => p.slug === slug);
