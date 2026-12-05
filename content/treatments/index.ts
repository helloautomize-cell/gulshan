import type { Treatment } from "../types";
import rootCanal from "./root-canal"; import crowns from "./dental-crowns"; import general from "./general-dentistry"; import cleaning from "./teeth-cleaning"; import gum from "./gum-disease";
import implants from "./dental-implants"; import surgery from "./oral-surgery"; import braces from "./braces"; import kids from "./kids-dentistry";
import whitening from "./teeth-whitening"; import cosmetic from "./cosmetic-dentistry"; import makeover from "./smile-makeover"; import fullMouth from "./full-mouth-rehabilitation";
export const PAGES: Treatment[] = [rootCanal, crowns, general, cleaning, gum, implants, surgery, braces, kids, whitening, cosmetic, makeover, fullMouth];
export const page = (slug: string) => PAGES.find((p) => p.slug === slug);
