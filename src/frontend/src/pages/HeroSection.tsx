import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SOCIAL_LINKS } from "@/lib/data";
import { ArrowDown, Download, Github, Linkedin, Mail } from "lucide-react";

const QUICK_TAGS = ["PySpark", "Apache Kafka", "Airflow", "AWS", "Power BI"];

export function HeroSection() {
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background"
    >
      {/* Background image with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/generated/hero-data-pipeline.dim_1400x700.jpg"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover opacity-20 dark:opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
      </div>

      {/* Decorative grid */}
      <div
        className="absolute inset-0 z-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(oklch(var(--accent)) 1px, transparent 1px), linear-gradient(90deg, oklch(var(--accent)) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 py-32 text-center">
        <div className="fade-in">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent text-xs font-mono font-medium mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            Available for new opportunities
          </span>
        </div>

        <h1 className="fade-in-delay-1 font-display font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-foreground leading-[1.08] tracking-tight text-balance mb-6">
          Building Scalable
          <br />
          <span className="text-accent">Data Pipelines</span>
          <br />
          &amp; Turning Data
          <br />
          into Insights
        </h1>

        <p className="fade-in-delay-2 font-body text-muted-foreground text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-8 text-balance leading-relaxed">
          Data Engineer at{" "}
          <strong className="text-foreground font-semibold">Infosys</strong> —
          designing and optimizing distributed data architectures for
          performance, scalability, and real-world business impact.
        </p>

        {/* Tech tags */}
        <div className="fade-in-delay-2 flex flex-wrap justify-center gap-2 mb-10">
          {QUICK_TAGS.map((tag) => (
            <Badge
              key={tag}
              variant="secondary"
              className="font-mono text-xs bg-muted/80 text-muted-foreground border-border"
            >
              {tag}
            </Badge>
          ))}
        </div>

        {/* CTAs */}
        <div className="fade-in-delay-3 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button
            data-ocid="hero-view-work"
            type="button"
            size="lg"
            onClick={scrollToProjects}
            className="bg-accent text-accent-foreground hover:bg-accent/90 font-body font-semibold transition-smooth shadow-elevated px-8"
          >
            View My Work
            <ArrowDown className="ml-2 w-4 h-4" />
          </Button>
          <Button
            data-ocid="hero-download-cv"
            type="button"
            size="lg"
            variant="outline"
            onClick={() => window.open("/resume.pdf", "_blank")}
            className="font-body font-semibold transition-smooth border-border hover:border-accent hover:text-accent"
          >
            <Download className="mr-2 w-4 h-4" />
            Download CV
          </Button>
        </div>

        {/* Social links */}
        <div className="fade-in-delay-3 flex items-center justify-center gap-4 mt-8">
          {[
            { href: SOCIAL_LINKS.github, icon: Github, label: "GitHub" },
            { href: SOCIAL_LINKS.linkedin, icon: Linkedin, label: "LinkedIn" },
            { href: SOCIAL_LINKS.email, icon: Mail, label: "Email" },
          ].map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={label}
              className="p-2.5 rounded-full border border-border text-muted-foreground hover:text-accent hover:border-accent transition-smooth"
            >
              <Icon className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 text-muted-foreground">
        <span className="text-xs font-mono uppercase tracking-widest opacity-60">
          Scroll
        </span>
        <div className="w-px h-10 bg-gradient-to-b from-muted-foreground/60 to-transparent" />
      </div>
    </section>
  );
}
