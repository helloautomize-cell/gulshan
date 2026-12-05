/* eslint-disable @next/next/no-img-element */
import { site, wa } from "@/lib/site-config";
import Cf from "@/components/Cf";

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
<details open><summary>What happens at my first visit?<span className="pm"></span></summary><p>A relaxed consultation of 30 to 45 minutes. Dr. Smita examines your teeth and gums, takes an X-ray only if it is needed, and explains what she sees. No treatment starts without your go-ahead.</p></details>
<details><summary>Will I know the cost before treatment?<span className="pm"></span></summary><p>Yes. You get a written plan with the options and the cost of each before anything begins. You can pay by UPI, card or cash.</p></details>
<details><summary>I get anxious at the dentist. Can you help?<span className="pm"></span></summary><p>Many patients feel this way. We explain each step before doing it, numb properly, and stop whenever you raise a hand. You are welcome to bring a companion or headphones.</p></details>
<details><summary>Do you see children?<span className="pm"></span></summary><p>Yes, from the first tooth. Children meet the chair and the tools before anything is done. A parent or guardian stays with them throughout.</p></details>
<details><summary>Do I need an X-ray at every visit?<span className="pm"></span></summary><p>No. X-rays are taken only when they will change the plan, using a digital machine with a low dose.</p></details>
<details><summary>What if I have a dental emergency?<span className="pm"></span></summary><p>Message or call the clinic in opening hours and we will try to see you the same day. If a tooth is knocked out, keep it in milk and come in quickly.</p></details>
<p className="rev">Medically reviewed by Dr. Smita Saraf · Last reviewed <Cf>CONFIRM date</Cf></p>
</div>
</div>
</section>
  );
}
