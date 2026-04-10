import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { EDUCATION } from "@/lib/data";
import { BookOpen, GraduationCap } from "lucide-react";

export function EducationSection() {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();

  return (
    <section id="education" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6">
        <div
          ref={ref}
          className={`transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="text-center mb-14">
            <span className="text-accent font-mono text-xs uppercase tracking-widest font-medium mb-3 block">
              Education
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground">
              Academic Foundation
            </h2>
          </div>

          <div className="max-w-2xl mx-auto space-y-4">
            {EDUCATION.map((edu) => (
              <div
                key={edu.id}
                data-ocid={`edu-${edu.id}`}
                className="bg-card border border-border rounded-xl p-6 sm:p-8 shadow-subtle"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="w-6 h-6 text-accent" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display font-bold text-xl text-foreground">
                      {edu.degree}
                    </h3>
                    <p className="text-accent font-body font-semibold text-sm mt-0.5">
                      {edu.institution}
                    </p>
                    <p className="font-mono text-xs text-muted-foreground mt-1">
                      {edu.period}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {edu.details.map((detail) => (
                        <li
                          key={detail}
                          className="flex gap-3 text-sm text-muted-foreground font-body"
                        >
                          <BookOpen className="w-3.5 h-3.5 mt-0.5 text-accent/60 flex-shrink-0" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
