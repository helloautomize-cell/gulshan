import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site-config";
import { ANSWERS, wordCount } from "@/content/answers";
import PageFx from "@/components/PageFx";
import { Crumbs, Head, Cta } from "@/components/page/Kit";
import JsonLd from "@/components/JsonLd";
import { breadcrumbNode, collectionNode, graph } from "@/lib/seo/schema";
import { abs } from "@/lib/seo/url";
import { pageMeta } from "@/lib/seo/meta";
import "@/components/answers/answers.css";

export const metadata: Metadata = pageMeta({
  title: "Dental Answer Pages",
  description: "Short, clear answers to the dental questions patients ask before booking, written and reviewed by Dr. Smita Saraf at Ritual Dentistry, Pitampura, Delhi.",
  path: "/answers/",
});

const TONES = ["#FCE3D8", "#E9F0EA", "#EAF0F4", "#FFF1D6", "#F3E6F0"];
const ASK = "Hello Ritual Dentistry, I have a dental question I would like answered.";
const fmt = (d: string) => new Date(d + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
const HOW: [string, string][] = [
  ["Quick answer first", "Every page opens with a direct answer you can read in half a minute, before any detail."],
  ["Key points", "A short list of the facts that matter most, for readers who only want the summary."],
  ["What to expect", "How the problem is checked, what the options are and what treatment involves, in plain words."],
  ["When to book", "The signs that mean you should see a dentist soon, and the ones that mean same-day care."],
];

export default function Page() {
  return (
    <main id="top">
      <JsonLd graph={graph(
        collectionNode({
          url: abs("/answers/"),
          name: "Dental answer pages",
          description: "Short, clear answers to common dental questions, written and reviewed by Dr. Smita Saraf.",
          items: ANSWERS.map((a) => ({ name: a.h1, url: abs(`/answers/${a.slug}/`) })),
        }),
        breadcrumbNode(abs("/answers/"), [{ name: "Home", url: abs("/") }, { name: "Answer Pages" }]),
      )} />
      <Crumbs items={[["Answer Pages"]]} />

      <header className="an-hero g">
        <div className="w an-hg">
          <div>
            <span className="lab">Answer pages · Reviewed by a dentist</span>
            <h1>Straight answers to the dental questions <em>patients</em> ask.</h1>
            <p className="lead">Each page answers one question in plain language. You get the quick answer first, then the key points, what to expect and when to see a dentist. Every page is written and reviewed by {site.doctor.name}.</p>
            <div className="an-by">
              <span className="an-av" aria-hidden="true"><svg viewBox="0 0 48 48"><use href="#t-gen" /></svg></span>
              <div>
                <b>Reviewed by <Link href={site.doctor.slug}>{site.doctor.name}</Link></b>
                <span>{site.doctor.degrees} · {site.doctor.council}, Reg. No. {site.doctor.reg}</span>
              </div>
            </div>
          </div>
          <div className="an-disc" aria-hidden="true"><svg viewBox="0 0 48 48"><use href="#s-msg" /></svg></div>
        </div>
      </header>

      <section className="band g" id="answers">
        <div className="w">
          <Head lab="All answer pages" h={["Pick the question that ", "sounds like yours", "."]} lead="Five of the questions patients ask most often, each with its own page. More are added as they are reviewed." />
          <ul className="an-hub">
            {ANSWERS.map((a, k) => (
              <li key={a.slug} className="an-card">
                <Link href={`/answers/${a.slug}/`}>
                  <span className="ti" style={{ "--tone": TONES[k % TONES.length] }}><svg viewBox="0 0 48 48" aria-hidden="true"><use href={"#" + a.icon} /></svg></span>
                  <span className="lab">{a.topic}</span>
                  <h3>{a.h1}</h3>
                  <p>{a.description}</p>
                  <span className="an-meta"><time dateTime={a.published}>{fmt(a.published)}</time> · {Math.max(3, Math.round(wordCount(a) / 220))} min read</span>
                  <span className="hc-go">Read the answer<svg className="i"><use href="#i-ar" /></svg></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band alt g" id="how">
        <div className="w">
          <Head lab="How every page is built" h={["The same four ", "parts", " each time."]} />
          <ol className="an-how">
            {HOW.map(([t, p], k) => (
              <li key={t}><b>{String(k + 1).padStart(2, "0")}</b><h3>{t}</h3><p>{p}</p></li>
            ))}
          </ol>
          <p className="sm an-disc-note">These pages explain dental care in general and do not replace an examination. <Link href="/medical-disclaimer/">Medical disclaimer</Link> · <Link href="/editorial-policy/">How we write</Link></p>
        </div>
      </section>

      <Cta lab="Rather ask than read?" h={["Ask Dr. Smita's ", "team", "."]} p="Message us with your question. For anything that needs an examination, the clinic will suggest booking a visit." book={ASK} />
      <PageFx />
    </main>
  );
}
