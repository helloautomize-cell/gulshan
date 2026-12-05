/* eslint-disable @next/next/no-img-element */
import Cf from "@/components/Cf";

export default function Doctor() {
  return (
<section className="g" id="doctor" style={{paddingBottom:'clamp(56px,8vw,120px)'}}>
<div className="w panelwrap dark">
<div className="doc">
<div className="doc-p rv">
<div className="arch"><img src="/img/dr-desk.webp" alt="Dr. Smita Saraf at her consultation desk" loading="lazy" style={{objectPosition:'50% 50%'}}/></div>
<div className="badge" aria-hidden="true"><svg viewBox="0 0 100 100"><g className="rot"><path id="bp" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" fill="none"/><text><textPath href="#bp">DR. SMITA SARAF · RITUAL DENTISTRY ·</textPath></text></g><use href="#t-smile" x="32" y="32" width="36" height="36" fill="none" stroke="#2B211D" strokeWidth="2.2"/></svg></div>
<p className="doc-cap"><b>Dr. Smita Saraf</b>Founder, Ritual Dentistry · <Cf>CONFIRM degrees</Cf></p>
</div>
<div>
<span className="lab">Meet your dentist</span>
<h2>Dr. Smita <em>Saraf</em>.</h2>
<p>Dr. Smita founded Ritual Dentistry so that people in Pitampura could have their teeth looked after without being hurried. Her focus is full mouth rehabilitation: rebuilding worn, broken or missing teeth as one planned sequence, alongside everyday care for families.</p>
<div className="cred">
<div><span className="lab">Qualifications</span><b><Cf>CONFIRM BDS, MDS, college, year</Cf></b></div>
<div><span className="lab">Registration</span><b>Delhi State Dental Council <Cf>CONFIRM number</Cf></b></div>
<div><span className="lab">Experience</span><b>More than 15 years <Cf>CONFIRM</Cf></b></div>
<div><span className="lab">Languages</span><b>Hindi, English <Cf>CONFIRM</Cf></b></div>
<div><span className="lab">Special focus</span><b>Full mouth rehabilitation, implants, smile design</b></div>
<div><span className="lab">The team</span><b>Visiting specialists <Cf>CONFIRM names or remove</Cf></b></div>
</div>
<div className="princ">
<div><span>i.</span><b>Listen before deciding</b><p>The first ten minutes are yours.</p></div>
<div><span>ii.</span><b>Say it plainly</b><p>No jargon. Drawings and photos of your own teeth.</p></div>
<div><span>iii.</span><b>Go at your pace</b><p>A good plan is one you fully understand.</p></div>
</div>
<div className="letter rv">"Every patient deserves a healthy, confident smile, and the time to understand how to get there."<span className="sig">Dr. Smita Saraf</span><svg viewBox="0 0 150 44" aria-hidden="true"><path d="M6 30c10-22 18-24 16-6s8-16 14-10-2 18 6 12 10-14 16-10-4 14 4 12 12-12 20-10 6 8 14 6 14-6 22-8 14 0 24-2"/></svg></div>
</div>
</div>
</div>
</section>
  );
}
