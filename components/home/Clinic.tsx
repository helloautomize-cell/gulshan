/* eslint-disable @next/next/no-img-element */
import Cf from "@/components/Cf";
import Tour from "@/components/page/Tour";

export default function Clinic() {
  return (
<section className="band g" id="clinic">
<div className="w">
<div className="sec-head rv"><div><span className="lab">The clinic</span><h2>A real clinic, not a <em>stock photo</em>.</h2></div><p className="lead">Second floor, Maharana Pratap Enclave. A quiet waiting lounge, a consultation room for talking first, and treatment rooms set apart.</p></div>
<div className="gal">
<figure className="g1 rv"><div className="ph"><img src="/img/exterior.webp" srcSet="/img/exterior-720.webp 720w, /img/exterior.webp 1600w" sizes="(max-width:600px) 100vw, 40vw" alt="Ritual Dentistry building in Maharana Pratap Enclave, Pitampura, with the clinic sign on the second floor" loading="lazy"/></div><figcaption>The building, near Ram Mandir</figcaption></figure>
<figure className="g2 rv"><div className="ph"><img src="/img/reception.webp" srcSet="/img/reception-720.webp 720w, /img/reception.webp 1600w" sizes="(max-width:600px) 100vw, 40vw" alt="Reception desk with the Ritual Dentistry logo wall and teal seating" loading="lazy"/></div><figcaption>Reception</figcaption></figure>
<figure className="g3 rv"><div className="ph"><img src="/img/lounge.webp" srcSet="/img/lounge-720.webp 720w, /img/lounge.webp 1600w" sizes="(max-width:600px) 100vw, 40vw" alt="Patient lounge with teal sofa and coral wall lettering" loading="lazy"/></div><figcaption>The lounge</figcaption></figure>
<figure className="g4 rv"><div className="ph"><img src="/img/xray.webp" srcSet="/img/xray-720.webp 720w, /img/xray.webp 1600w" sizes="(max-width:600px) 100vw, 40vw" alt="Digital panoramic X-ray machine in a white room" loading="lazy"/></div><figcaption>X-ray room</figcaption></figure>
<figure className="g5 rv"><div className="ph"><img src="/img/operatory.webp" srcSet="/img/operatory-720.webp 720w, /img/operatory.webp 1600w" sizes="(max-width:600px) 100vw, 40vw" alt="Treatment room with a dental chair behind glass partitions" loading="lazy"/></div><figcaption>Treatment room</figcaption></figure>
<figure className="g6 rv"><div className="ph"><img src="/img/treating.webp" srcSet="/img/treating-720.webp 720w, /img/treating.webp 1600w" sizes="(max-width:600px) 100vw, 40vw" alt="Dr. Smita Saraf examining a patient with her assistant" loading="lazy"/></div><figcaption>Dr. Smita at work</figcaption></figure>
</div>
<Tour cap="A short silent walk through the treatment rooms and X-ray room" />
<p className="realnote"><svg className="i" style={{color:'var(--accent)'}}><use href="#i-cam"/></svg>Every photo on this page was taken at the clinic. <Cf>CONFIRM photos are unedited or note AI enhancement</Cf></p>
</div>
</section>
  );
}
