"use client";

import { motion } from "framer-motion";

const techs = [
  { name: "Next.js", icon: "⬛" },
  { name: "React", icon: "⚛️" },
  { name: "TypeScript", icon: "🔷" },
  { name: "Python", icon: "🐍" },
  { name: "Tailwind CSS", icon: "💨" },
  { name: "Supabase", icon: "⚡" },
  { name: "PostgreSQL", icon: "🐘" },
  { name: "Docker", icon: "🐳" },
  { name: "Node.js", icon: "🟩" },
  { name: "Git", icon: "🔀" },
];

export function TechStack() {
  return (
    <section className="py-20 border-y border-border overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 mb-10 text-center">
        <p className="text-sm font-medium text-muted-foreground tracking-widest uppercase">
          Technologies I work with
        </p>
      </div>

      {/* Marquee */}
      <div className="relative flex overflow-x-hidden">
        <motion.div
          className="flex gap-8 whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 20, ease: "linear", repeat: Infinity }}
        >
          {[...techs, ...techs].map((tech, i) => (
            <div
              key={i}
              className="flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-border bg-card/50 text-sm font-medium text-muted-foreground hover:text-foreground hover:border-indigo-500/40 transition-colors shrink-0"
            >
              <span>{tech.icon}</span>
              {tech.name}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
