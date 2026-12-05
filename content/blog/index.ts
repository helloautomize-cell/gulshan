import type { Post, Topic } from "./types";
import blueprint from "./blueprint";

/** Published and draft posts. Add new posts here (see README.md). */
export const POSTS: Post[] = [];

/** Every route the blog renders: posts plus the noindex blueprint. */
export const ALL: Post[] = [...POSTS, blueprint];
export const LIVE = POSTS.filter((p) => !p.draft);
export const post = (slug: string) => ALL.find((p) => p.slug === slug);

/** Topics shown on the hub, each with planned articles until real posts exist. */
export const TOPICS: { t: Topic; planned: [string, string][] }[] = [
  { t: "Everyday care", planned: [["How often do you really need a dental check-up?", "What a check-up looks for, and why the interval differs from person to person."], ["Bleeding gums: what they mean and what to do", "From brushing technique to gum disease, and when to book."]] },
  { t: "Saving teeth", planned: [["Root canal or extraction: how to decide", "Keeping a tooth versus removing it, explained honestly."], ["Do you need a crown after a root canal?", "Why back teeth usually need protection, and when they do not."]] },
  { t: "Replacing teeth", planned: [["Implant, bridge or denture: comparing your options", "How each one works, how long it takes and who it suits."], ["Wisdom teeth: when should they come out?", "Signs, X-rays and the decision to wait or remove."]] },
  { t: "Straighter teeth", planned: [["Clear aligners or braces for adults", "What each can do, how long it takes and how to keep the result."]] },
  { t: "Children", planned: [["Your child's first dental visit: a parent's guide", "When to go, what happens and how to prepare at home."], ["Milk teeth matter: why decay in baby teeth needs care", "How early care protects the adult teeth underneath."]] },
  { t: "Appearance", planned: [["Is teeth whitening safe? What to know first", "Who it suits, sensitivity and how long results last."], ["Bonding or veneers for chipped front teeth", "Comparing the two, and how a preview helps you decide."]] },
  { t: "Visiting and costs", planned: [["What affects the cost of dental treatment?", "The factors behind a written estimate, without the guesswork."], ["How to prepare for a long dental appointment", "Practical tips for comfort, food and planning your day."]] },
];
