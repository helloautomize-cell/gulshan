/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { site, wa, BOOK_TEXT } from "@/lib/site-config";
import { TREATMENTS, href } from "@/lib/treatments";
import NavMenu from "./NavMenu";

export function Util() {
  return (
    <div className="util g"><div className="w">
      <span>Dental emergency with swelling or trouble breathing? Call <b>108</b> or <b>112</b></span>
      <span className="hide-m">{site.hours.text} · {site.hours.sunday} · <a href={site.phone.tel}>{site.phone.display}</a>{" "}
        <span className="sz"><button type="button" data-sz="17" aria-label="A, normal text size">A</button><button type="button" data-sz="19" aria-label="A+, larger text">A+</button></span>
      </span>
    </div></div>
  );
}

export function Header() {
  return (
    <header className="top g" id="hdr"><div className="w">
      <Link className="logo" href="/" aria-label="Ritual Dentistry home"><img src="/img/logo.webp" alt="Ritual Dentistry" width="600" height="268" /></Link>
      <NavMenu />
      <a className="btn p" href={wa(BOOK_TEXT)} target="_blank" rel="noopener">Book a visit<span className="ic"><svg className="i"><use href="#i-ar" /></svg></span></a>
    </div></header>
  );
}

const FOOT_T = ["general-dentistry-pitampura", "root-canal-treatment-pitampura", "dental-implants-pitampura", "full-mouth-rehabilitation-pitampura", "braces-pitampura", "kids-dentistry-pitampura"];
const POLICIES = [
  ["Privacy policy", "/privacy/"], ["Terms of use", "/terms/"], ["Medical disclaimer", "/medical-disclaimer/"], ["Editorial policy", "/editorial-policy/"],
  ["Patient rights", "/patient-rights/"], ["Appointments and cancellations", "/appointments-policy/"], ["Accessibility", "/accessibility/"],
];

export function Footer() {
  return (
    <footer className="g">
      <div className="w">
        <p className="fq">&quot;A treatment plan only works when you fully understand it.&quot;<span>{site.doctor.name}, founder</span></p>
        <div className="fg">
          <div>
            <img src="/img/logo.webp" alt="Ritual Dentistry" width="600" height="268" loading="lazy" />
            <p>{site.address.line1},<br />{site.address.line2}, {site.address.city} {site.address.pin}</p>
            <p>{site.hours.text} · {site.hours.sunday}</p>
            <p><a href={site.phone.tel}>{site.phone.display}</a> · <a href={wa()}>WhatsApp</a> · <a href={`mailto:${site.email}`}>{site.email}</a></p>
          </div>
          <div><h2>Treatments</h2><ul>
            {FOOT_T.map((s) => { const t = TREATMENTS.find((x) => x.slug === s)!; return <li key={s}><Link href={href(s)}>{t.name}</Link></li>; })}
            <li><Link href="/treatments/">All treatments</Link></li>
          </ul></div>
          <div><h2>Patients</h2><ul>
            <li><Link href={site.doctor.slug}>About Dr. Smita</Link></li>
            <li><Link href="/plan-your-visit/">Plan your visit</Link></li>
            <li><Link href="/visiting-from-outside-delhi/">Coming from outside Delhi</Link></li>
            <li><Link href="/answers/">Answer pages</Link></li>
            <li><Link href="/blog/">Guides</Link></li>
            <li><Link href="/book/">Book or contact</Link></li>
            <li><a href={site.maps.link} target="_blank" rel="noopener">See us on Google Maps</a></li>
          </ul></div>
          <div><h2>Policies</h2><ul>
            {POLICIES.map(([t, h]) => <li key={h}><Link href={h}>{t}</Link></li>)}
          </ul></div>
        </div>
        <div className="fb">
          <span>© <Year /> Ritual Dentistry, Pitampura. Information on this site is for education and does not replace a dental examination.</span>
          <span>Built &amp; Marketed by <a href={site.agency.url} target="_blank" rel="noopener">{site.agency.name}</a></span>
        </div>
      </div>
    </footer>
  );
}

export function FloatDock() {
  return (
    <div className="dock" role="complementary" aria-label="Book or message the clinic">
      <a className="dock-b" href={wa(BOOK_TEXT)} target="_blank" rel="noopener"><svg className="i"><use href="#s-cal" /></svg><span>Book a visit</span></a>
      <a className="dock-w" href={wa()} target="_blank" rel="noopener" aria-label="Message the clinic on WhatsApp"><svg className="i"><use href="#i-wa" /></svg><span>WhatsApp us</span></a>
    </div>
  );
}

export function MobileBar() {
  return (
    <nav className="mbar" aria-label="Quick actions">
      <a href={wa(BOOK_TEXT)} target="_blank" rel="noopener"><svg className="i"><use href="#s-cal" /></svg>Book</a>
      <a href={site.phone.tel}><svg className="i"><use href="#i-ph" /></svg>Call</a>
      <a href={wa()} target="_blank" rel="noopener"><svg className="i"><use href="#i-wa" /></svg>WhatsApp</a>
    </nav>
  );
}

async function Year() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}
