import { User } from "lucide-react";

import HeroActions from "./HeroActions";

const AVATAR_TINTS = [
  "from-gold-light to-gold-deep text-obsidian",
  "from-[#2a6b72] to-[#123137] text-gold-light",
  "from-gold to-[#8a6a2c] text-obsidian",
  "from-[#1d4f56] to-[#0a2227] text-gold-light",
];

export default function HeroContent() {
  return (
    <div className="flex flex-col items-start text-left">
      <p className="eyebrow">Building Landmarks</p>

      <h1
        id="hero-heading"
        className="mt-5 font-display text-[3.25rem] font-medium leading-[1.02] tracking-[-0.01em] text-white sm:text-6xl lg:text-[4.75rem]"
      >
        Elevating Lives.
        <br />
        Building <span className="text-gold">Legacy.</span>
      </h1>

      <p className="mt-6 max-w-md text-base leading-8 text-white/80 sm:text-lg">
        Iconic spaces that inspire, elevate and stand the test of time.
      </p>

      <div className="mt-8">
        <HeroActions />
      </div>

      <div className="mt-8 flex items-center gap-4">
        <div className="flex -space-x-3" aria-hidden="true">
          {AVATAR_TINTS.map((tint) => (
            <span
              key={tint}
              className={`flex h-11 w-11 items-center justify-center rounded-full border-2 border-obsidian bg-gradient-to-br ${tint}`}
            >
              <User className="h-5 w-5" />
            </span>
          ))}
        </div>

        <div className="leading-tight">
          <p className="text-lg font-semibold text-white">5000+</p>
          <p className="text-sm text-white/70">Happy Families</p>
        </div>
      </div>
    </div>
  );
}
