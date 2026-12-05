/** Small animated symptom icons for the "signs" bento. Add an icon only when a page needs it. */
const I: Record<string, React.ReactNode> = {
  thermo: <><rect x="24" y="8" width="12" height="34" rx="6" fill="none" stroke="currentColor" strokeWidth="2.4" /><circle cx="30" cy="48" r="9" fill="#E8744F" /><rect className="merc" x="28" y="22" width="4" height="22" rx="2" fill="#E8744F" /><path className="wv" d="M44 18c4 3 4 7 0 10s-4 7 0 10" fill="none" stroke="#7FB8D6" strokeWidth="2.4" strokeLinecap="round" /></>,
  moon: <><path className="moon" d="M40 10a20 20 0 1 0 14 34A16 16 0 0 1 40 10z" fill="#F2D06B" /><circle className="star" cx="14" cy="16" r="2" fill="#FBF1EA" /><circle className="star" style={{ animationDelay: ".7s" }} cx="22" cy="8" r="1.5" fill="#FBF1EA" /></>,
  bite: <><use href="#t-base" x="14" y="18" width="36" height="40" fill="#fff" stroke="currentColor" strokeWidth="1.6" /><path className="bite" d="M22 6v8M32 4v10M42 6v8M18 12l4 4 4-4M28 10l4 4 4-4M38 12l4 4 4-4" fill="none" stroke="#AD4426" strokeWidth="2.2" strokeLinecap="round" /></>,
  bump: <><path d="M4 40c10-8 18 0 28-2s18-8 28-2v20H4z" fill="#F2A58C" /><circle className="bump" cx="32" cy="38" r="7" fill="#E8744F" /><circle cx="30" cy="36" r="2" fill="#FFD9CB" /></>,
  dark: <><defs><linearGradient id="dk" x1="0" x2="1"><stop offset="0" stopColor="#fff" /><stop className="dks" offset=".5" stopColor="#fff" /><stop offset="1" stopColor="#8E7062" /></linearGradient></defs><use href="#t-base" x="12" y="8" width="40" height="48" fill="url(#dk)" stroke="currentColor" strokeWidth="1.4" /></>,
  crack: <><use href="#t-base" x="12" y="8" width="40" height="48" fill="#fff" stroke="currentColor" strokeWidth="1.4" /><path className="crk" pathLength="1" d="M30 14l4 8-5 6 4 8-3 6" fill="none" stroke="#2B211D" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></>,
};
export default function SignIcon({ name }: { name: string }) {
  return <svg viewBox="0 0 64 64" aria-hidden="true">{I[name]}</svg>;
}
export const SIGN_ICONS = Object.keys(I);
