import HeroContent from "./HeroContent";
import HeroImage, { FeaturedProjectCard } from "./HeroImage";
import HeroStats from "./HeroStats";
import { InlineBookingBar } from "@/components/forms/BookingForm";

export default function Hero() {
  return (
    <section
      className="relative isolate overflow-hidden bg-obsidian text-white"
      aria-labelledby="hero-heading"
    >
      <HeroImage />

      <div className="container-custom relative pt-12 sm:pt-16 lg:pt-20">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <HeroContent />
          <FeaturedProjectCard />
        </div>

        <div className="relative mt-10">
          <InlineBookingBar />
        </div>

        <div className="mt-6 pb-14 sm:pb-16">
          <HeroStats />
        </div>
      </div>
    </section>
  );
}
