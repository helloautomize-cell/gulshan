import Hero from "@/components/home/Hero";
import Story from "@/components/home/Story";
import Inside from "@/components/home/Inside";
import Finder from "@/components/home/Finder";
import Why from "@/components/home/Why";
import Treatments from "@/components/home/Treatments";
import Clinic from "@/components/home/Clinic";
import Doctor from "@/components/home/Doctor";
import Steps from "@/components/home/Steps";
import Library from "@/components/home/Library";
import Faq from "@/components/home/Faq";
import Cta from "@/components/home/Cta";
import Visit from "@/components/home/Visit";
import { Numbers } from "@/components/page/Kit";
import HomeFx from "@/components/home/HomeFx";

export default function Home() {
  return (
    <main id="top">
      <Hero /><Story /><Inside /><Finder /><Why /><Treatments /><Clinic /><Doctor />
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
