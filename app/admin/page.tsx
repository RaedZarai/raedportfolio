import { FolderKanban, MessageSquare, Star, Clock } from "lucide-react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";

export default async function AdminDashboard() {
  const supabase = await createClient();

  const [projectsRes, messagesRes] = await Promise.all([
    supabase.from("projects").select("id, title, featured, created_at, category"),
    supabase
      .from("messages")
      .select("id, name, email, read, created_at")
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  const projects = projectsRes.data ?? [];
  const messages = messagesRes.data ?? [];
  const unreadCount = messages.filter((m) => !m.read).length;
  const featuredCount = projects.filter((p) => p.featured).length;

  const stats = [
    {
      label: "Total Projects",
      value: projects.length,
      icon: FolderKanban,
      href: "/admin/projects",
      color: "text-indigo-400",
      bg: "bg-indigo-500/10 border-indigo-500/20",
    },
    {
      label: "Featured",
      value: featuredCount,
      icon: Star,
      href: "/admin/projects",
      color: "text-amber-400",
      bg: "bg-amber-500/10 border-amber-500/20",
    },
    {
      label: "Messages",
      value: messages.length,
      icon: MessageSquare,
      href: "/admin/messages",
      color: "text-purple-400",
      bg: "bg-purple-500/10 border-purple-500/20",
    },
    {
      label: "Unread",
      value: unreadCount,
      icon: Clock,
      href: "/admin/messages",
      color: "text-green-400",
      bg: "bg-green-500/10 border-green-500/20",
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Manage your portfolio content
        </p>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link key={stat.label} href={stat.href}>
              <Card className="hover:border-indigo-500/30 transition-colors cursor-pointer">
                <CardContent className="pt-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-muted-foreground">
                      {stat.label}
                    </span>
                    <div
                      className={`w-8 h-8 rounded-lg border flex items-center justify-center ${stat.bg}`}
                    >
                      <Icon className={`w-4 h-4 ${stat.color}`} />
                    </div>
                  </div>
                  <span className="text-3xl font-bold">{stat.value}</span>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Messages */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <CardTitle className="text-base">Recent Messages</CardTitle>
            <Button asChild variant="ghost" size="sm">
              <Link href="/admin/messages">View all</Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {messages.length === 0 ? (
              <p className="text-sm text-muted-foreground py-4 text-center">
                No messages yet
              </p>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className="flex items-start justify-between gap-3 p-3 rounded-lg bg-muted/50"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <p className="text-sm font-medium truncate">{msg.name}</p>
                      {!msg.read && (
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0" />
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground truncate">
                      {msg.email}
                    </p>
                  </div>
                  <p className="text-xs text-muted-foreground shrink-0">
                    {formatDate(msg.created_at)}
                  </p>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        {/* Recent Projects */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <CardTitle className="text-base">Projects</CardTitle>
            <Button asChild variant="ghost" size="sm">
              <Link href="/admin/projects">Manage</Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {projects.length === 0 ? (
              <p className="text-sm text-muted-foreground py-4 text-center">
                No projects yet
              </p>
            ) : (
              projects.slice(0, 5).map((project) => (
                <div
                  key={project.id}
                  className="flex items-center justify-between gap-3 p-3 rounded-lg bg-muted/50"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">
                      {project.title}
                    </p>
                    <p className="text-xs text-muted-foreground capitalize">
                      {project.category}
                    </p>
                  </div>
                  {project.featured && (
                    <Badge variant="secondary" className="shrink-0 text-xs">
                      ⭐ Featured
                    </Badge>
                  )}
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
