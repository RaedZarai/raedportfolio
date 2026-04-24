import type { Metadata } from "next";
import { Mail, MapPin, Clock } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons/brand-icons";
import { ContactForm } from "@/components/contact-form";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch — I'm available for freelance work and collaborations.",
};

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "hello@raaed.dev",
    href: "mailto:hello@raaed.dev",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Available Worldwide",
    href: null,
  },
  {
    icon: Clock,
    label: "Response Time",
    value: "Within 24 hours",
    href: null,
  },
];

const socials = [
  { icon: GithubIcon, label: "GitHub", href: "https://github.com" },
  { icon: LinkedinIcon, label: "LinkedIn", href: "https://linkedin.com" },
];

export default function ContactPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      <div className="mb-12">
        <p className="text-sm font-medium text-indigo-400 tracking-widest uppercase mb-3">
          Get In Touch
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
          Let&apos;s work together
        </h1>
        <p className="text-muted-foreground text-lg max-w-xl">
          Have a project in mind or just want to chat? Send me a message and
          I&apos;ll get back to you as soon as possible.
        </p>
      </div>

      <div className="grid lg:grid-cols-[1fr_1.5fr] gap-12">
        {/* Info */}
        <div className="flex flex-col gap-8">
          <div>
            <h2 className="font-semibold mb-4">Contact Information</h2>
            <div className="flex flex-col gap-4">
              {contactInfo.map((info) => {
                const Icon = info.icon;
                return (
                  <div key={info.label} className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-indigo-400" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-0.5">
                        {info.label}
                      </p>
                      {info.href ? (
                        <a
                          href={info.href}
                          className="text-sm font-medium hover:text-indigo-400 transition-colors"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-sm font-medium">{info.value}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <Separator />

          <div>
            <h2 className="font-semibold mb-4">Social Links</h2>
            <div className="flex gap-3">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-border hover:border-indigo-500/40 hover:bg-indigo-500/5 text-sm font-medium transition-all"
                  >
                    <Icon className="w-4 h-4" />
                    {social.label}
                  </a>
                );
              })}
            </div>
          </div>

          <Separator />

          <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/5 p-5">
            <p className="text-sm text-muted-foreground leading-relaxed">
              <span className="text-foreground font-medium">
                Open to opportunities
              </span>{" "}
              — I&apos;m currently available for freelance projects, contract
              work, and full-time positions. Let&apos;s build something great
              together.
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="bg-card border border-border rounded-2xl p-8">
          <h2 className="font-semibold text-lg mb-6">Send a Message</h2>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
