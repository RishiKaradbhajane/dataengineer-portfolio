import { Badge } from "@/components/ui/badge";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { EXPERIENCES } from "@/lib/data";
import { Calendar, MapPin } from "lucide-react";

export function ExperienceSection() {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();

  return (
    <section id="experience" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6">
        <div
          ref={ref}
          className={`transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="text-center mb-14">
            <span className="text-accent font-mono text-xs uppercase tracking-widest font-medium mb-3 block">
              Experience
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground">
              Where I've Worked
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {EXPERIENCES.map((exp) => (
              <div
                key={exp.id}
                data-ocid={`exp-${exp.id}`}
                className="bg-card border border-border rounded-xl p-6 sm:p-8 shadow-subtle hover:shadow-elevated transition-smooth"
              >
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-5">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="w-2.5 h-2.5 rounded-full bg-accent animate-pulse" />
                      <h3 className="font-display font-bold text-xl text-foreground">
                        {exp.company}
                      </h3>
                    </div>
                    <p className="text-accent font-body font-semibold text-sm">
                      {exp.role}
                    </p>
                    <div className="flex items-center gap-4 mt-1.5 text-xs text-muted-foreground font-mono">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {exp.period}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {exp.location}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bullets */}
                <ul className="space-y-2.5 mb-5">
                  {exp.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex gap-3 text-sm text-muted-foreground font-body leading-relaxed"
                    >
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent/60 flex-shrink-0" />
                      {bullet}
                    </li>
                  ))}
                </ul>

                {/* Tech badges */}
                <div className="flex flex-wrap gap-1.5">
                  {exp.tech.map((t) => (
                    <Badge
                      key={t}
                      variant="secondary"
                      className="font-mono text-xs bg-muted text-muted-foreground"
                    >
                      {t}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
