import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import Story from "@/components/home/Story";
import Inside from "@/components/home/Inside";
import Finder from "@/components/home/Finder";
import Why from "@/components/home/Why";
import Treatments from "@/components/home/Treatments";
import Clinic from "@/components/home/Clinic";
import Doctor from "@/components/home/Doctor";
import Stories from "@/components/home/Stories";
import { STORIES } from "@/content/stories";
import Steps from "@/components/home/Steps";
import Library from "@/components/home/Library";
import Faq, { HOME_FAQS } from "@/components/home/Faq";
import Cta from "@/components/home/Cta";
import Visit from "@/components/home/Visit";
import { Numbers } from "@/components/page/Kit";
import HomeFx from "@/components/home/HomeFx";
import JsonLd from "@/components/JsonLd";
import { pageMeta } from "@/lib/seo/meta";
import { abs } from "@/lib/seo/url";
import { faqNode, graph, webpageNode } from "@/lib/seo/schema";

export const metadata: Metadata = pageMeta({
  title: "Dentist in Pitampura, Delhi",
  description: "Ritual Dentistry is Dr. Smita Saraf's family and restorative dental clinic in Pitampura, Delhi. Time to talk, a careful exam and a written plan before any treatment.",
  path: "/",
});

const videoNode = (s: (typeof STORIES)[number]) => ({
  "@type": "VideoObject",
  "@id": abs(`/#${s.id}`),
  name: s.name ? `${s.name} on their visit to Ritual Dentistry` : "A patient on their visit to Ritual Dentistry",
  description: "A patient of Dr. Smita Saraf talks about their own experience at Ritual Dentistry, Pitampura, Delhi.",
  thumbnailUrl: abs(s.poster),
  contentUrl: abs(s.video),
  uploadDate: s.recorded,
  duration: s.isoDuration,
  inLanguage: "hi-IN",
});

const HOME_DESC = "Family and restorative dental clinic in Pitampura, Delhi, led by Dr. Smita Saraf. Careful examinations, clear options and written treatment plans.";

export default function Home() {
  return (
    <main id="top">
      <JsonLd graph={graph(webpageNode({ url: abs("/"), name: "Dentist in Pitampura, Delhi", description: HOME_DESC }), faqNode(abs("/"), HOME_FAQS), ...STORIES.filter((s) => s.consentOnFile).map(videoNode))} />
      <Hero /><Story /><Inside /><Finder /><Why /><Treatments /><Clinic /><Doctor /><Stories />
      <Numbers lab="Ritual Dentistry in numbers" h={["Fifteen years of ", "steady", " hands."]} items={[
        { n: 15, suf: "yrs", k: "Experience", p: "Dr. Smita has been practising dentistry since 2011." },
        { n: 13, k: "Treatments", p: "From check-ups to full mouth rehabilitation, under one roof." },
        { n: 6, suf: "days", k: "Open weekly", p: "Monday to Saturday, 10 am to 8 pm. Sunday by appointment." },
        { n: 2, k: "Metro lines nearby", p: "Shakurpur (Pink Line) and Kohat Enclave (Red Line)." },
      ]} />
      <Steps /><Library /><Faq /><Cta /><Visit />
      <HomeFx />
    </main>
  );
}
