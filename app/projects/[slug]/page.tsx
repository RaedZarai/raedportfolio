import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowLeft, ExternalLink, Calendar } from "lucide-react";
import { GithubIcon } from "@/components/icons/brand-icons";
import { getProjectBySlug } from "@/actions/projects";
import { createPublicClient } from "@/lib/supabase/public";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { formatDate } from "@/lib/utils";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  if (!url.startsWith("http")) return [];
  const supabase = createPublicClient();
  const { data } = await supabase.from("projects").select("slug");
  return (data ?? []).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      {/* Back */}
      <Button asChild variant="ghost" className="mb-8 -ml-2 group">
        <Link href="/projects">
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          All Projects
        </Link>
      </Button>

      {/* Header */}
      <div className="mb-10">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <Badge variant="gradient" className="capitalize">
            {project.category}
          </Badge>
          {project.featured && (
            <Badge variant="secondary">⭐ Featured</Badge>
          )}
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Calendar className="w-3.5 h-3.5" />
            {formatDate(project.created_at)}
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
          {project.title}
        </h1>
        <p className="text-xl text-muted-foreground leading-relaxed">
          {project.description}
        </p>
      </div>

      {/* Hero image */}
      {project.image_url && (
        <div className="relative aspect-video rounded-2xl overflow-hidden border border-border mb-10 bg-card">
          <Image
            src={project.image_url}
            alt={project.title}
            fill
            className="object-cover"
            priority
          />
        </div>
      )}

      {/* Action links */}
      <div className="flex gap-3 mb-10">
        {project.live_url && (
          <Button asChild variant="gradient">
            <a href={project.live_url} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="w-4 h-4" />
              Live Demo
            </a>
          </Button>
        )}
        {project.github_url && (
          <Button asChild variant="outline">
            <a href={project.github_url} target="_blank" rel="noopener noreferrer">
              <GithubIcon className="w-4 h-4" />
              View Code
            </a>
          </Button>
        )}
      </div>

      <Separator className="mb-10" />

      {/* Tech Stack */}
      <section className="mb-10">
        <h2 className="text-lg font-semibold mb-4">Tech Stack</h2>
        <div className="flex flex-wrap gap-2">
          {project.tech_stack.map((tech) => (
            <Badge key={tech} variant="secondary" className="text-sm px-3 py-1">
              {tech}
            </Badge>
          ))}
        </div>
      </section>

      {/* Description */}
      {project.long_description && (
        <>
          <Separator className="mb-10" />
          <section className="mb-10">
            <h2 className="text-lg font-semibold mb-4">About this project</h2>
            <div className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
              {project.long_description}
            </div>
          </section>
        </>
      )}

      {/* Gallery */}
      {project.gallery_images.length > 0 && (
        <>
          <Separator className="mb-10" />
          <section>
            <h2 className="text-lg font-semibold mb-4">Screenshots</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {project.gallery_images.map((img, i) => (
                <div
                  key={i}
                  className="relative aspect-video rounded-xl overflow-hidden border border-border bg-card"
                >
                  <Image
                    src={img}
                    alt={`${project.title} screenshot ${i + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
