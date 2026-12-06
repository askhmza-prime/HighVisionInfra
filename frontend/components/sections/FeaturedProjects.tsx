import Link from "next/link";
import { ArrowRight } from "lucide-react";

import ProjectGrid from "@/components/cards/ProjectGrid";
import { LANDMARK_PROJECTS } from "@/data/projects";

export default function FeaturedProjects() {
  return (
    <section
      aria-labelledby="landmarks-heading"
      className="bg-cream pb-12 pt-16 sm:pt-20"
    >
      <div className="container-custom">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-deep">
              Our Landmarks
            </p>

            <h2
              id="landmarks-heading"
              className="mt-3 max-w-md font-display text-4xl font-medium leading-[1.1] text-obsidian sm:text-[2.75rem]"
            >
              Spaces that define a new standard of living.
            </h2>
          </div>

          <Link
            href="/projects"
            className="group inline-flex w-fit items-center gap-2 text-sm font-semibold text-obsidian transition-colors duration-300 hover:text-gold-deep"
          >
            <span>View All Projects</span>
            <ArrowRight className="h-4 w-4 text-gold-deep transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-8">
          <ProjectGrid projects={LANDMARK_PROJECTS} variant="landmark" />
        </div>
      </div>
    </section>
  );
}
