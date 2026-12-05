import { site, wa } from "@/lib/site-config";
import Cf from "@/components/Cf";

export const HOME_FAQS = [
  { q: "What happens at my first visit?", a: "A relaxed consultation of 30 to 45 minutes. Dr. Smita examines your teeth and gums, takes an X-ray only if it is needed, and explains what she sees. No treatment starts without your go-ahead." },
  { q: "Will I know the cost before treatment?", a: "Yes. You get a written plan with the options and the cost of each before anything begins. You can pay by UPI, card or cash." },
  { q: "I get anxious at the dentist. Can you help?", a: "Many patients feel this way. We explain each step before doing it, numb properly, and stop whenever you raise a hand. You are welcome to bring a companion or headphones." },
  { q: "Do you see children?", a: "Yes, from the first tooth. Children meet the chair and the tools before anything is done. A parent or guardian stays with them throughout." },
  { q: "Do I need an X-ray at every visit?", a: "No. X-rays are taken only when they will change the plan, using a digital machine with a low dose." },
  { q: "What if I have a dental emergency?", a: "Message or call the clinic in opening hours and we will try to see you the same day. If a tooth is knocked out, keep it in milk and come in quickly." },
];

export default function Faq() {
  return (
<section className="band alt g" id="faq">
<div className="w faq">
<aside className="nap rv">
<span className="lab">Before you book</span>
<div><svg className="i"><use href="#i-pin"/></svg><span>A-11, 2nd Floor, Maharana Pratap Enclave, Pitampura, near Ram Mandir, Delhi 110034</span></div>
<div><svg className="i"><use href="#i-clk"/></svg><span>Monday to Saturday, 10 am to 8 pm<br/>Sunday by appointment</span></div>
<div><svg className="i"><use href="#i-ph"/></svg><a href={site.phone.tel}>+91 11 4709 5030</a></div>
<div><svg className="i"><use href="#i-wa"/></svg><a href={wa()} target="_blank" rel="noopener">WhatsApp +91 89895 05030</a></div>
<div className="em"><svg className="i"><use href="#i-al"/></svg><span>Severe facial swelling, a jaw injury or trouble breathing: call 108 or 112 now.</span></div>
</aside>
<div>
<h2 className="rv" style={{marginBottom:'24px'}}>Questions patients <em>ask</em>.</h2>
{HOME_FAQS.map((f, k) => <details key={f.q} open={k === 0}><summary>{f.q}<span className="pm"></span></summary><p>{f.a}</p></details>)}
<p className="rev">Medically reviewed by Dr. Smita Saraf · Last reviewed <Cf>CONFIRM date</Cf></p>
</div>
</div>
</section>
  );
}
