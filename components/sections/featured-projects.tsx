import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFeaturedProjects } from "@/actions/projects";
import { ProjectCard } from "@/components/project-card";
import { Button } from "@/components/ui/button";

export async function FeaturedProjects() {
  const projects = await getFeaturedProjects();

  if (projects.length === 0) return null;

  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-sm font-medium text-indigo-400 tracking-widest uppercase mb-2">
              Featured Work
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Selected Projects
            </h2>
          </div>
          <Button asChild variant="outline" className="group shrink-0">
            <Link href="/projects">
              All Projects
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
