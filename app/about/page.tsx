"use client";

import { motion } from "framer-motion";
import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent } from "@/components/ui/card";

const skills = [
  { category: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"] },
  { category: "Backend", items: ["Node.js", "Python", "FastAPI", "Express", "REST APIs"] },
  { category: "Database", items: ["PostgreSQL", "MySQL", "Supabase", "Redis", "MongoDB"] },
  { category: "DevOps & Tools", items: ["Docker", "Git", "Vercel", "GitHub Actions", "Linux"] },
];

const timeline = [
  {
    year: "2024 — Present",
    title: "Senior Full Stack Developer",
    company: "Freelance",
    description:
      "Building custom web applications for clients worldwide, specializing in Next.js and Python backends.",
  },
  {
    year: "2022 — 2024",
    title: "Full Stack Developer",
    company: "Tech Startup",
    description:
      "Led the development of a SaaS platform serving 10,000+ users. Built real-time features, payment integrations, and admin dashboards.",
  },
  {
    year: "2021 — 2022",
    title: "Junior Web Developer",
    company: "Digital Agency",
    description:
      "Developed responsive websites and e-commerce solutions for local businesses.",
  },
  {
    year: "2020 — 2021",
    title: "CS Graduate",
    company: "University",
    description:
      "Graduated with a degree in Computer Science. Built personal projects in React and Python.",
  },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  },
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <p className="text-sm font-medium text-indigo-400 tracking-widest uppercase mb-3">
          About Me
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
          Passionate about building
          <br />
          <span className="gradient-text">great software</span>
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
          I&apos;m a Full Stack Developer with 3+ years of experience building
          web applications. I love working with modern technologies and
          translating complex requirements into clean, maintainable code.
          When I&apos;m not coding, I&apos;m exploring new frameworks,
          contributing to open source, or writing about tech.
        </p>
      </motion.div>

      <Separator className="mb-16" />

      {/* Skills */}
      <motion.section
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        className="mb-16"
      >
        <motion.h2 variants={item} className="text-2xl font-bold mb-8">
          Skills & Technologies
        </motion.h2>
        <div className="grid sm:grid-cols-2 gap-6">
          {skills.map((group) => (
            <motion.div key={group.category} variants={item}>
              <Card className="h-full hover:border-indigo-500/30 transition-colors">
                <CardContent className="pt-5">
                  <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide mb-3">
                    {group.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-sm">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <Separator className="mb-16" />

      {/* Timeline */}
      <motion.section
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
      >
        <motion.h2 variants={item} className="text-2xl font-bold mb-8">
          Experience
        </motion.h2>
        <div className="relative">
          {/* Line */}
          <div className="absolute left-0 top-2 bottom-2 w-[2px] bg-gradient-to-b from-indigo-500 via-purple-500 to-transparent ml-1 hidden sm:block" />

          <div className="flex flex-col gap-8">
            {timeline.map((entry, i) => (
              <motion.div
                key={i}
                variants={item}
                className="sm:pl-10 relative"
              >
                {/* Dot */}
                <div className="hidden sm:block absolute left-0 top-2 w-3 h-3 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 ring-4 ring-background" />

                <span className="text-xs font-medium text-indigo-400 tracking-wide">
                  {entry.year}
                </span>
                <h3 className="font-semibold text-lg mt-1">{entry.title}</h3>
                <p className="text-sm text-muted-foreground mb-2">
                  {entry.company}
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {entry.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>
    </div>
  );
}
