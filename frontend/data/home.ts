import {
  PROJECTS_DATA,
  FEATURED_PROJECTS,
} from "./projects";

/* Home page: design content */

export interface LandmarkProject {
  id: string;
  slug: string;
  title: string;
  type: string;
  location: string;
  image: string;
  href: string;
}

export const LANDMARK_PROJECTS: LandmarkProject[] =
  PROJECTS_DATA.map((project) => ({
    id: project.id,
    slug: project.slug,
    title: project.title,
    type: project.type,
    location: project.location,
    image: project.image,
    href: `/projects/${project.slug}`,
  }));

const featured = FEATURED_PROJECTS[0];

export const FEATURED_PROJECT = featured
  ? {
      title: featured.title,
      location: featured.location,
      image: featured.coverImage,
      href: `/projects/${featured.slug}`,
      stats: [
        {
          value: featured.sqYardsRange,
          label: "Plot Sizes",
        },
        {
          value: featured.startingPrice,
          label: "Starting Price",
        },
        {
          value: featured.bankLoanAvailable ? "Available" : "Contact Us",
          label: "Bank Loan",
        },
      ],
    }
  : null;
