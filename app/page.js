import Hero from "@/components/home/Hero";
import FeatureStrip from "@/components/home/FeatureStrip";
import WhySection from "@/components/home/WhySection";
import Programs from "@/components/home/Programs";
import AdmissionsSteps from "@/components/home/AdmissionsSteps";
import NewsEvents from "@/components/home/NewsEvents";
import Testimonial from "@/components/home/Testimonial";
import FinalCta from "@/components/home/FinalCta";

export default function Home() {
  return (
    <main>
      <Hero />
      <FeatureStrip />
      <WhySection />
      <Programs />
      <AdmissionsSteps />
      <NewsEvents />
      <Testimonial />
      <FinalCta />
    </main>
  );
}
