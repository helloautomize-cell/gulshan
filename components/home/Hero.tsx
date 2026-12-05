/* eslint-disable @next/next/no-img-element */
import { site, wa } from "@/lib/site-config";
import Cf from "@/components/Cf";
import OpenStatus from "@/components/OpenStatus";

export default function Hero() {
  return (
<section className="hero g">
<div className="ghost" id="ghost" aria-hidden="true">ritual</div>
<div className="w">
<div className="mast lab"><span>The smile issue</span><span>Pitampura, Delhi · Est. <Cf>CONFIRM year</Cf></span><span>Family and restorative dentistry</span></div>
<div className="hero-g">
<div>
<OpenStatus id="status" />
<h1>Dentistry, done as a <em>ritual</em>, not a <span className="sq">rush.<svg viewBox="0 0 300 30" preserveAspectRatio="none" aria-hidden="true"><path d="M4 20 C 80 6, 200 4, 296 16"/></svg></span></h1>
<p className="lead">Ritual Dentistry is Dr. Smita Saraf's clinic in Pitampura. Every visit starts with time to talk, a careful look at your teeth and gums, and a plan written down before anything begins. For children, parents and grandparents.</p>
<div className="btns">
<a className="btn p" href={wa('Hello Ritual Dentistry, I would like to request an appointment.')} target="_blank" rel="noopener">Book on WhatsApp<span className="ic"><svg className="i"><use href="#i-ar"/></svg></span></a>
<a className="btn s" href={site.phone.tel}><svg className="i"><use href="#i-ph"/></svg>Call +91 11 4709 5030</a>
</div>
<div className="hours">A-11, 2nd Floor, Maharana Pratap Enclave, near Ram Mandir</div>
</div>
<figure className="port" style={{margin:0}}>
<div className="arch"><img src="/img/dr-smita.webp" alt="Dr. Smita Saraf in a black Ritual Dentistry uniform, arms folded" width="1023" height="1537" fetchPriority="high"/></div>
<figcaption>Dr. Smita Saraf, founder, photographed at the clinic</figcaption>
</figure>
</div>
<div className="facts">
<div><span className="lab">Inside</span><b>13 treatments</b><p>From first check-ups to full mouth care</p></div>
<div><span className="lab">Your dentist</span><b>Dr. Smita Saraf</b><p>BDS · Reg. No. A-14783</p></div>
<div><span className="lab">The promise</span><b>A written plan first</b><p>Options and cost, before you begin</p></div>
<div><span className="lab">Experience</span><b>15 years</b><p>In practice since 2011</p></div>
</div>
</div>
</section>
  );
}
