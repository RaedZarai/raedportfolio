import type { Metadata } from "next";
import { Suspense } from "react";
import { getProjects } from "@/actions/projects";
import { ProjectCard } from "@/components/project-card";
import { ProjectsFilter } from "@/components/projects-filter";
import { Skeleton } from "@/components/ui/skeleton";
import type { ProjectCategory } from "@/types";

export const metadata: Metadata = {
  title: "Projects",
  description: "A collection of my work — web apps, mobile apps, and AI projects.",
};

interface Props {
  searchParams: Promise<{ category?: string }>;
}

async function ProjectsList({ category }: { category?: ProjectCategory }) {
  const projects = await getProjects(category);

  if (projects.length === 0) {
    return (
      <div className="text-center py-24">
        <p className="text-4xl mb-4">🔍</p>
        <p className="text-muted-foreground">No projects found in this category.</p>
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((project, i) => (
        <ProjectCard key={project.id} project={project} index={i} />
      ))}
    </div>
  );
}

export default async function ProjectsPage({ searchParams }: Props) {
  const { category } = await searchParams;
  const validCategories: ProjectCategory[] = ["web", "mobile", "ai", "other"];
  const activeCategory =
    category && validCategories.includes(category as ProjectCategory)
      ? (category as ProjectCategory)
      : undefined;

  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      <div className="mb-12">
        <p className="text-sm font-medium text-indigo-400 tracking-widest uppercase mb-3">
          My Work
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
          All Projects
        </h1>
        <p className="text-muted-foreground text-lg max-w-xl">
          A collection of projects I&apos;ve built — from web applications to
          mobile apps and AI tools.
        </p>
      </div>

      <ProjectsFilter activeCategory={activeCategory} />

      <Suspense
        fallback={
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {[...Array(6)].map((_, i) => (
              <Skeleton key={i} className="h-80 rounded-xl" />
            ))}
          </div>
        }
      >
        <div className="mt-8">
          <ProjectsList category={activeCategory} />
        </div>
      </Suspense>
    </div>
  );
}
