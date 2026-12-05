"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { TREATMENTS } from "@/lib/treatments";
import { site, wa } from "@/lib/site-config";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const TIMES = [["Morning", "10 am to 1 pm"], ["Afternoon", "1 pm to 5 pm"], ["Evening", "5 pm to 8 pm"]];
const REASONS = ["Check-up and cleaning", "Tooth pain or swelling", "A broken or chipped tooth", ...TREATMENTS.map((t) => t.name), "Not sure yet"];

/** WhatsApp hand-off: nothing is stored or sent by the site. The message opens in WhatsApp for the patient to send. */
export default function BookForm() {
  const [f, setF] = useState({ name: "", who: "Myself", reason: "", days: [] as string[], time: "", status: "New patient", note: "", ok: false });
  const set = (k: keyof typeof f, v: unknown) => setF((s) => ({ ...s, [k]: v }));
  const msg = useMemo(() => {
    const L = [`Hello Ritual Dentistry, I would like to request an appointment.`];
    if (f.name) L.push(`Name: ${f.name}`);
    L.push(`For: ${f.who}${f.status ? ` (${f.status.toLowerCase()})` : ""}`);
    if (f.reason) L.push(`Reason: ${f.reason}`);
    if (f.days.length) L.push(`Preferred days: ${f.days.join(", ")}`);
    if (f.time) L.push(`Preferred time: ${f.time}`);
    if (f.note.trim()) L.push(`Note: ${f.note.trim()}`);
    return L.join("\n");
  }, [f]);
  const urgent = f.reason === "Tooth pain or swelling";
  const ready = f.name.trim().length > 1 && f.reason && f.ok;
  return (
    <div className="bk">
      <form className="bk-f" onSubmit={(e) => { e.preventDefault(); if (ready) window.open(wa(msg), "_blank", "noopener"); }}>
        <fieldset><legend><em>01</em>Who is the visit for?</legend>
          <label className="fl"><span>Your name</span><input value={f.name} onChange={(e) => set("name", e.target.value.slice(0, 60))} autoComplete="name" required placeholder="First and last name" /></label>
          <div className="chips" role="radiogroup" aria-label="Who is the visit for">{["Myself", "My child", "A family member"].map((x) => <button type="button" key={x} role="radio" aria-checked={f.who === x} className={f.who === x ? "on" : ""} onClick={() => set("who", x)}>{x}</button>)}</div>
          <div className="chips" role="radiogroup" aria-label="New or returning">{["New patient", "Returning patient"].map((x) => <button type="button" key={x} role="radio" aria-checked={f.status === x} className={f.status === x ? "on" : ""} onClick={() => set("status", x)}>{x}</button>)}</div>
        </fieldset>
        <fieldset><legend><em>02</em>What is it about?</legend>
          <label className="fl"><span>Reason for visit</span><select value={f.reason} onChange={(e) => set("reason", e.target.value)} required><option value="">Choose one</option>{REASONS.map((r) => <option key={r}>{r}</option>)}</select></label>
          {urgent && <p className="bk-urg" role="alert"><svg className="i"><use href="#i-al" /></svg><span>For severe pain, please call <a href={site.phone.tel}>{site.phone.display}</a> so we can try to see you sooner. Facial swelling with fever, or trouble swallowing or breathing: call 108 or 112 now.</span></p>}
          <label className="fl"><span>Anything we should know? <small>Optional. Please do not share detailed medical records here.</small></span><textarea rows={3} value={f.note} maxLength={300} onChange={(e) => set("note", e.target.value)} placeholder="For example: upper left tooth hurts with cold for a week" /><small className="ct">{f.note.length}/300</small></label>
        </fieldset>
        <fieldset><legend><em>03</em>When suits you?</legend>
          <div className="chips days">{DAYS.map((d) => <button type="button" key={d} aria-pressed={f.days.includes(d)} className={f.days.includes(d) ? "on" : ""} onClick={() => set("days", f.days.includes(d) ? f.days.filter((x) => x !== d) : [...f.days, d])}>{d}</button>)}</div>
          <div className="times">{TIMES.map(([t, s]) => <button type="button" key={t} aria-pressed={f.time === t} className={f.time === t ? "on" : ""} onClick={() => set("time", f.time === t ? "" : t)}><b>{t}</b><small>{s}</small></button>)}</div>
          <p className="sm" style={{ margin: 0 }}>Sundays are by appointment only. The clinic confirms the exact time.</p>
        </fieldset>
        <label className="bk-ok"><input type="checkbox" checked={f.ok} onChange={(e) => set("ok", e.target.checked)} /><span>I understand this opens WhatsApp with my message, and that the clinic will reply to confirm. See the <Link href="/privacy/">privacy policy</Link>.</span></label>
        <button className="btn wa bk-go" disabled={!ready}><svg className="i"><use href="#i-wa" /></svg>Open WhatsApp to send</button>
        {!ready && <p className="sm bk-hint">Add your name, a reason and tick the box to continue.</p>}
      </form>
      <aside className="bk-ph" aria-label="Message preview">
        <div className="bk-scr">
          <div className="bk-top"><span className="bk-av">R</span><div><b>Ritual Dentistry</b><small>Usually replies in clinic hours</small></div></div>
          <div className="bk-chat"><div className="bk-bub" aria-live="polite">{msg.split("\n").map((l, i) => <span key={i}>{l}</span>)}<small>now ✓✓</small></div></div>
          <div className="bk-bar"><span>Message</span><i><svg className="i"><use href="#i-ar" /></svg></i></div>
        </div>
        <p className="sm">This is exactly what will appear in WhatsApp. Nothing is sent until you press send there.</p>
      </aside>
    </div>
  );
}
