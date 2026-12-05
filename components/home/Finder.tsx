/* eslint-disable @next/next/no-img-element */
import { CList } from "./FinderList";

export default function Finder() {
  return (
<section className="band alt g" id="finder">
<div className="w">
<div className="sec-head rv"><div><span className="lab">Start with what bothers you</span><h2>What brings you <em>in</em>?</h2></div><p className="lead">Tap what feels closest. You will see where care usually starts, and you can ask about it on WhatsApp in one tap.</p></div>
<div className="cf2 rv">
<ol className="clist" id="clist"><CList /></ol>
<aside className="rcard" id="rcard" aria-live="polite"></aside>
</div>
<p className="finder-alt">Not sure? Describe it on WhatsApp and the clinic will tell you where to start. Please do not send detailed medical records.</p>
</div>
</section>
  );
}
