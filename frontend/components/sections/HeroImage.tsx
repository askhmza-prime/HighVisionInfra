import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BedDouble,
  MapPin,
  Maximize2,
  Sparkles,
} from "lucide-react";

import { FEATURED_PROJECT } from "@/data/projects";

const STAT_ICONS = [BedDouble, Maximize2, Sparkles];

/* Full-bleed architectural photo behind the hero content */
export default function HeroImage() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10"
    >
      <div className="absolute inset-y-0 right-0 w-full bg-gradient-to-br from-[#0d2a30] via-obsidian-soft to-obsidian lg:w-[72%]">
        <Image
          src="/images/hero/hero-banner.jpg"
          alt=""
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 72vw"
          className="object-cover object-center"
        />
      </div>

      <div className="absolute inset-0 bg-obsidian/70 lg:hidden" />
      <div className="absolute inset-0 hidden bg-gradient-to-r from-obsidian via-obsidian/80 to-obsidian/0 lg:block" />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-obsidian to-transparent" />
    </div>
  );
}

/* Floating glass card: "Featured Project" */
export function FeaturedProjectCard() {
  const project = FEATURED_PROJECT;

  return (
    <aside
      aria-label="Featured project"
      className="relative z-10 w-full max-w-[440px] justify-self-end overflow-hidden rounded-2xl border border-gold/50 bg-obsidian-soft/70 p-5 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-6 lg:-mb-[70px]"
    >
      <span className="inline-block rounded border border-gold/40 bg-gold/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
        Featured Project
      </span>

      <h2 className="mt-4 font-display text-3xl font-medium uppercase tracking-[0.06em] text-white">
        {project.title}
      </h2>

      <p className="mt-2 flex items-center gap-2 text-sm text-white/75">
        <MapPin className="h-4 w-4 text-gold" />
        {project.location}
      </p>

      <ul className="mt-5 grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 pt-5">
        {project.stats.map((stat, index) => {
          const Icon = STAT_ICONS[index];

          return (
            <li key={stat.label} className={index === 0 ? "pr-3" : "px-3"}>
              <Icon className="h-4 w-4 text-gold" />
              <p className="mt-2 text-sm font-semibold text-white sm:text-base">
                {stat.value}
              </p>
              <p className="mt-0.5 text-[11px] leading-4 text-white/65">
                {stat.label}
              </p>
            </li>
          );
        })}
      </ul>

      <div className="mt-5 flex items-stretch overflow-hidden rounded-lg border border-gold/30 bg-white/[0.04]">
        <Link
          href={project.href}
          className="group flex flex-1 items-center justify-between gap-3 px-4 py-3 text-xs font-medium text-white transition-colors duration-300 hover:text-gold"
        >
          <span>Explore Project</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </Link>

        <div className="relative hidden w-28 bg-gradient-to-br from-[#1d4f56] to-obsidian sm:block">
          <Image
            src={project.image}
            alt=""
            fill
            sizes="112px"
            className="object-cover"
          />
        </div>
      </div>
    </aside>
  );
}
