/* eslint-disable @next/next/no-img-element */
import { site } from "@/lib/site-config";
import LazyMap from "@/components/LazyMap";
import OpenStatus from "@/components/OpenStatus";

export default function Visit() {
  return (
<section className="band alt g" id="visit">
<div className="w visit">
<div className="map rv" role="img" aria-label="Map showing Ritual Dentistry, Pitampura">
<svg viewBox="0 0 800 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<rect width="800" height="420" fill="#EFE3D9"/>
<g stroke="#fff" strokeWidth="18" fill="none" strokeLinecap="round"><path d="M-20 120 C200 140 420 90 820 130"/><path d="M-20 300 C240 280 520 330 820 290"/><path d="M180 -20 C200 160 160 280 210 440"/><path d="M560 -20 C540 140 600 300 570 440"/></g>
<g stroke="#fff" strokeWidth="7" fill="none"><path d="M-20 210 H820"/><path d="M380 -20 V440"/><path d="M80 -20 L300 440"/><path d="M700 -20 L640 440"/></g>
<rect x="420" y="150" width="90" height="50" rx="10" fill="#DCEBD5"/><rect x="240" y="320" width="120" height="70" rx="12" fill="#DCEBD5"/>
<text x="250" y="110" fontFamily="Manrope" fontSize="14" fill="#8C7A70">Road No. 41</text>
<text x="590" y="240" fontFamily="Manrope" fontSize="14" fill="#8C7A70">Ram Mandir</text>
</svg>
<div className="mp"><b>Ritual Dentistry</b><svg viewBox="0 0 24 24" width="44" height="44" aria-hidden="true"><path d="M12 22s-8-7-8-13a8 8 0 0 1 16 0c0 6-8 13-8 13z" fill="#AD4426"/><circle cx="12" cy="9" r="3" fill="#fff"/></svg></div>
<LazyMap />
</div>
<div className="vi rv">
<span className="lab">Find us</span>
<h2>A-11, Maharana Pratap Enclave, <em>Pitampura</em>.</h2>
<p className="lead" style={{margin:0}}>2nd Floor, near Ram Mandir, Delhi 110034. Easy to reach from Rohini, Shalimar Bagh and Netaji Subhash Place.</p>
<OpenStatus id="status2" />
<div className="btns"><a className="btn p" href={site.maps.link} target="_blank" rel="noopener">Get directions<span className="ic"><svg className="i"><use href="#i-ar"/></svg></span></a><a className="btn s" href={site.phone.tel}>Call</a></div>
</div>
</div>
</section>
  );
}
