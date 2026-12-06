"use client";

import Link from "next/link";
import { ArrowRight, CalendarDays, Phone } from "lucide-react";

import SITE from "@/constants/site";
import { cn } from "@/lib/utils";

interface HeaderActionsProps {
  mobile?: boolean;
}

export default function HeaderActions({
  mobile = false,
}: HeaderActionsProps) {
  // Mobile drawer is light, so it keeps its original styling
  if (mobile) {
    return (
      <div className="flex flex-col gap-3">
        <a
          href={`tel:${SITE.phone}`}
          className="group inline-flex w-full items-center justify-center gap-2 rounded-xl border border-brand-border bg-white px-4 py-3.5 text-sm font-medium text-slate-600 transition-all duration-300 hover:border-brand-gold/50 hover:text-brand-emerald"
        >
          <Phone className="h-4 w-4 text-brand-gold transition-transform duration-300 group-hover:scale-105" />
          <span>{SITE.phone}</span>
        </a>

        <Link
          href="/book-site-visit"
          className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-brand-emerald px-4 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-brand-emerald/95 hover:shadow-premium"
        >
          <CalendarDays className="relative z-10 h-4 w-4 text-brand-gold" />
          <span className="relative z-10">Book Site Visit</span>

          <span className="absolute inset-y-0 left-0 w-0 bg-brand-gold transition-all duration-300 group-hover:w-full" />
        </Link>
      </div>
    );
  }

  const displayPhone = SITE.phone.replace(/-/g, " ");
  const telHref = `tel:${SITE.phone.replace(/[^\d+]/g, "")}`;

  return (
    <div className={cn("flex items-center gap-3")}>
      <a
        href={telHref}
        className="group hidden items-center gap-2.5 rounded-md border border-gold/30 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:border-gold/70 xl:inline-flex"
      >
        <Phone className="h-4 w-4 text-gold transition-transform duration-300 group-hover:scale-110" />
        <span>{displayPhone}</span>
      </a>

      <Link href="/book-site-visit" className="btn-gold px-5 py-3">
        <span>Book Site Visit</span>
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
