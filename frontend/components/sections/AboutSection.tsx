import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";

import WhyChooseUs from "./WhyChooseUs";

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-24 bg-cream pb-12 pt-4 sm:pb-16"
    >
      <div className="container-custom">
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr_0.85fr] lg:gap-12">
          <Link
            href="/about"
            aria-label="Watch our story and learn more about High Vision Infra"
            className="gold-corners group relative block aspect-[4/3] overflow-hidden rounded-2xl bg-gradient-to-br from-obsidian-card to-obsidian shadow-xl"
          >
            <Image
              src="/images/hero/hero-banner.jpg"
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />

            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-white/90 bg-black/25 backdrop-blur-sm transition-transform duration-300 group-hover:scale-105">
                <Play className="h-6 w-6 fill-white text-white" />
              </span>
            </span>
          </Link>

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-gold-deep">
              About High Vision Infra
            </p>

            <h2
              id="about-heading"
              className="mt-3 font-display text-4xl font-medium leading-[1.1] text-obsidian"
            >
              Crafting spaces.
              <br />
              Creating legacies.
            </h2>

            <p className="mt-5 text-sm leading-7 text-obsidian/70">
              We don&rsquo;t just build structures, we create experiences
              that elevate lifestyles and stand as landmarks for
              generations.
            </p>

            <Link href="/about" className="btn-gold mt-7 px-6 py-3.5">
              <span>Know More About Us</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <WhyChooseUs />
        </div>
      </div>
    </section>
  );
}
