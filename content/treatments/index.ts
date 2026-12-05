import type { Treatment } from "../types";
import rootCanal from "./root-canal";
import crowns from "./dental-crowns";
import general from "./general-dentistry";
import cleaning from "./teeth-cleaning";
import gum from "./gum-disease";

/** Treatment pages that are written. Pages not listed here are not built yet. */
export const PAGES: Treatment[] = [rootCanal, crowns, general, cleaning, gum];
export const page = (slug: string) => PAGES.find((p) => p.slug === slug);
