"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { slugify } from "@/lib/utils";
import type { ActionResult, Project, ProjectCategory } from "@/types";

export async function getProjects(category?: ProjectCategory): Promise<Project[]> {
  const supabase = await createClient();
  let query = supabase
    .from("projects")
    .select("*")
    .order("created_at", { ascending: false });

  if (category) {
    query = query.eq("category", category);
  }

  const { data, error } = await query;
  if (error) {
    console.error("getProjects error:", error);
    return [];
  }
  return data as Project[];
}

export async function getFeaturedProjects(): Promise<Project[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("featured", true)
    .order("created_at", { ascending: false })
    .limit(3);

  if (error) return [];
  return data as Project[];
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error) return null;
  return data as Project;
}

export async function createProject(formData: FormData): Promise<ActionResult> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { success: false, error: "Unauthorized" };

  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const long_description = formData.get("long_description") as string;
  const category = formData.get("category") as ProjectCategory;
  const tech_stack = (formData.get("tech_stack") as string)
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
  const live_url = formData.get("live_url") as string;
  const github_url = formData.get("github_url") as string;
  const featured = formData.get("featured") === "true";
  const slug = slugify(title);

  const { error } = await supabase.from("projects").insert({
    title,
    slug,
    description,
    long_description,
    category,
    tech_stack,
    live_url: live_url || null,
    github_url: github_url || null,
    featured,
  });

  if (error) return { success: false, error: error.message };

  revalidatePath("/projects");
  revalidatePath("/admin/projects");
  return { success: true };
}

export async function updateProject(
  id: string,
  formData: FormData
): Promise<ActionResult> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { success: false, error: "Unauthorized" };

  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const long_description = formData.get("long_description") as string;
  const category = formData.get("category") as ProjectCategory;
  const tech_stack = (formData.get("tech_stack") as string)
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
  const live_url = formData.get("live_url") as string;
  const github_url = formData.get("github_url") as string;
  const featured = formData.get("featured") === "true";

  const { error } = await supabase
    .from("projects")
    .update({
      title,
      slug: slugify(title),
      description,
      long_description,
      category,
      tech_stack,
      live_url: live_url || null,
      github_url: github_url || null,
      featured,
    })
    .eq("id", id);

  if (error) return { success: false, error: error.message };

  revalidatePath("/projects");
  revalidatePath("/admin/projects");
  return { success: true };
}

export async function deleteProject(id: string): Promise<ActionResult> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { success: false, error: "Unauthorized" };

  const { error } = await supabase.from("projects").delete().eq("id", id);
  if (error) return { success: false, error: error.message };

  revalidatePath("/projects");
  revalidatePath("/admin/projects");
  return { success: true };
}

export async function getMessages() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("messages")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) return [];
  return data;
}

export async function markMessageRead(
  id: string,
  read: boolean
): Promise<ActionResult> {
  const supabase = await createClient();
  const { error } = await supabase
    .from("messages")
    .update({ read })
    .eq("id", id);

  if (error) return { success: false, error: error.message };
  revalidatePath("/admin/messages");
  return { success: true };
}

export async function deleteMessage(id: string): Promise<ActionResult> {
  const supabase = await createClient();
  const { error } = await supabase.from("messages").delete().eq("id", id);
  if (error) return { success: false, error: error.message };
  revalidatePath("/admin/messages");
  return { success: true };
}
