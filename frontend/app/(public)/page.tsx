import Hero from "@/components/sections/Hero";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import AboutSection from "@/components/sections/AboutSection";
import CTASection from "@/components/sections/CTASection";

export default function HomePage() {
  return (
    <div className="overflow-x-hidden">
      <Hero />
      <FeaturedProjects />
      <AboutSection />
      <CTASection />
    </div>
  );
}
