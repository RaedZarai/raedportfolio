"use client";

import { useRouter, usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import type { ProjectCategory } from "@/types";

const filters: { label: string; value: ProjectCategory | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Web", value: "web" },
  { label: "Mobile", value: "mobile" },
  { label: "AI", value: "ai" },
  { label: "Other", value: "other" },
];

interface ProjectsFilterProps {
  activeCategory?: ProjectCategory;
}

export function ProjectsFilter({ activeCategory }: ProjectsFilterProps) {
  const router = useRouter();
  const pathname = usePathname();

  function handleFilter(value: ProjectCategory | "all") {
    const params = new URLSearchParams();
    if (value !== "all") {
      params.set("category", value);
    }
    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname);
  }

  return (
    <div className="flex flex-wrap gap-2">
      {filters.map((filter) => {
        const isActive =
          filter.value === "all"
            ? !activeCategory
            : activeCategory === filter.value;

        return (
          <Button
            key={filter.value}
            variant={isActive ? "gradient" : "outline"}
            size="sm"
            onClick={() => handleFilter(filter.value)}
          >
            {filter.label}
          </Button>
        );
      })}
    </div>
  );
}
