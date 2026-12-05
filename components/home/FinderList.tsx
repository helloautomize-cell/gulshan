import { CONCERNS } from "@/lib/finder";
import { TREATMENTS } from "@/lib/treatments";

export function CList() {
  return (
    <>
      {CONCERNS.map((c, i) => (
        <li key={c[0]}>
          <button type="button" data-c={i} aria-pressed={i === 0}>
            <span className="n">{String(i + 1).padStart(2, "0")}</span>
            <span className="ci2"><svg viewBox="0 0 48 48"><use href={"#" + TREATMENTS[c[1]].icon} /></svg></span>
            <span>{c[0]}</span>
            <svg className="i arr"><use href="#i-ar" /></svg>
          </button>
        </li>
      ))}
    </>
  );
}
