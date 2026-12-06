import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CTASectionProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  /** "light" sits on the cream Home band, "dark" on the obsidian About page */
  tone?: "light" | "dark";
}

function SkylineArt({ className }: { className?: string }) {
  const buildings = [
    { x: 40, y: 110, w: 36 },
    { x: 82, y: 70, w: 30 },
    { x: 118, y: 96, w: 26 },
    { x: 150, y: 40, w: 34 },
    { x: 190, y: 82, w: 28 },
    { x: 224, y: 22, w: 40 },
    { x: 270, y: 60, w: 30 },
    { x: 306, y: 92, w: 26 },
    { x: 338, y: 50, w: 32 },
    { x: 376, y: 100, w: 30 },
  ];

  return (
    <svg
      viewBox="0 0 440 190"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <pattern
          id="hv-skyline-windows"
          width="7"
          height="9"
          patternUnits="userSpaceOnUse"
        >
          <path d="M3.5 0v9" stroke="currentColor" strokeWidth="0.7" />
        </pattern>
      </defs>

      {buildings.map((b) => (
        <rect
          key={b.x}
          x={b.x}
          y={b.y}
          width={b.w}
          height={190 - b.y}
          fill="url(#hv-skyline-windows)"
        />
      ))}

      <path d="M167 40V16M244 22V6" />
      <path d="M0 178C90 140 230 120 440 168" />
      <path d="M0 186C110 152 250 134 440 178" opacity="0.6" />
      <path d="M0 170C80 134 220 108 440 158" opacity="0.4" />
    </svg>
  );
}

export default function CTASection({
  eyebrow = "Book a Site Visit",
  title = "Step into a world of perfection.",
  description = "Schedule a personalized visit and experience our projects firsthand.",
  tone = "light",
}: CTASectionProps) {
  return (
    <section
      aria-label={eyebrow}
      className={tone === "light" ? "bg-cream pb-16 pt-4" : "pb-20 pt-4"}
    >
      <div className="container-custom">
        <div className="gold-frame relative overflow-hidden px-6 py-10 sm:px-10 lg:py-12">
          <SkylineArt className="pointer-events-none absolute bottom-0 right-0 hidden h-36 w-auto text-gold opacity-90 sm:block lg:h-48" />

          <div className="relative grid items-center gap-8 lg:grid-cols-[1.15fr_auto_1fr]">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold">
                {eyebrow}
              </p>

              <h2 className="mt-3 max-w-md font-display text-3xl font-medium leading-[1.12] text-white sm:text-4xl">
                {title}
              </h2>

              {description && (
                <p className="mt-4 max-w-sm text-sm leading-6 text-white/75">
                  {description}
                </p>
              )}
            </div>

            <Link href="/book-site-visit" className="btn-gold w-fit px-6 py-4">
              <span>Book Your Site Visit</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <div aria-hidden="true" className="hidden lg:block" />
          </div>
        </div>
      </div>
    </section>
  );
}
