/**
 * Patient video stories. This file is the only place to edit: add an entry and the home page
 * "Patient stories" section updates itself. One or two stories show as a featured card;
 * three or more turn into a swipeable row.
 *
 * To add a video:
 * 1. Compress it (vertical phone video is fine):
 *    ffmpeg -i in.mp4 -vf scale=540:-2 -c:v libx264 -preset slow -crf 27 -c:a aac -b:a 64k -ac 1 -movflags +faststart public/video/stories/story-02.mp4
 * 2. Make a poster frame (pick a second where the face is natural):
 *    ffmpeg -ss 10 -i in.mp4 -frames:v 1 -vf scale=540:-2 -c:v libwebp -quality 72 public/video/stories/story-02.webp
 * 3. Add an entry below. Only publish with the patient's written consent on file.
 *
 * Compliance: never type a quote the patient did not say, never add ratings, and never
 * describe a result as guaranteed. Leave `quote` empty unless it is word for word from the video.
 */
export type PatientStory = {
  id: string;
  /** First name only, or null to show "A patient of Dr. Smita". */
  name: string | null;
  /** Treatment slug from lib/treatments.ts, or null if not known. Links the card to that page. */
  treatment: string | null;
  /** Exact words from the video, or null. */
  quote: string | null;
  video: string;
  poster: string;
  posterSmall?: string;
  /** Length shown on the card, m:ss. */
  duration: string;
  /** ISO 8601 duration for search engines. */
  isoDuration: string;
  /** Date the patient shared the video, YYYY-MM-DD. */
  recorded: string;
  /** Optional WebVTT captions file, recommended so the video can be followed without sound. */
  captions?: string;
  /** Mark true once the clinic holds the patient's written consent. Unconfirmed stories show a [CONFIRM] chip in development. */
  consentOnFile: boolean;
};

export const STORIES: PatientStory[] = [
  {
    id: "story-01",
    name: null, // keep anonymous unless the patient agrees to be named
    treatment: null, // omit unless confidently known
    quote: null, // add a short line only if it is word for word from the video
    video: "/video/stories/story-01.mp4",
    poster: "/video/stories/story-01.webp",
    posterSmall: "/video/stories/story-01-360.webp",
    duration: "0:46",
    isoDuration: "PT46S",
    recorded: "2026-12-02",
    consentOnFile: true, // written consent is on file
  },
];
