import type { Metadata } from "next";
import Image from "next/image";
import {
  Award,
  Eye,
  Gem,
  Handshake,
  Leaf,
  Lightbulb,
  Play,
  ShieldCheck,
  Users,
} from "lucide-react";

import HeroStats from "@/components/sections/HeroStats";
import CTASection from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn more about High Vision Infra and our approach to premium real estate development.",
};

const PURPOSE = [
  {
    icon: Award,
    title: "Our Vision",
    text: "To be a leader in real estate by delivering iconic spaces that enrich lives and communities.",
  },
  {
    icon: Eye,
    title: "Our Mission",
    text: "To deliver excellence through innovation, quality and trust in every project we build.",
  },
];

const STRENGTHS = [
  {
    icon: ShieldCheck,
    title: "Quality Construction",
    text: "We use top-grade materials and modern construction techniques.",
  },
  {
    icon: Handshake,
    title: "Trusted by Thousands",
    text: "Built on trust. Chosen by thousands of happy families.",
  },
  {
    icon: Users,
    title: "Customer First",
    text: "Your satisfaction is our priority at every step.",
  },
  {
    icon: Leaf,
    title: "Sustainable Living",
    text: "We build eco-friendly spaces for a better tomorrow.",
  },
];

const VALUES = [
  {
    icon: Gem,
    title: "Integrity",
    text: "We believe in transparency, honesty, and doing what’s right always.",
  },
  {
    icon: Award,
    title: "Excellence",
    text: "We pursue perfection in every detail and deliver beyond expectations.",
  },
  {
    icon: Users,
    title: "Commitment",
    text: "We are committed to our promises and stand by our work.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    text: "We embrace new ideas and create future-ready living spaces.",
  },
];

export default function AboutPage() {
  return (
    <div className="overflow-x-hidden bg-obsidian bg-obsidian-glow text-white">
      {/* Hero */}
      <section aria-labelledby="about-hero-heading">
        <div className="container-custom grid items-center gap-12 py-14 sm:py-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10 lg:py-20">
          <div>
            <p className="eyebrow">About High Vision Infra</p>

            <h1
              id="about-hero-heading"
              className="mt-5 font-display text-5xl font-medium leading-[1.05] text-white sm:text-6xl"
            >
              Crafting spaces.
              <br />
              Creating <span className="text-gold">legacies.</span>
            </h1>

            <p className="mt-6 max-w-md text-base leading-8 text-white/85">
              We don&rsquo;t just build structures, we create experiences
              that elevate lifestyles and stand as landmarks for
              generations.
            </p>

            <ul className="mt-10 grid gap-6 sm:grid-cols-2 sm:gap-0 sm:divide-x sm:divide-white/10">
              {PURPOSE.map((item, index) => {
                const Icon = item.icon;

                return (
                  <li
                    key={item.title}
                    className={`flex gap-4 ${
                      index === 0 ? "sm:pr-6" : "sm:pl-6"
                    }`}
                  >
                    <Icon
                      className="h-9 w-9 shrink-0 text-gold"
                      strokeWidth={1.25}
                      aria-hidden="true"
                    />

                    <div>
                      <h2 className="font-sans text-sm font-semibold text-white">
                        {item.title}
                      </h2>

                      <p className="mt-1.5 text-xs leading-6 text-white/70">
                        {item.text}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="gold-corners relative aspect-[4/3] overflow-hidden rounded-xl bg-gradient-to-br from-[#143a40] via-obsidian-soft to-obsidian lg:aspect-[5/4]">
            <Image
              src="/images/hero/hero-banner.jpg"
              alt=""
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover"
            />

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-obsidian/50 via-transparent to-transparent"
            />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section aria-label="Company statistics">
        <div className="container-custom">
          <HeroStats />
        </div>
      </section>

      {/* Who we are */}
      <section aria-labelledby="who-we-are-heading" className="py-16 sm:py-20">
        <div className="container-custom grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-gold/40 bg-gradient-to-br from-[#1d4f56] via-obsidian-soft to-obsidian">
            <Image
              src="/images/hero/hero-banner.jpg"
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
            />

            {/* TODO: hook up a video modal when the story video is ready */}
            <div className="absolute bottom-6 left-6 flex items-center gap-4 sm:bottom-8 sm:left-8">
              <span
                aria-hidden="true"
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-gold bg-black/30 backdrop-blur-sm"
              >
                <Play className="h-5 w-5 fill-white text-white" />
              </span>

              <div>
                <p className="font-display text-2xl font-medium text-white">
                  Our Journey
                </p>

                <p className="text-sm leading-6 text-white/85">
                  Building trust since day one.
                  <br />
                  Watch our story.
                </p>
              </div>
            </div>
          </div>

          <div>
            <p className="eyebrow !text-[10px]">Who We Are</p>

            <h2
              id="who-we-are-heading"
              className="mt-3 font-display text-4xl font-medium leading-[1.12] text-white sm:text-[2.6rem]"
            >
              Rooted in values.
              <br />
              Focused on excellence.
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-white/80">
              High Vision Infra is a forward-thinking real estate company
              committed to delivering premium residential and commercial
              spaces. With a passion for architecture, a commitment to
              quality, and a customer-first approach, we turn visions into
              reality.
            </p>

            <ul className="mt-8 grid gap-6 sm:grid-cols-2">
              {STRENGTHS.map((item) => {
                const Icon = item.icon;

                return (
                  <li key={item.title} className="flex gap-3">
                    <Icon
                      className="mt-0.5 h-7 w-7 shrink-0 text-gold"
                      strokeWidth={1.25}
                      aria-hidden="true"
                    />

                    <div>
                      <h3 className="font-sans text-sm font-semibold text-white">
                        {item.title}
                      </h3>

                      <p className="mt-1 text-xs leading-6 text-white/70">
                        {item.text}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Values */}
      <section aria-labelledby="values-heading" className="pb-16 sm:pb-20">
        <div className="container-custom">
          <h2
            id="values-heading"
            className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-gold"
          >
            Our Values
          </h2>

          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((item) => {
              const Icon = item.icon;

              return (
                <li
                  key={item.title}
                  className="rounded-2xl border border-gold/30 bg-gradient-to-b from-obsidian-card to-obsidian-soft p-6 text-center transition-colors duration-300 hover:border-gold/60"
                >
                  <Icon
                    className="mx-auto h-9 w-9 text-gold"
                    strokeWidth={1.25}
                    aria-hidden="true"
                  />

                  <h3 className="mt-4 font-display text-2xl font-medium text-gold">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-white/75">
                    {item.text}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <CTASection
        tone="dark"
        eyebrow="Let’s build the future together"
        title="Your dream space is just a visit away."
        description=""
      />
    </div>
  );
}
