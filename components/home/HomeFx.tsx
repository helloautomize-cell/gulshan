"use client";
import { useEffect } from "react";
import { lifecycle, esc, reduced } from "@/components/fx";
import { ist, openStatus, pageFx } from "@/components/SiteFx";
import { TREATMENTS, href } from "@/lib/treatments";
import { CONCERNS } from "@/lib/finder";
import { wa } from "@/lib/site-config";

const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector(s) as T;
const $$ = <T extends Element = HTMLElement>(s: string) => [...document.querySelectorAll(s)] as T[];

export default function HomeFx() {
  useEffect(() => {
    const L = lifecycle(), RM = reduced(), s = openStatus();
    const pac = new AbortController(), pio = pageFx(pac.signal);

    /* week chart */
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], td = (ist().getDay() + 6) % 7;
    $("#week").innerHTML = days.map((d, i) => `<div class="${i === td ? "today" : ""}"><i class="${i === 6 ? "sun" : ""}" style="transition-delay:${i * 70}ms"></i>${d}</div>`).join("");
    $("#wkHead").textContent = td === 6 ? "Today: by appointment" : "Today: 10 am to 8 pm";

    /* cover parallax */
    const cov = $("#cover");
    if (cov && !RM && matchMedia("(pointer:fine)").matches) L.on(cov.parentElement!, "pointermove", (ev) => { const e = ev as PointerEvent; L.raf(() => { cov.style.setProperty("--mx", String(e.clientX / innerWidth - 0.5)); cov.style.setProperty("--my", String(e.clientY / innerHeight - 0.5)); }); }, { passive: true });

    /* story */
    const tabs = $$(".tab"), txts = $$("#sttxt>div"), frs = $$("#frames .frame"), bars = tabs.map((t) => t.querySelector("i") as HTMLElement);
    const sg = $(".story-g"), desk = matchMedia("(min-width:901px)");
    let cur = -1;
    const setStep = (i: number) => { if (i === cur) return; cur = i; tabs.forEach((t, k) => { t.classList.toggle("on", k === i); t.setAttribute("aria-selected", String(k === i)); }); txts.forEach((t, k) => t.classList.toggle("on", k === i)); frs.forEach((f, k) => f.classList.toggle("on", k === i)); };
    const stTot = () => sg.offsetHeight - innerHeight * 0.8;
    const storyScroll = () => { if (!desk.matches) return; const r = sg.getBoundingClientRect(); let p = (-r.top + innerHeight * 0.12) / stTot(); p = Math.min(0.999, Math.max(0, p)); const st = Math.floor(p * 3), w = p * 3 - st; setStep(st); bars.forEach((b, k) => { if (b) b.style.width = (k < st ? 100 : k === st ? w * 100 : 0) + "%"; }); };
    tabs.forEach((t, k) => L.on(t, "click", () => { const top = sg.getBoundingClientRect().top + scrollY; scrollTo({ top: top - innerHeight * 0.12 + stTot() * (k / 3 + 0.02), behavior: RM ? "auto" : "smooth" }); }));
    if (desk.matches) { sg.style.minHeight = "300vh"; setStep(0); }
    else {
      const mio = L.io((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("on"); mio.unobserve(e.target); } }), { threshold: 0.35 });
      txts.forEach((t, k) => { const box = document.createElement("div"); box.className = "frames"; box.dataset.fxClone = ""; const f = frs[k].cloneNode(true) as HTMLElement; f.classList.remove("on"); box.appendChild(f); t.appendChild(box); mio.observe(f); });
    }
    L.on(window, "scroll", () => L.raf(storyScroll), { passive: true }); storyScroll();

    /* explainer */
    const fig = $("#exfig");
    const map: Record<string, string[]> = { enamel: ["enamel"], pulp: ["pulp"], gum: ["gum"], bone: ["bone"], bite: ["bite", "enamel"], kid: ["kid"] };
    const setCh = (c: string) => { fig.dataset.c = c; $$("#extabs button").forEach((b) => { b.classList.toggle("on", b.dataset.c === c); b.setAttribute("aria-selected", String(b.dataset.c === c)); }); $$("#extxt>div").forEach((d) => d.classList.toggle("on", d.dataset.c === c)); fig.querySelectorAll<HTMLElement>(".layer").forEach((l) => l.classList.toggle("hi", map[c].includes(l.dataset.l!))); fig.querySelectorAll<HTMLElement>(".pill").forEach((p) => p.classList.toggle("on", p.dataset.p === c)); };
    let auto = !RM, ci = 0, vis = false; const order = ["enamel", "pulp", "gum", "bone", "bite", "kid"];
    $$("#extabs button").forEach((b) => L.on(b, "click", () => { setCh(b.dataset.c!); ci = order.indexOf(b.dataset.c!); auto = false; }));
    setCh("enamel");
    L.io((es) => es.forEach((e) => { vis = e.isIntersecting; })).observe(fig);
    L.every(() => { if (auto && vis) { ci = (ci + 1) % order.length; setCh(order[ci]); } }, 5200);

    /* treatments accordion + scene card */
    const acc = $("#acc"), dets = [...acc.querySelectorAll("details")];
    const setSv = (i: number) => { const v = TREATMENTS[i]; $$("#scene .ov").forEach((o) => o.classList.remove("on")); requestAnimationFrame(() => $(`#scene .ov[data-v="${i}"]`)?.classList.add("on")); $("#sbase").classList.toggle("dim", i === 6 || i === 9); $("#svcat").textContent = v.group; const w = v.name.split(" "), last = w.pop()!; $("#svname").innerHTML = esc(w.join(" ")) + " <em>" + esc(last) + "</em>"; $("#svline").textContent = v.line; ["svb", "svd", "sva"].forEach((id, k) => ($("#" + id).textContent = v.path[k])); };
    setSv(0);
    dets.forEach((d) => L.on(d, "toggle", () => { if (d.open) { dets.forEach((o) => { if (o !== d) o.open = false; }); setSv(+d.dataset.i!); } }));
    acc.querySelectorAll("summary").forEach((sm) => L.on(sm, "mouseenter", () => setSv(+(sm.parentElement as HTMLElement).dataset.i!)));

    /* bento */
    $$(".t").forEach((t) => L.on(t, "pointermove", (ev) => { const e = ev as PointerEvent, r = t.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; t.style.setProperty("--mx", x * 100 + "%"); t.style.setProperty("--my", y * 100 + "%"); if (t.classList.contains("t1") && !RM) { t.style.setProperty("--rx", (0.5 - y) * 8 + "deg"); t.style.setProperty("--ry", (x - 0.5) * 8 + "deg"); t.style.setProperty("--px", String(x - 0.5)); t.style.setProperty("--py", String(y - 0.5)); } }));
    const t1 = $(".t1"); L.on(t1, "pointerleave", () => ["--rx", "--ry"].forEach((k) => t1.style.setProperty(k, "0deg")));
    const clock = () => { const n = ist(), h = n.getHours() % 12, m = n.getMinutes(); $("#hh").style.transform = `rotate(${h * 30 + m / 2}deg)`; $("#mh").style.transform = `rotate(${m * 6}deg)`; const hh = n.getHours(), ap = hh >= 12 ? "pm" : "am", h12 = hh % 12 || 12; $("#wkNow").textContent = `It is ${h12}:${String(m).padStart(2, "0")} ${ap} in Pitampura. ${s.t}.`; };
    clock(); L.every(clock, 30000);
    const wk = $("#week"), wtip = $("#wtip"), full = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
    wk.querySelectorAll("div").forEach((d, i) => { const f = () => { wk.querySelectorAll("div").forEach((o) => o.classList.remove("sel")); d.classList.add("sel"); wtip.textContent = full[i] + (i === 6 ? ": by appointment only" : ": 10 am to 8 pm"); }; L.on(d, "click", f); L.on(d, "mouseenter", f); });
    const NAMES = TREATMENTS.map((v) => v.name); let ni = 0; const rotn = $("#rotn");
    const cio = L.io((es) => es.forEach((e) => { if (e.isIntersecting) { cio.disconnect(); const el = $("#cnt"); if (RM) return; const t0 = performance.now(); const f = (t: number) => { const k = Math.min(1, (t - t0) / 1200); el.textContent = String(Math.round(13 * (1 - Math.pow(1 - k, 3)))); if (k < 1) L.raf(f); }; L.raf(f); } }));
    cio.observe($("#cntTile"));
    if (!RM) L.every(() => { ni = (ni + 1) % NAMES.length; rotn.innerHTML = "<span>" + esc(NAMES[ni]) + "</span>"; }, 1800);
    const jd = $$("#journey>div"), jdot = $("#jdot"), jcap = $("#jcap");
    const JC = ["Dr. Smita listens, then examines.", "She explains your options and the cost.", "She does the treatment herself.", "She checks how it has settled."]; let ji = 0, jhold = false;
    const setJ = (i: number) => { ji = i; jd.forEach((d, k) => d.classList.toggle("on", k === i)); jdot.style.left = 12 + i * 25.33 + "%"; jcap.textContent = JC[i]; };
    jd.forEach((d, k) => { L.on(d, "mouseenter", () => { jhold = true; setJ(k); }); L.on(d, "mouseleave", () => { jhold = false; }); L.on(d, "click", () => setJ(k)); });
    if (!RM) L.every(() => { if (!jhold) setJ((ji + 1) % 4); }, 1800);
    const OD = ["Fluoride care at the clinic and at home, then a recheck in three months.", "A filling to rebuild the worn part of the tooth. Done in one or two visits.", "If the tooth cannot be kept: an implant or a bridge, planned in stages."];
    $$("#opts button").forEach((b) => L.on(b, "click", () => { $$("#opts button").forEach((o) => o.classList.toggle("on", o === b)); const d = $("#odet"); d.textContent = OD[+b.dataset.o!]; d.animate?.([{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], { duration: 350 }); }));
    const t7 = $(".t7"); L.io((es, o) => es.forEach((e) => { if (e.isIntersecting) { t7.classList.add("in"); o.disconnect(); } }), { threshold: 0.4 }).observe(t7);

    /* steps */
    const spf = $<SVGPathElement>("#spfill"), sdot = $("#sdot"), vfill = $("#vfill"), stepsEl = $(".steps"), stps = $$(".stp");
    const SL = spf.getTotalLength(); spf.style.strokeDasharray = String(SL); spf.style.strokeDashoffset = String(SL); const CX = [38, 238, 438, 638, 838, 1038];
    const stepsScroll = () => { const r = stepsEl.getBoundingClientRect(); let p = (innerHeight * 0.8 - r.top) / (r.height * 0.9 + innerHeight * 0.15); p = Math.min(1, Math.max(0, p));
      if (innerWidth > 900) { spf.style.strokeDashoffset = String(SL * (1 - p)); const pt = spf.getPointAtLength(SL * p); sdot.style.left = (pt.x / 1200) * 100 + "%"; sdot.style.top = pt.y + "px"; stps.forEach((st, k) => st.classList.toggle("lit", pt.x >= CX[k] - 6)); }
      else { vfill.style.height = p * 100 + "%"; const y = r.top + p * r.height; stps.forEach((st) => st.classList.toggle("lit", st.getBoundingClientRect().top + 30 <= Math.max(y, innerHeight * 0.75))); } };
    L.on(window, "scroll", () => L.raf(stepsScroll), { passive: true }); L.on(window, "resize", stepsScroll); stepsScroll();

    /* finder */
    const cl = $("#clist"), rc = $("#rcard");
    const showC = (i: number) => { const c = CONCERNS[i], v = TREATMENTS[c[1]]; cl.querySelectorAll<HTMLElement>("button").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.c! === i)));
      rc.innerHTML = `<div class="rart"><svg viewBox="0 0 48 48"><use href="#${v.icon}"/></svg></div><p class="q">“${esc(c[0])}”</p><div><span class="lab">Care usually starts with</span><h3 style="margin-top:8px">${esc(v.name)}${c[2] !== null ? "<small>or " + esc(TREATMENTS[c[2]].name.toLowerCase()) + "</small>" : ""}</h3></div><p>${esc(c[3])}</p>${c[4] ? '<div class="urg">Swelling with fever, or trouble swallowing or breathing? Call the clinic now, or 108 or 112 in an emergency.</div>' : ""}<div class="acts"><a class="btn wa" target="_blank" rel="noopener" href="${wa("Hello Ritual Dentistry, " + c[0].toLowerCase() + ". I would like to book a visit.")}"><svg class="i"><use href="#i-wa"/></svg>Ask on WhatsApp</a><a class="btn s" style="color:var(--panel-ink);box-shadow:inset 0 0 0 1.5px var(--panel-ink)" href="${href(v.slug)}">See treatment</a></div>`; };
    L.on(cl, "click", (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>("button"); if (b) showC(+b.dataset.c!); });
    cl.querySelectorAll<HTMLElement>("button").forEach((b) => L.on(b, "mouseenter", () => { if (matchMedia("(hover:hover)").matches) showC(+b.dataset.c!); }));
    showC(0);
    return () => { L.stop(); pac.abort(); pio.disconnect(); };
  }, []);
  return null;
}
