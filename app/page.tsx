import { Suspense } from "react";
import { HeroSection } from "@/components/sections/hero";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { TechStack } from "@/components/sections/tech-stack";
import { Skeleton } from "@/components/ui/skeleton";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TechStack />
      <Suspense
        fallback={
          <section className="py-24 px-6">
            <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
              {[...Array(3)].map((_, i) => (
                <Skeleton key={i} className="h-80 rounded-2xl" />
              ))}
            </div>
          </section>
        }
      >
        <FeaturedProjects />
      </Suspense>
    </>
  );
}
