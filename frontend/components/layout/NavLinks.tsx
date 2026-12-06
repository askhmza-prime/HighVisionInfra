"use client";

import Link from "next/link";
import { NAVIGATION } from "@/constants/navigation";
import { cn } from "@/lib/utils";

interface NavLinksProps {
  pathname: string;
  mobile?: boolean;
  onNavigate?: () => void;
}

type NavItem = (typeof NAVIGATION)[number];

// Desktop header shows the five links from the design.
// The mobile drawer keeps the full NAVIGATION list.
const DESKTOP_ORDER = [
  "/projects",
  "/about",
  "/gallery",
  "/why-us",
  "/contact",
];

const LABEL_OVERRIDES: Record<string, string> = {
  "/about": "About Us",
};

export default function NavLinks({
  pathname,
  mobile = false,
  onNavigate,
}: NavLinksProps) {
  const items: NavItem[] = mobile
    ? NAVIGATION
    : DESKTOP_ORDER.map((href) =>
        NAVIGATION.find((item) => item.href === href)
      ).filter((item): item is NavItem => Boolean(item));

  return (
    <nav
      aria-label="Primary Navigation"
      className={cn(
        mobile
          ? "flex flex-col gap-1"
          : "flex items-center gap-1 xl:gap-3"
      )}
    >
      {items.map((item) => {
        const isActive =
          pathname === item.href ||
          (item.href !== "/" && pathname.startsWith(item.href));

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "group relative font-medium transition-colors duration-300",

              mobile
                ? "rounded-xl px-4 py-3.5 text-base"
                : "rounded-md px-3 py-2.5 text-sm",

              mobile
                ? isActive
                  ? "bg-brand-parchment text-brand-emerald"
                  : "text-slate-600 hover:bg-brand-parchment hover:text-brand-emerald"
                : isActive
                  ? "text-gold"
                  : "text-white/85 hover:text-gold"
            )}
          >
            <span>{LABEL_OVERRIDES[item.href] ?? item.label}</span>

            {!mobile && (
              <span
                className={cn(
                  "absolute -bottom-[13px] left-3 right-3 h-[2px] origin-center rounded-full bg-gold transition-transform duration-300",
                  isActive
                    ? "scale-x-100"
                    : "scale-x-0 group-hover:scale-x-100"
                )}
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
