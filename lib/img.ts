/** Photos in /public/img have a 720 px copy named *-720.webp (except the small ones listed here); this builds the srcset. */
const SMALL = new Set(["/img/dr-smita.webp", "/img/lounge-seats.webp", "/img/dr-desk.webp"]);
export const ss = (src?: string) => (src && src.startsWith("/img/") && src.endsWith(".webp") && !src.includes("-cut") && !SMALL.has(src) ? `${src.replace(/\.webp$/, "-720.webp")} 720w, ${src} 1600w` : undefined);
export const HERO_SIZES = "(max-width:600px) 260px, (max-width:900px) 420px, 600px";
export const GAL_SIZES = "(max-width:600px) 100vw, 50vw";
