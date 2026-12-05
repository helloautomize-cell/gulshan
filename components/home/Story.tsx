/* eslint-disable @next/next/no-img-element */

export default function Story() {
  return (
<section className="band story g" id="story">
<div className="w story-g">
<div className="story-l">
<span className="lab">Your first thirty minutes</span>
<h2 style={{marginTop:'16px'}}>Every smile has a <em>story</em>.</h2>
<div className="tabs" role="tablist">
<button className="tab on" data-s="0" type="button" role="tab" aria-selected="true"><span className="bar"><i></i></span>01 LISTEN</button>
<button className="tab" data-s="1" type="button" role="tab" aria-selected="false"><span className="bar"><i></i></span>02 LOOK</button>
<button className="tab" data-s="2" type="button" role="tab" aria-selected="false"><span className="bar"><i></i></span>03 PLAN</button>
</div>
<div className="st-txt" id="sttxt">
<div className="on"><h3>First, she <em>listens</em>.</h3><p>You tell Dr. Smita what bothers you, in your own words. When it started, what makes it worse, what worries you. Nothing is examined until you have finished.</p></div>
<div><h3>Then a careful <em>look</em>.</h3><p>Teeth, gums, bite and jaw are checked in the chair, with a light, a mirror and a camera you can watch on screen. An X-ray is taken only if it will change the plan.</p></div>
<div><h3>A <em>plan</em> you can take home.</h3><p>You get the options in plain words, how many visits each needs and what each costs, written down. Nothing starts on the same day unless you want it to.</p></div>
</div>
</div>
<div className="story-r">
<div className="frames" id="frames">
<div className="frame on">
<div className="wave"><i></i><i></i><i></i><i></i><i></i><span>Dr. Smita is listening</span></div>
<div className="typing"><i></i><i></i><i></i></div>
<div className="bub" style={{'--d':'1.3s'}}>It stings when I drink something cold.</div>
<div className="bub" style={{'--d':'1.8s'}}>Upper left side. For about two weeks.</div>
<div className="bub me" style={{'--d':'2.4s'}}>Does it ache on its own, or only with cold?</div>
<div className="note"><span className="lab" style={{fontSize:'11px'}}>Her notes</span><br/><u style={{'--d':'3.4s'}}>cold sensitivity</u>, upper left, <u style={{'--d':'3.9s'}}>about 2 weeks</u>, <u style={{'--d':'4.4s'}}>no pain at night</u></div>
<span className="cap">Example only</span>
</div>
<div className="frame">
<div className="look">
<svg viewBox="0 0 220 260" aria-hidden="true" style={{width:'100%',height:'auto',overflow:'visible'}}>
<defs><linearGradient id="bm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7FD0F0" stopOpacity="0"/><stop offset=".5" stopColor="#7FD0F0" stopOpacity=".55"/><stop offset="1" stopColor="#7FD0F0" stopOpacity="0"/></linearGradient><clipPath id="tc"><path d="M62 50c18-14 36-6 48 2 12-8 30-16 48-2 22 18 12 54 6 80-5 22-8 54-16 72-6 13-20 12-22-6l-6-40c-2-10-18-10-20 0l-6 40c-2 18-16 19-22 6-8-18-11-50-16-72-6-26-16-62 6-80z"/></clipPath></defs>
<path d="M20 150c0-24 180-24 180 0v90H20z" fill="#F1B9A3"/>
<path d="M62 50c18-14 36-6 48 2 12-8 30-16 48-2 22 18 12 54 6 80-5 22-8 54-16 72-6 13-20 12-22-6l-6-40c-2-10-18-10-20 0l-6 40c-2 18-16 19-22 6-8-18-11-50-16-72-6-26-16-62 6-80z" fill="#FFFDF9" stroke="#2B211D" strokeWidth="2"/>
<path d="M80 62c4-10 16-12 24-4" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round"/>
<g clipPath="url(#tc)"><rect className="beam" x="40" y="20" width="150" height="40" fill="url(#bm)"/></g>
<g className="spot"><circle cx="140" cy="84" r="9" fill="#E8744F" opacity=".85"/><circle cx="140" cy="84" r="16" fill="none" stroke="#E8744F" strokeWidth="2" opacity=".5"/><animate attributeName="r" values="10;20;10" dur="2s" repeatCount="indefinite"/><animate attributeName="opacity" values=".6;0;.6" dur="2s" repeatCount="indefinite"/></g>
<g className="mirror"><circle cx="186" cy="58" r="20" fill="#fff" stroke="#2B211D" strokeWidth="2"/><circle cx="186" cy="58" r="14" fill="#DDEAF0"/><path d="M180 52l8-4" stroke="#fff" strokeWidth="3" strokeLinecap="round"/><path d="M190 78l18 70" stroke="#2B211D" strokeWidth="5" strokeLinecap="round"/></g>
</svg>
<div style={{display:'grid',gap:'10px'}}>
<div className="exam">Exam<b></b></div>
<ul className="chk">
<li style={{'--d':'.5s'}}><svg className="i"><use href="#i-ck"/></svg>Gums: healthy, light bleeding at one spot</li>
<li style={{'--d':'1.2s'}}><svg className="i"><use href="#i-ck"/></svg>Upper left: worn enamel near the gum line</li>
<li style={{'--d':'1.9s'}}><svg className="i"><use href="#i-ck"/></svg>Bite: even</li>
<li style={{'--d':'2.6s'}}><svg className="i"><use href="#i-ck"/></svg>X-ray: not needed today</li>
</ul>
</div>
</div>
<span className="cap">Example readings</span>
</div>
<div className="frame">
<svg className="plan-svg" viewBox="0 0 420 360" aria-hidden="true" style={{overflow:'visible'}}>
<circle cx="60" cy="180" r="34" fill="#3A2A23"/><use href="#t-base" x="40" y="160" width="40" height="40" fill="none" stroke="#E8744F" strokeWidth="2.2"/>
<path className="br" pathLength="1" style={{'--d':'.3s'}} d="M94 180 C150 180 150 70 220 70" fill="none" stroke="#E8744F" strokeWidth="2.5"/>
<path className="br" pathLength="1" style={{'--d':'.5s'}} d="M94 180 H220" fill="none" stroke="#AD4426" strokeWidth="3"/>
<path className="br" pathLength="1" style={{'--d':'.7s'}} d="M94 180 C150 180 150 290 220 290" fill="none" stroke="#E8744F" strokeWidth="2.5"/>
<g className="og" style={{'--d':'.9s'}}><rect x="220" y="38" width="190" height="64" rx="16" fill="#fff" stroke="#E8DAD0"/><text x="238" y="64" fill="#AD4426" fontFamily="Fraunces" fontStyle="italic" fontSize="17">Option A</text><text x="238" y="86" fill="#2B211D" fontSize="13.5" fontFamily="Manrope">Desensitising care, recheck</text></g>
<g className="og" style={{'--d':'1.1s'}}><rect className="ring" x="216" y="144" width="198" height="72" rx="20" fill="none" stroke="#E8744F" strokeWidth="2"/><rect x="220" y="148" width="190" height="64" rx="16" fill="#AD4426"/><text x="238" y="174" fill="#FFD9CB" fontFamily="Fraunces" fontStyle="italic" fontSize="17">Option B</text><text x="238" y="196" fill="#fff" fontSize="13.5" fontFamily="Manrope">Small filling, one visit</text></g>
<g className="og" style={{'--d':'1.3s'}}><rect x="220" y="258" width="190" height="64" rx="16" fill="#fff" stroke="#E8DAD0"/><text x="238" y="284" fill="#AD4426" fontFamily="Fraunces" fontStyle="italic" fontSize="17">Option C</text><text x="238" y="306" fill="#2B211D" fontSize="13.5" fontFamily="Manrope">Watch and wait 3 months</text></g>
<g className="chose"><rect x="330" y="118" width="80" height="24" rx="12" fill="#1E7A46"/><text x="370" y="134" textAnchor="middle" fill="#fff" fontSize="12" fontFamily="Manrope" fontWeight="700">You chose</text></g>
<g className="cur"><g transform="translate(372 188)"><path d="M0 0l0 24 6-6 5 10 4-2-5-10 8 0z" fill="#2B211D" stroke="#fff" strokeWidth="1.5"/></g></g>
</svg>
<span className="cap">Every option explained. You choose. Example only.</span>
</div>
</div>
</div>
</div>
</section>
  );
}
