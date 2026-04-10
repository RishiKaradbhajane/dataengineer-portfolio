import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { SKILL_CATEGORIES } from "@/lib/data";
import type { SkillCategory } from "@/lib/types";
import {
  BarChart3,
  Cloud,
  Code2,
  Database,
  GitBranch,
  Wrench,
} from "lucide-react";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Code2,
  Database,
  GitBranch,
  Cloud,
  BarChart3,
  Wrench,
};

function SkillCard({
  category,
  index,
}: { category: SkillCategory; index: number }) {
  const Icon = ICON_MAP[category.icon] ?? Code2;
  return (
    <div
      className="bg-card border border-border rounded-xl p-6 hover:border-accent/40 hover:shadow-elevated hover:-translate-y-1 transition-smooth group"
      style={{ transitionDelay: `${index * 60}ms` }}
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-smooth">
          <Icon className="w-4 h-4 text-accent" />
        </div>
        <h3 className="font-display font-semibold text-foreground text-sm">
          {category.title}
        </h3>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {category.skills.map((skill) => (
          <span
            key={skill}
            className="px-2.5 py-1 rounded-md bg-muted text-muted-foreground font-mono text-xs border border-border hover:border-accent/40 hover:text-accent transition-smooth cursor-default"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export function SkillsSection() {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();

  return (
    <section id="skills" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        <div
          ref={ref}
          className={`transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="text-center mb-14">
            <span className="text-accent font-mono text-xs uppercase tracking-widest font-medium mb-3 block">
              Technical Skills
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground">
              Tools of the Trade
            </h2>
            <p className="text-muted-foreground font-body mt-4 max-w-xl mx-auto">
              A battle-tested stack for building distributed data systems at
              scale.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SKILL_CATEGORIES.map((cat, i) => (
              <SkillCard key={cat.id} category={cat} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
