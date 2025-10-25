import Hero from "@/components/pages/home/Hero";
import Services from "@/components/pages/home/Services";
import ServiceDetails from "@/components/pages/home/ServiceDetails";
import ProjectsSection from "@/components/pages/home/Projects";
import WhyWorkWithMeSection from "@/components/pages/home/WhyWorkWithMeSection";
import LetsTalkBanner from "@/components/pages/home/LetsTalkBanner";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <ServiceDetails />
      <ProjectsSection />
      <WhyWorkWithMeSection />
      <LetsTalkBanner />
    </>
  );
}
