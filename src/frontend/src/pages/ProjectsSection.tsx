import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { PROJECTS } from "@/lib/data";
import type { Project } from "@/lib/types";
import { ArrowRight, Github } from "lucide-react";

function PipelineFlowBadge({ architecture }: { architecture: string }) {
  const steps = architecture.split("→").map((s) => s.trim());
  return (
    <div className="flex flex-wrap items-center gap-1 text-xs font-mono text-muted-foreground overflow-hidden">
      {steps.map((step, idx) => (
        <span key={step} className="flex items-center gap-1">
          <span className="px-2 py-0.5 bg-muted rounded text-muted-foreground border border-border whitespace-nowrap">
            {step}
          </span>
          {idx < steps.length - 1 && (
            <ArrowRight className="w-2.5 h-2.5 text-accent flex-shrink-0" />
          )}
        </span>
      ))}
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article
      data-ocid={`project-${project.id}`}
      className="bg-card border border-border rounded-xl overflow-hidden shadow-subtle hover:shadow-elevated hover:-translate-y-1 transition-smooth group flex flex-col"
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      {/* Card accent stripe */}
      <div className="h-1 w-full bg-accent/70 group-hover:bg-accent transition-smooth" />

      {/* Image */}
      <div className="relative h-44 overflow-hidden bg-muted">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500"
        />
        {project.featured && (
          <span className="absolute top-3 right-3 px-2 py-0.5 bg-accent text-accent-foreground text-xs font-mono font-semibold rounded-full">
            Featured
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col gap-4 flex-1">
        <div>
          <h3 className="font-display font-bold text-lg text-foreground mb-1.5 leading-tight">
            {project.title}
          </h3>
          <p className="text-sm text-muted-foreground font-body leading-relaxed line-clamp-3">
            {project.description}
          </p>
        </div>

        {/* Architecture flow */}
        <div>
          <p className="text-xs text-accent font-mono uppercase tracking-widest mb-2">
            Pipeline
          </p>
          <PipelineFlowBadge architecture={project.architecture} />
        </div>

        {/* Impact */}
        <div className="p-3 rounded-lg bg-muted/50 border border-border">
          <p className="text-xs font-mono text-accent uppercase tracking-widest mb-1">
            Impact
          </p>
          <p className="text-xs text-muted-foreground font-body leading-relaxed">
            {project.impact}
          </p>
        </div>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <Badge
              key={tech}
              variant="secondary"
              className="font-mono text-xs bg-muted text-muted-foreground"
            >
              {tech}
            </Badge>
          ))}
        </div>

        {/* Footer */}
        {project.githubUrl && (
          <div className="mt-auto pt-2 border-t border-border">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-accent transition-smooth"
            >
              <Github className="w-3.5 h-3.5" />
              View on GitHub
            </a>
          </div>
        )}
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();

  return (
    <section id="projects" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        <div
          ref={ref}
          className={`transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="text-center mb-14">
            <span className="text-accent font-mono text-xs uppercase tracking-widest font-medium mb-3 block">
              Projects
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground">
              What I've Built
            </h2>
            <p className="text-muted-foreground font-body mt-4 max-w-xl mx-auto">
              Production-grade data systems solving real-world problems at
              scale.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROJECTS.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>

          <div className="text-center mt-10">
            <Button
              type="button"
              variant="outline"
              className="font-body font-semibold border-border hover:border-accent hover:text-accent transition-smooth"
              onClick={() =>
                window.open(
                  PROJECTS[0].githubUrl ?? "https://github.com",
                  "_blank",
                )
              }
            >
              <Github className="mr-2 w-4 h-4" />
              See All on GitHub
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
