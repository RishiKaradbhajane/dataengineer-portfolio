import { Button } from "@/components/ui/button";
import { useTheme } from "@/hooks/useTheme";
import { NAV_LINKS } from "@/lib/data";
import { Menu, Moon, Sun, X, Zap } from "lucide-react";
import { useEffect, useState } from "react";

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      data-ocid="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-card/95 backdrop-blur-md border-b border-border shadow-subtle"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          type="button"
          onClick={() => handleNavClick("#hero")}
          className="flex items-center gap-2 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
          aria-label="Home"
        >
          <span className="w-8 h-8 rounded-md bg-accent flex items-center justify-center shadow-subtle group-hover:scale-105 transition-smooth">
            <Zap className="w-4 h-4 text-accent-foreground" strokeWidth={2.5} />
          </span>
          <span className="font-display font-bold text-foreground text-sm tracking-wide hidden sm:block">
            DATA<span className="text-accent">ENG</span>
          </span>
        </button>

        {/* Desktop Nav */}
        <nav
          className="hidden md:flex items-center gap-1"
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link.href}
              type="button"
              onClick={() => handleNavClick(link.href)}
              className="px-3 py-2 text-sm font-body text-muted-foreground hover:text-foreground transition-smooth rounded-md hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Button
            data-ocid="resume-download"
            type="button"
            size="sm"
            className="hidden sm:flex bg-accent text-accent-foreground hover:bg-accent/90 font-body font-semibold text-xs transition-smooth"
            onClick={() => window.open("/resume.pdf", "_blank")}
          >
            Download CV
          </Button>

          <button
            data-ocid="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>

          <button
            data-ocid="mobile-menu-toggle"
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle mobile menu"
            className="md:hidden p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-smooth"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-card/98 backdrop-blur-md border-b border-border px-4 pb-4 pt-2">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                type="button"
                onClick={() => handleNavClick(link.href)}
                className="w-full text-left px-3 py-2.5 text-sm font-body text-muted-foreground hover:text-foreground hover:bg-muted/60 rounded-md transition-smooth"
              >
                {link.label}
              </button>
            ))}
            <Button
              type="button"
              size="sm"
              className="mt-2 bg-accent text-accent-foreground hover:bg-accent/90 font-body font-semibold text-xs"
              onClick={() => window.open("/resume.pdf", "_blank")}
            >
              Download CV
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
