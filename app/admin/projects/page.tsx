"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Plus, Pencil, Trash2, ExternalLink, Loader2 } from "lucide-react";
import { GithubIcon } from "@/components/icons/brand-icons";
import useSWR from "swr";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  createProject,
  updateProject,
  deleteProject,
  getProjects,
} from "@/actions/projects";
import type { Project, ProjectCategory } from "@/types";

type FormState = {
  title: string;
  description: string;
  long_description: string;
  category: ProjectCategory;
  tech_stack: string;
  live_url: string;
  github_url: string;
  featured: boolean;
};

const defaultForm: FormState = {
  title: "",
  description: "",
  long_description: "",
  category: "web",
  tech_stack: "",
  live_url: "",
  github_url: "",
  featured: false,
};

export default function AdminProjectsPage() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [form, setForm] = useState<FormState>(defaultForm);
  const [isPending, startTransition] = useTransition();
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const { data: projects = [], mutate } = useSWR("admin-projects", () =>
    getProjects()
  );

  function openCreate() {
    setEditingProject(null);
    setForm(defaultForm);
    setDialogOpen(true);
  }

  function openEdit(project: Project) {
    setEditingProject(project);
    setForm({
      title: project.title,
      description: project.description,
      long_description: project.long_description ?? "",
      category: project.category,
      tech_stack: project.tech_stack.join(", "),
      live_url: project.live_url ?? "",
      github_url: project.github_url ?? "",
      featured: project.featured,
    });
    setDialogOpen(true);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const formData = new FormData();
    Object.entries(form).forEach(([k, v]) => formData.set(k, String(v)));

    startTransition(async () => {
      const result = editingProject
        ? await updateProject(editingProject.id, formData)
        : await createProject(formData);

      if (result.success) {
        toast.success(editingProject ? "Project updated!" : "Project created!");
        setDialogOpen(false);
        mutate();
      } else {
        toast.error(result.error ?? "Something went wrong.");
      }
    });
  }

  function handleDelete(id: string) {
    setDeletingId(id);
    startTransition(async () => {
      const result = await deleteProject(id);
      if (result.success) {
        toast.success("Project deleted.");
        mutate();
      } else {
        toast.error(result.error ?? "Failed to delete.");
      }
      setDeletingId(null);
    });
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">Projects</h1>
          <p className="text-muted-foreground mt-1">{projects.length} total</p>
        </div>
        <Button onClick={openCreate} variant="gradient">
          <Plus className="w-4 h-4" />
          Add Project
        </Button>
      </div>

      <div className="space-y-3">
        {projects.map((project) => (
          <div
            key={project.id}
            className="flex items-center gap-4 p-4 rounded-xl border border-border bg-card hover:border-indigo-500/30 transition-colors"
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-medium text-sm truncate">{project.title}</span>
                {project.featured && (
                  <Badge variant="secondary" className="text-xs shrink-0">⭐</Badge>
                )}
                <Badge variant="outline" className="text-xs capitalize shrink-0">
                  {project.category}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground truncate">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-1 mt-2">
                {project.tech_stack.slice(0, 3).map((t) => (
                  <span
                    key={t}
                    className="text-xs bg-muted px-2 py-0.5 rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              {project.live_url && (
                <a
                  href={project.live_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit live demo for ${project.title}`}
                  className="p-2 rounded-lg hover:bg-accent transition-colors text-muted-foreground hover:text-foreground"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
              {project.github_url && (
                <a
                  href={project.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View GitHub repository for ${project.title}`}
                  className="p-2 rounded-lg hover:bg-accent transition-colors text-muted-foreground hover:text-foreground"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
              )}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => openEdit(project)}
                className="h-8 w-8"
              >
                <Pencil className="w-3.5 h-3.5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleDelete(project.id)}
                disabled={deletingId === project.id}
                className="h-8 w-8 text-muted-foreground hover:text-destructive"
              >
                {deletingId === project.id ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Trash2 className="w-3.5 h-3.5" />
                )}
              </Button>
            </div>
          </div>
        ))}

        {projects.length === 0 && (
          <div className="text-center py-16 text-muted-foreground">
            No projects yet. Add your first one!
          </div>
        )}
      </div>

      {/* Create / Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingProject ? "Edit Project" : "Add New Project"}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4 py-2">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title *</Label>
                <Input
                  id="title"
                  value={form.title}
                  onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label>Category *</Label>
                <Select
                  value={form.category}
                  onValueChange={(v) =>
                    setForm((f) => ({ ...f, category: v as ProjectCategory }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="web">Web</SelectItem>
                    <SelectItem value="mobile">Mobile</SelectItem>
                    <SelectItem value="ai">AI</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Short Description *</Label>
              <Input
                id="description"
                value={form.description}
                onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="long_description">Full Description</Label>
              <Textarea
                id="long_description"
                rows={4}
                value={form.long_description}
                onChange={(e) =>
                  setForm((f) => ({ ...f, long_description: e.target.value }))
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="tech_stack">Tech Stack (comma-separated) *</Label>
              <Input
                id="tech_stack"
                placeholder="Next.js, TypeScript, Supabase"
                value={form.tech_stack}
                onChange={(e) => setForm((f) => ({ ...f, tech_stack: e.target.value }))}
                required
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="live_url">Live URL</Label>
                <Input
                  id="live_url"
                  type="url"
                  value={form.live_url}
                  onChange={(e) => setForm((f) => ({ ...f, live_url: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="github_url">GitHub URL</Label>
                <Input
                  id="github_url"
                  type="url"
                  value={form.github_url}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, github_url: e.target.value }))
                  }
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input
                id="featured"
                type="checkbox"
                title="Mark as featured project"
                checked={form.featured}
                onChange={(e) =>
                  setForm((f) => ({ ...f, featured: e.target.checked }))
                }
                className="w-4 h-4 rounded"
              />
              <Label htmlFor="featured">Featured project</Label>
            </div>

            <DialogFooter className="pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" variant="gradient" disabled={isPending}>
                {isPending ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : editingProject ? (
                  "Save Changes"
                ) : (
                  "Create Project"
                )}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
