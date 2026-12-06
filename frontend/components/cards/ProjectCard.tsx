import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";

interface ProjectCardProps {
  title: string;
  slug: string;
  location: string;
  price?: string;
  image: string;
  type: string;
  href?: string;
  variant?: "default" | "landmark";
}

export default function ProjectCard({
  title,
  slug,
  location,
  price,
  image,
  type,
  href,
  variant = "default",
}: ProjectCardProps) {
  const link = href ?? `/projects/${slug}`;

  /* Home: "Our Landmarks" photo card */
  if (variant === "landmark") {
    return (
      <article className="group relative isolate aspect-[4/3] overflow-hidden rounded-2xl bg-gradient-to-br from-obsidian-card to-obsidian shadow-card transition-all duration-500 hover:-translate-y-1 hover:shadow-premium sm:aspect-[5/4] lg:aspect-[4/3]">
        <Image
          src={image}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/10"
        />

        <span className="absolute left-4 top-4 rounded-md border border-white/15 bg-obsidian/80 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur-sm">
          {type}
        </span>

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
          <div>
            <h3 className="font-display text-3xl font-medium leading-none text-white">
              <Link href={link} className="after:absolute after:inset-0">
                {title}
              </Link>
            </h3>

            <p className="mt-2 flex items-center gap-1.5 text-sm text-white/85">
              <MapPin className="h-4 w-4 text-gold" />
              {location}
            </p>
          </div>

          <span
            aria-hidden="true"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-gold-light to-gold-deep text-obsidian transition-transform duration-300 group-hover:translate-x-0.5"
          >
            <ArrowRight className="h-5 w-5" />
          </span>
        </div>
      </article>
    );
  }

  /* Projects page: original card */
  return (
    <article className="group overflow-hidden rounded-3xl border border-brand-border bg-white shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-premium">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-brand-emerald/35 via-transparent to-transparent opacity-70" />

        <span className="absolute left-4 top-4 rounded-lg border border-white/30 bg-brand-emerald/90 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm">
          {type}
        </span>

        <div
          aria-hidden="true"
          className="absolute bottom-4 right-4 h-8 w-8 border-b border-r border-brand-gold/80 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
      </div>

      <div className="p-5 sm:p-6">
        <h3 className="text-xl font-semibold tracking-tight text-brand-emerald sm:text-2xl">
          {title}
        </h3>

        <div className="mt-3 flex items-center gap-2 text-sm text-slate-500">
          <MapPin className="h-4 w-4 shrink-0 text-brand-gold" />
          <span>{location}</span>
        </div>

        <div className="mt-6 flex items-end justify-between gap-4 border-t border-brand-border pt-5">
          <div>
            {price && (
              <>
                <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                  Starting From
                </p>

                <p className="mt-1 text-lg font-semibold tracking-tight text-brand-emerald">
                  {price}
                </p>
              </>
            )}
          </div>

          <Link
            href={link}
            aria-label={`View ${title}`}
            className="group/action flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-emerald text-white transition-all duration-300 hover:bg-brand-gold hover:shadow-soft"
          >
            <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover/action:translate-x-0.5 group-hover/action:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
