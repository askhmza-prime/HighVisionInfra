
/* =====================================================
   PROJECT DATABASE
===================================================== */

export interface Project {
  id: string;
  slug: string;

  title: string;
  description: string;
  location: string;

  type: string;
  image: string;
  coverImage: string;

  price: string;
  startingPrice: string;
  pricePerSqYd?: string;

  sqYardsRange: string;

  approvalStatus: string;
  bankLoanAvailable: boolean;

  highlights: string[];

  featured?: boolean;
}

/* =====================================================
   PROJECT DATA
===================================================== */

export const PROJECTS_DATA: Project[] = [
  {
    id: "signature-residency",
    slug: "signature-residency",
    title: "Signature Residency",
    description:
      "A thoughtfully planned residential development designed for comfortable living, modern infrastructure and long-term investment potential.",
    location: "Moradabad, Uttar Pradesh",
    type: "Residential Plots",
    image: "/images/hero/hero-banner.jpg",
    coverImage: "/images/hero/hero-banner.jpg",
    price: "₹15.95 Lakh",
    startingPrice: "₹15.95 Lakh",
    pricePerSqYd: "Contact for current pricing",
    sqYardsRange: "100–300 Sq. Yards",
    approvalStatus: "Verified Project",
    bankLoanAvailable: true,
    highlights: [
      "Planned residential community",
      "Strategic location",
      "Modern infrastructure",
      "Investment potential",
    ],
    featured: true,
  },

  {
    id: "gulab-enclave",
    slug: "gulab-enclave",
    title: "Gulab Enclave",
    description:
      "A premium plotted development created for families looking for comfortable surroundings and future growth potential.",
    location: "Moradabad, Uttar Pradesh",
    type: "Residential Plots",
    image: "/images/hero/hero-banner.jpg",
    coverImage: "/images/hero/hero-banner.jpg",
    price: "₹12.50 Lakh",
    startingPrice: "₹12.50 Lakh",
    pricePerSqYd: "Contact for current pricing",
    sqYardsRange: "100–250 Sq. Yards",
    approvalStatus: "Verified Project",
    bankLoanAvailable: true,
    highlights: [
      "Family-friendly environment",
      "Well-planned layout",
      "Multiple plot sizes",
      "Long-term investment potential",
    ],
    featured: true,
  },

  {
    id: "high-vision-greens",
    slug: "high-vision-greens",
    title: "High Vision Greens",
    description:
      "A premium plotted development focused on spacious layouts, accessibility and thoughtful community planning.",
    location: "Moradabad, Uttar Pradesh",
    type: "Premium Plots",
    image: "/images/hero/hero-banner.jpg",
    coverImage: "/images/hero/hero-banner.jpg",
    price: "₹10.95 Lakh",
    startingPrice: "₹10.95 Lakh",
    pricePerSqYd: "Contact for current pricing",
    sqYardsRange: "80–300 Sq. Yards",
    approvalStatus: "Verified Project",
    bankLoanAvailable: false,
    highlights: [
      "Spacious plots",
      "Planned infrastructure",
      "Multiple plot sizes",
      "Accessible location",
    ],
    featured: true,
  },
];

/* =====================================================
   PROJECT HELPERS
===================================================== */

export const FEATURED_PROJECTS = PROJECTS_DATA.filter(
  (project) => project.featured === true
);

export const getProjectBySlug = (
  slug: string
): Project | undefined =>
  PROJECTS_DATA.find((project) => project.slug === slug);

/* =====================================================
   HOMEPAGE PROJECTS
===================================================== */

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

/* =====================================================
   FEATURED HOMEPAGE PROJECT
===================================================== */

const featured =
  FEATURED_PROJECTS[0] ?? PROJECTS_DATA[0];

if (!featured) {
  throw new Error(
    "No projects available. Check PROJECTS_DATA."
  );
}

export const FEATURED_PROJECT = {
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
      value: featured.bankLoanAvailable
        ? "Available"
        : "Contact Us",
      label: "Bank Loan",
    },
  ],
} as const;

export default PROJECTS_DATA;
