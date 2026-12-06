import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";

export default function HeroActions() {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
      <Link href="/book-site-visit" className="btn-gold px-6 py-4">
        <span>Book Site Visit</span>
        <ArrowRight className="h-4 w-4" />
      </Link>

      <a
        href="#about"
        className="group inline-flex items-center gap-3 text-sm font-medium text-white"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/40 transition-colors duration-300 group-hover:border-gold group-hover:text-gold">
          <Play className="h-4 w-4 fill-current" />
        </span>
        <span>Watch Our Story</span>
      </a>
    </div>
  );
}
