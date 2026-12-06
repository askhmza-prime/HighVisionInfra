import ProjectCard from "./ProjectCard";

interface Project {
  id: string;
  title: string;
  slug: string;
  location: string;
  price?: string;
  image: string;
  type: string;
  href?: string;
  featured?: boolean;
}

interface ProjectGridProps {
  projects: Project[];
  featuredOnly?: boolean;
  variant?: "default" | "landmark";
}

export default function ProjectGrid({
  projects,
  featuredOnly = false,
  variant = "default",
}: ProjectGridProps) {
  const displayProjects = featuredOnly
    ? projects.filter((project) => project.featured)
    : projects;

  return (
    <div
      className={
        variant === "landmark"
          ? "grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          : "grid gap-8 sm:grid-cols-2 xl:grid-cols-3"
      }
    >
      {displayProjects.map((project) => (
        <ProjectCard
          key={project.id}
          title={project.title}
          slug={project.slug}
          location={project.location}
          price={project.price}
          image={project.image}
          type={project.type}
          href={project.href}
          variant={variant}
        />
      ))}
    </div>
  );
}
