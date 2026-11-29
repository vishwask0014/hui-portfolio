import Navbar from "@/components/common/Navbar/Navbar";
import HeroSection from "@/components/LandingPage/HeroSection/HeroSection";
import Ribbon from "@/components/LandingPage/Ribbon/Ribbon";
import Manifesto from "@/components/LandingPage/Manifesto/Manifesto";
import Services from "@/components/LandingPage/Services/Services";
import Process from "@/components/LandingPage/Process/Process";
import Faq from "@/components/LandingPage/Faq/Faq";

export default function Home() {
  return (
    <>
      <div className="realtive bg-[var(--hui_black)]">
        <Navbar />
        <HeroSection />
        <Ribbon />
        <Manifesto />
        <Services />
        <Process />
        <Faq />
      </div>
    </>
  );
}
