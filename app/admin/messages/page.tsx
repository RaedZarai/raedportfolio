"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { Trash2, Mail, MailOpen, Loader2 } from "lucide-react";
import useSWR from "swr";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getMessages, markMessageRead, deleteMessage } from "@/actions/projects";
import { formatDate } from "@/lib/utils";
import type { Message } from "@/types";

export default function AdminMessagesPage() {
  const [isPending, startTransition] = useTransition();
  const { data: messages = [], mutate } = useSWR("admin-messages", () =>
    getMessages()
  );

  function handleMarkRead(id: string, read: boolean) {
    startTransition(async () => {
      const result = await markMessageRead(id, read);
      if (result.success) {
        mutate();
      } else {
        toast.error("Failed to update message.");
      }
    });
  }

  function handleDelete(id: string) {
    startTransition(async () => {
      const result = await deleteMessage(id);
      if (result.success) {
        toast.success("Message deleted.");
        mutate();
      } else {
        toast.error("Failed to delete message.");
      }
    });
  }

  const unreadCount = (messages as Message[]).filter((m) => !m.read).length;

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">Messages</h1>
          <p className="text-muted-foreground mt-1">
            {messages.length} total · {unreadCount} unread
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {(messages as Message[]).map((msg) => (
          <div
            key={msg.id}
            className={`p-5 rounded-xl border transition-colors ${
              msg.read
                ? "border-border bg-card"
                : "border-indigo-500/30 bg-indigo-500/5"
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="font-semibold">{msg.name}</span>
                  {!msg.read && (
                    <Badge variant="gradient" className="text-xs">New</Badge>
                  )}
                  <span className="text-xs text-muted-foreground">
                    {formatDate(msg.created_at)}
                  </span>
                </div>
                <a
                  href={`mailto:${msg.email}`}
                  className="text-sm text-indigo-400 hover:underline block mb-3"
                >
                  {msg.email}
                </a>
                <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap">
                  {msg.message}
                </p>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleMarkRead(msg.id, !msg.read)}
                  disabled={isPending}
                  title={msg.read ? "Mark unread" : "Mark read"}
                  className="h-8 w-8 text-muted-foreground hover:text-foreground"
                >
                  {msg.read ? (
                    <Mail className="w-4 h-4" />
                  ) : (
                    <MailOpen className="w-4 h-4" />
                  )}
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleDelete(msg.id)}
                  disabled={isPending}
                  className="h-8 w-8 text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        ))}

        {messages.length === 0 && (
          <div className="text-center py-16 text-muted-foreground">
            No messages yet.
          </div>
        )}
      </div>
    </div>
  );
}
