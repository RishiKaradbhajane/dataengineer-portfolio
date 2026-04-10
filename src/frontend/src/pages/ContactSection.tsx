import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { SOCIAL_LINKS } from "@/lib/data";
import { Code2, Github, Linkedin, Mail, MapPin, Send } from "lucide-react";
import { useState } from "react";

interface FormState {
  name: string;
  email: string;
  message: string;
}

const SOCIAL_CARDS = [
  {
    label: "GitHub",
    icon: Github,
    href: SOCIAL_LINKS.github,
    handle: "@dataengineer",
  },
  {
    label: "LinkedIn",
    icon: Linkedin,
    href: SOCIAL_LINKS.linkedin,
    handle: "in/dataengineer",
  },
  {
    label: "Email",
    icon: Mail,
    href: SOCIAL_LINKS.email,
    handle: "hello@dataengineer.dev",
  },
  {
    label: "LeetCode",
    icon: Code2,
    href: SOCIAL_LINKS.leetcode,
    handle: "@dataengineer",
  },
];

export function ContactSection() {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: "", email: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        <div
          ref={ref}
          className={`transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="text-center mb-14">
            <span className="text-accent font-mono text-xs uppercase tracking-widest font-medium mb-3 block">
              Contact
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-4">
              Let's Build Something Impactful
            </h2>
            <p className="text-muted-foreground font-body max-w-xl mx-auto">
              Open to full-time data engineering roles, freelance projects, and
              exciting collaborations. Drop a message — I'd love to connect.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Social links column */}
            <div className="flex flex-col gap-6">
              <div>
                <h3 className="font-display font-semibold text-lg text-foreground mb-4">
                  Connect with me
                </h3>
                <div className="space-y-3">
                  {SOCIAL_CARDS.map(({ label, icon: Icon, href, handle }) => (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith("mailto") ? undefined : "_blank"}
                      rel="noopener noreferrer"
                      data-ocid={`contact-${label.toLowerCase()}`}
                      className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border hover:border-accent/40 hover:shadow-elevated transition-smooth group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-smooth flex-shrink-0">
                        <Icon className="w-5 h-5 text-accent" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-body font-semibold text-sm text-foreground">
                          {label}
                        </p>
                        <p className="font-mono text-xs text-muted-foreground truncate">
                          {handle}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 text-sm text-muted-foreground font-body p-4 rounded-xl bg-muted/40 border border-border">
                <MapPin className="w-4 h-4 text-accent flex-shrink-0" />
                <span>Based in Bangalore, India — Open to Remote</span>
              </div>
            </div>

            {/* Contact form */}
            <div className="bg-card border border-border rounded-xl p-6 sm:p-8 shadow-subtle">
              {submitted ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-center py-8">
                  <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center">
                    <Send className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-foreground">
                    Message Sent!
                  </h3>
                  <p className="text-muted-foreground font-body text-sm">
                    Thanks for reaching out. I'll get back to you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="name"
                      className="font-body text-sm text-foreground font-medium"
                    >
                      Name
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      data-ocid="contact-name"
                      placeholder="Your name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      className="font-body text-sm bg-background border-input focus:border-accent transition-smooth"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label
                      htmlFor="email"
                      className="font-body text-sm text-foreground font-medium"
                    >
                      Email
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      data-ocid="contact-email"
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={handleChange}
                      required
                      className="font-body text-sm bg-background border-input focus:border-accent transition-smooth"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label
                      htmlFor="message"
                      className="font-body text-sm text-foreground font-medium"
                    >
                      Message
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      data-ocid="contact-message"
                      placeholder="Tell me about the opportunity or project..."
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="font-body text-sm bg-background border-input focus:border-accent transition-smooth resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    data-ocid="contact-submit"
                    className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-body font-semibold transition-smooth"
                    disabled={!form.name || !form.email || !form.message}
                  >
                    <Send className="mr-2 w-4 h-4" />
                    Send Message
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
