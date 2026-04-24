import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "sonner";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Raaed — Full Stack Developer",
    template: "%s | Raaed",
  },
  description:
    "Full Stack Developer specializing in Next.js, React, Python and scalable web applications. Building modern digital experiences.",
  keywords: ["Full Stack Developer", "Next.js", "React", "TypeScript", "Web Development"],
  authors: [{ name: "Raaed" }],
  creator: "Raaed",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Raaed — Full Stack Developer",
    description:
      "Full Stack Developer specializing in Next.js, React, Python and scalable web applications.",
    siteName: "Raaed Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Raaed — Full Stack Developer",
    description:
      "Full Stack Developer specializing in Next.js, React, Python and scalable web applications.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <ScrollProgress />
          <Navbar />
          <main className="flex-1 pt-16">{children}</main>
          <Footer />
          <Toaster
            position="bottom-right"
            toastOptions={{
              classNames: {
                toast:
                  "bg-card border-border text-foreground",
                description: "text-muted-foreground",
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
