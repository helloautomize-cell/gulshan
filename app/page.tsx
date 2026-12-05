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
import HomeFx from "@/components/home/HomeFx";

export default function Home() {
  return (
    <main id="top">
      <Hero /><Story /><Inside /><Finder /><Why /><Treatments /><Clinic /><Doctor /><Steps /><Library /><Faq /><Cta /><Visit />
      <HomeFx />
    </main>
  );
}
