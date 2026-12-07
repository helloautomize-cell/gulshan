"use client";
/* eslint-disable @next/next/no-img-element */
import { useRef, useState } from "react";
import type { PatientStory } from "@/content/stories";
import { bySlug, href } from "@/lib/treatments";
import Cf from "@/components/Cf";

/** One patient video. Shows only a poster until tapped, then loads and plays the video with sound and native controls. */
export default function StoryCard({ s, i, featured }: { s: PatientStory; i: number; featured?: boolean }) {
  const [on, setOn] = useState(false);
  const [playing, setPlaying] = useState(false);
  const vid = useRef<HTMLVideoElement>(null);
  const t = s.treatment ? bySlug(s.treatment) : undefined;
  const who = s.name ?? "A patient of Dr. Smita";
  const label = `Play ${s.name ? s.name + "'s" : "a patient's"} story, ${s.duration}`;

  const onPlay = () => {
    setPlaying(true);
    document.querySelectorAll<HTMLVideoElement>(".sc video").forEach((v) => { if (v !== vid.current) v.pause(); });
  };

  return (
    <figure className={`sc${featured ? " ft" : ""}${playing ? " playing" : ""}`} style={{ "--k": i } as React.CSSProperties}>
      <div className="sc-v">
        {on ? (
          <video ref={vid} src={s.video} poster={s.poster} controls autoPlay playsInline preload="auto" onPlay={onPlay} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} aria-label={`${who}, video story`}>
            {s.captions && <track kind="captions" src={s.captions} srcLang="en" label="English" default />}
          </video>
        ) : (
          <button type="button" className="sc-play" onClick={() => setOn(true)} aria-label={label}>
            <img src={s.poster} srcSet={s.posterSmall ? `${s.posterSmall} 360w, ${s.poster} 540w` : undefined} sizes={featured ? "(max-width:900px) 80vw, 380px" : "300px"} alt="" loading="lazy" decoding="async" width={540} height={960} />
            <span className="sc-shade" aria-hidden="true" />
            <span className="sc-btn" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z" /></svg></span>
            <span className="sc-dur" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z" /><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" /></svg>{s.duration}</span>
            <span className="sc-meta" aria-hidden="true">
              <b>{who}</b>
              {t && <span>{t.name}</span>}
            </span>
          </button>
        )}
      </div>
      <figcaption className="sc-cap">
        <span className="sc-eq" aria-hidden="true"><i /><i /><i /><i /></span>
        <span>
          <b>{who}</b>
          {t ? <a href={href(t.slug)}>{t.name}</a> : <span className="sc-tx">Patient at Ritual Dentistry</span>}
          {!s.consentOnFile && <Cf>CONFIRM name, treatment, written consent</Cf>}
        </span>
      </figcaption>
      {s.quote && <blockquote className="sc-q">&ldquo;{s.quote}&rdquo;</blockquote>}
    </figure>
  );
}
