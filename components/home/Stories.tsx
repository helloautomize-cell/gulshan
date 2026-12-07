import { STORIES } from "@/content/stories";
import StoryCard from "./StoryCard";
import StoriesRail from "./StoriesRail";

const Note = () => (
  <p className="st-note"><svg className="i" aria-hidden="true"><use href="#i-al" /></svg>Each story is one person&rsquo;s own experience, shared with their permission. Treatment and recovery differ from person to person, and your options are decided only after an examination.</p>
);

/** Patient video stories. Data lives in content/stories.ts: 1 or 2 stories show as a featured card, 3+ become a swipeable row. */
export default function Stories() {
  const stories = STORIES.filter((s) => s.consentOnFile || process.env.NODE_ENV !== "production");
  if (!stories.length) return null;
  const rail = stories.length >= 3;
  const head = (
    <>
      <span className="lab">Patient stories</span>
      <h2 id="stories-h">In their <em>own</em> words.</h2>
    </>
  );
  const lead = (
    <p className="lead">Patients of Dr. Smita talk about their visit in their own words. Tap a story to play it with sound.</p>
  );

  return (
    <section className="band g stories" id="stories" aria-labelledby="stories-h">
      {rail ? (
        <div className="w">
          <div className="sec-head rv"><div>{head}</div><div>{lead}</div></div>
          <StoriesRail>{stories.map((s, i) => <li key={s.id}><StoryCard s={s} i={i} /></li>)}</StoriesRail>
          <Note />
        </div>
      ) : (
        <div className="w st-g">
          <div className="st-h rv">
            {head}
            {lead}
          </div>
          <div className="st-b rv">
            <ol className="st-why">
              <li><span>01</span><b>Real patients</b><p>People treated at the clinic in Pitampura, speaking for themselves.</p></li>
              <li><span>02</span><b>Their words, not ours</b><p>Nothing is typed up or reworded for them. What you hear is what they said.</p></li>
              <li><span>03</span><b>Your own plan</b><p>Your visit begins the same way: listening first, then a written plan.</p></li>
            </ol>
            <Note />
          </div>
          <div className={`st-r${stories.length === 2 ? " two" : ""}`}>
            <svg className="st-rings" viewBox="0 0 400 400" aria-hidden="true"><circle cx="200" cy="200" r="196" /><circle className="d" cx="200" cy="200" r="168" /><circle className="dot" cx="200" cy="4" r="5" /></svg>
            <div className="st-arch" aria-hidden="true" />
            {stories.map((s, i) => <StoryCard key={s.id} s={s} i={i} featured />)}
          </div>
        </div>
      )}
    </section>
  );
}
