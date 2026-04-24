export type ProjectCategory = "web" | "mobile" | "ai" | "other";

export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  long_description: string | null;
  tech_stack: string[];
  category: ProjectCategory;
  image_url: string | null;
  gallery_images: string[];
  live_url: string | null;
  github_url: string | null;
  featured: boolean;
  created_at: string;
}

export interface Message {
  id: string;
  name: string;
  email: string;
  message: string;
  read: boolean;
  created_at: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export interface ActionResult {
  success: boolean;
  error?: string;
  data?: unknown;
}
