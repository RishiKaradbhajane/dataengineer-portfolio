import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Award, Database, GitBranch, TrendingUp } from "lucide-react";

const STATS = [
  { label: "Years Experience", value: "1+", icon: Award },
  { label: "ETL Pipelines Built", value: "15+", icon: GitBranch },
  { label: "Records Processed Daily", value: "50M+", icon: Database },
  { label: "Pipeline Efficiency Gain", value: "30%", icon: TrendingUp },
];

export function AboutSection() {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();

  return (
    <section id="about" className="py-24 bg-muted/30">
      <div
        ref={ref}
        className={`container mx-auto px-4 sm:px-6 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <span className="text-accent font-mono text-xs uppercase tracking-widest font-medium mb-3 block">
              About Me
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-6 leading-tight">
              Turning Raw Data into{" "}
              <span className="text-accent">Reliable Infrastructure</span>
            </h2>
            <div className="space-y-4 text-muted-foreground font-body leading-relaxed">
              <p>
                I'm a Data Engineer at{" "}
                <strong className="text-foreground">Infosys</strong> with a deep
                passion for building resilient, scalable data systems. I
                specialize in designing end-to-end data pipelines that transform
                raw, messy data into clean, actionable intelligence.
              </p>
              <p>
                My expertise spans the full data engineering stack — from stream
                ingestion with{" "}
                <strong className="text-foreground">Apache Kafka</strong>,
                distributed processing with{" "}
                <strong className="text-foreground">PySpark</strong>, to
                orchestration with{" "}
                <strong className="text-foreground">Apache Airflow</strong> and
                cloud storage on{" "}
                <strong className="text-foreground">AWS S3</strong>.
              </p>
              <p>
                I'm driven by the challenge of building systems that scale
                gracefully — whether processing 50M daily records or enabling
                real-time analytics under millisecond SLAs. Every pipeline I
                build prioritizes correctness, observability, and performance.
              </p>
            </div>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-4">
            {STATS.map(({ label, value, icon: Icon }) => (
              <div
                key={label}
                className="bg-card border border-border rounded-xl p-6 flex flex-col gap-3 shadow-subtle hover:shadow-elevated hover:-translate-y-0.5 transition-smooth"
              >
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="font-display font-bold text-3xl text-foreground">
                    {value}
                  </p>
                  <p className="text-xs text-muted-foreground font-body mt-0.5">
                    {label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
