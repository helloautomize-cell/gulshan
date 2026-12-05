/* eslint-disable @next/next/no-img-element */
import { site, wa } from "@/lib/site-config";
import OpenStatus from "@/components/OpenStatus";

export default function Cta() {
  return (
<section className="band g" id="cta">
<div className="w cta">
<div className="rv">
<span className="lab">Ready when you are</span>
<h2 style={{marginTop:'16px'}}>Start with a <em>conversation</em>.</h2>
<p className="lead">Send a message with your name and what you need. The clinic will confirm a time by WhatsApp or phone.</p>
<div className="btns">
<a className="btn p" href={wa('Hello Ritual Dentistry, I would like to request an appointment.')} target="_blank" rel="noopener">Book on WhatsApp<span className="ic"><svg className="i"><use href="#i-ar"/></svg></span></a>
<a className="btn s" href={site.phone.tel}><svg className="i"><use href="#i-ph"/></svg>Call the clinic</a>
</div>
</div>
<div className="pass rv" aria-label="Visit details card">
<div className="ph"><span className="lab" style={{color:'#D9C6BA'}}>Your visit pass</span><img src="/img/logo.webp" alt="" width="600" height="268"/></div>
<div className="pb">
<div><span className="lab">Today</span><b id="passStatus"><OpenStatus plain /></b></div>
<div><span className="lab">Where</span>A-11, 2nd Floor, Maharana Pratap Enclave, Pitampura</div>
<div><span className="lab">Bring</span>Any old X-rays and a list of medicines you take</div>
</div>
<div className="cut"></div>
<div className="pf">Show this at reception, or just tell us your name.</div>
</div>
</div>
</section>
  );
}
