import { SOCIAL_LINKS } from "@/lib/data";
import { Code2, Github, Linkedin, Mail } from "lucide-react";
import { Navbar } from "./Navbar";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined"
      ? encodeURIComponent(window.location.hostname)
      : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`;

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1">{children}</main>
      <footer className="bg-card border-t border-border">
        <div className="container mx-auto px-4 sm:px-6 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Brand */}
            <div className="flex flex-col items-center md:items-start gap-1">
              <span className="font-display font-bold text-foreground tracking-wide">
                DATA<span className="text-accent">ENG</span>
              </span>
              <p className="text-xs text-muted-foreground">
                Building Scalable Pipelines & Turning Data into Insights
              </p>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-4">
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-muted-foreground hover:text-accent transition-smooth p-2 rounded-md hover:bg-muted/60"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-muted-foreground hover:text-accent transition-smooth p-2 rounded-md hover:bg-muted/60"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={SOCIAL_LINKS.email}
                aria-label="Email"
                className="text-muted-foreground hover:text-accent transition-smooth p-2 rounded-md hover:bg-muted/60"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={SOCIAL_LINKS.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode"
                className="text-muted-foreground hover:text-accent transition-smooth p-2 rounded-md hover:bg-muted/60"
              >
                <Code2 className="w-4 h-4" />
              </a>
            </div>

            {/* Branding */}
            <p className="text-xs text-muted-foreground text-center md:text-right">
              © {year}. Built with love using{" "}
              <a
                href={caffeineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline transition-smooth"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
