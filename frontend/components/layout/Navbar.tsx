"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";

import NavLinks from "./NavLinks";
import HeaderActions from "./HeaderActions";
import MobileMenu from "./MobileMenu";

function BrandMark() {
  return (
    <Link
      href="/"
      aria-label="High Vision Infra"
      className="flex items-center gap-3"
    >
      <svg
        viewBox="0 0 40 40"
        aria-hidden="true"
        className="h-10 w-10 text-gold"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      >
        <path d="M6 16v18M13 9v25M20 4v30M27 11v23M34 18v16" />
      </svg>

      <span className="flex flex-col leading-none">
        <span className="text-[15px] font-medium tracking-[0.22em] text-white">
          HIGH VISION
        </span>
        <span className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.5em] text-white/70">
          Infra
        </span>
      </span>
    </Link>
  );
}

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-gold/15 bg-obsidian/85 backdrop-blur-xl">
        <div className="container-custom flex h-[76px] items-center justify-between gap-6">
          <BrandMark />

          <div className="hidden lg:block">
            <NavLinks pathname={pathname} />
          </div>

          <div className="hidden lg:block">
            <HeaderActions />
          </div>

          <button
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen(true)}
            className="flex h-11 w-11 items-center justify-center rounded-md border border-gold/30 bg-white/5 text-gold transition-all duration-300 hover:border-gold hover:bg-gold/10 lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      <MobileMenu
        isOpen={isMenuOpen}
        currentPath={pathname}
        onClose={() => setIsMenuOpen(false)}
      />
    </>
  );
}
