import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Menu, X, Terminal, ChevronRight, CheckCircle2, Send, CalendarDays } from "lucide-react";
import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";

const navLinks: { label: string; href: string; external?: boolean }[] = [
  { label: "Platform", href: "#platform" },
  { label: "Features", href: "#features" },
  { label: "Enterprise", href: "#enterprise" },
  { label: "Pricing", href: "#pricing" },
  { label: "Docs", href: "https://docs.satlas.sandboxsecurity.ae/", external: true },
];

type DemoForm = {
  name: string;
  email: string;
  company: string;
  message: string;
};

export default function Navbar({
  demoOpen,
  setDemoOpen,
}: {
  demoOpen: boolean;
  setDemoOpen: (val: boolean) => void;
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState<DemoForm>({ name: "", email: "", company: "", message: "" });

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleDemoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleDemoClose = () => {
    setDemoOpen(false);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: "", email: "", company: "", message: "" });
    }, 400);
  };

  const handleNavClick = (href: string, external?: boolean) => {
    setMobileOpen(false);
    if (external) {
      window.open(href, "_blank", "noopener,noreferrer");
      return;
    }
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
    <nav
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-[#050a0f]/90 backdrop-blur-xl border-b border-white/[0.06]"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-2.5 group"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <div className="relative w-8 h-8 flex items-center justify-center rounded-lg bg-[rgba(0,212,255,0.1)] border border-[rgba(0,212,255,0.2)] group-hover:border-[rgba(0,212,255,0.5)] transition-all duration-200">
              <Terminal className="w-4 h-4 text-[#00d4ff]" />
              <div className="absolute inset-0 rounded-md bg-[#00d4ff] opacity-0 group-hover:opacity-10 transition-opacity duration-200" />
            </div>
            <span className="text-xl font-bold tracking-tight">
              <span className="text-gradient-cyan">Satlas</span>
              <span className="text-white/70 text-xs font-normal ml-1">by Sandbox</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href, link.external)}
                className="px-4 py-2 text-sm text-gray-200 hover:text-white transition-colors duration-200 rounded-lg hover:bg-white/5"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Button
              variant="default"
              size="sm"
              className="gap-1.5 text-gray-400 hover:text-white"
              onClick={() => setDemoOpen(true)}
            >
              <CalendarDays className="w-3.5 h-3.5" />
              Book a Demo
            </Button>
            <Link to="/signin">
              <Button variant="glow-purple" size="sm" className="gap-1.5">
                Launch Satlas
                <ChevronRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-all"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "md:hidden transition-all duration-300 overflow-hidden",
          mobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="bg-[#050a0f]/95 backdrop-blur-xl border-b border-white/[0.06] px-4 py-4 space-y-1">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNavClick(link.href, link.external)}
              className="w-full text-left px-4 py-3 text-sm text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-all duration-200"
            >
              {link.label}
            </button>
          ))}
          <div className="pt-3 flex flex-col gap-2 border-t border-white/[0.06]">
            <Button
              variant="outline"
              size="sm"
              className="w-full"
              onClick={() => { setMobileOpen(false); setDemoOpen(true); }}
            >
              Book a Demo
            </Button>
            <Link to="/signin">
              <Button size="sm" className="w-full">
                Launch Satlas
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>

    {/* ── Book a Demo Drawer ── */}
    <>
      {/* Backdrop */}
      <div
        className={cn(
          "fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm transition-opacity duration-300",
          demoOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        onClick={handleDemoClose}
      />

      {/* Drawer panel */}
      <div
        className={cn(
          "fixed top-0 right-0 z-[61] h-full w-full max-w-[420px] flex flex-col transition-transform duration-400 ease-in-out",
          demoOpen ? "translate-x-0" : "translate-x-full"
        )}
        style={{ background: "#07101a", borderLeft: "1px solid rgba(0,212,255,0.12)" }}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/[0.06] shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-[rgba(0,212,255,0.1)] border border-[rgba(0,212,255,0.2)]">
              <CalendarDays className="w-4 h-4 text-[#00d4ff]" />
            </div>
            <div>
              <p className="text-white font-semibold text-sm">Book a Demo</p>
              <p className="text-gray-500 text-xs">We'll get back to you within 24 hours</p>
            </div>
          </div>
          <button
            onClick={handleDemoClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-500 hover:text-white hover:bg-white/[0.06] transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Drawer body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {submitted ? (
            /* Success state */
            <div className="h-full flex flex-col items-center justify-center text-center gap-5">
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center"
                style={{ background: "rgba(0,255,157,0.1)", border: "1px solid rgba(0,255,157,0.25)" }}
              >
                <CheckCircle2 className="w-10 h-10 text-[#00ff9d]" />
              </div>
              <div className="space-y-2">
                <h3 className="text-white text-xl font-bold">Query Sent!</h3>
                <p className="text-gray-400 text-sm leading-relaxed max-w-[280px]">
                  Thanks for reaching out. Our team will review your request and get back
                  to you within 24 hours.
                </p>
              </div>
              <div
                className="w-full px-4 py-3 rounded-xl text-xs font-mono text-[#00ff9d] text-left"
                style={{ background: "rgba(0,255,157,0.06)", border: "1px solid rgba(0,255,157,0.15)" }}
              >
                ✓ demo-request queued · response within 24h
              </div>
              <Button
                variant="default"
                size="sm"
                className="mt-2 text-gray-400 hover:text-white"
                onClick={handleDemoClose}
              >
                Close
              </Button>
            </div>
          ) : (
            /* Form */
            <form onSubmit={handleDemoSubmit} className="space-y-5">
              <div className="space-y-1.5">
                <Label htmlFor="demo-name" className="text-gray-300 text-xs font-medium">
                  Full Name <span className="text-[#00d4ff]">*</span>
                </Label>
                <Input
                  id="demo-name"
                  required
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="bg-white/[0.04] border-white/[0.09] text-white placeholder:text-gray-600 focus-visible:ring-[#00d4ff]/30 focus-visible:border-[#00d4ff]/40"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="demo-email" className="text-gray-300 text-xs font-medium">
                  Work Email <span className="text-[#00d4ff]">*</span>
                </Label>
                <Input
                  id="demo-email"
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="bg-white/[0.04] border-white/[0.09] text-white placeholder:text-gray-600 focus-visible:ring-[#00d4ff]/30 focus-visible:border-[#00d4ff]/40"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="demo-company" className="text-gray-300 text-xs font-medium">
                  Company / Organization
                </Label>
                <Input
                  id="demo-company"
                  placeholder="Enter your company"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  className="bg-white/[0.04] border-white/[0.09] text-white placeholder:text-gray-600 focus-visible:ring-[#00d4ff]/30 focus-visible:border-[#00d4ff]/40"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="demo-message" className="text-gray-300 text-xs font-medium">
                  What would you like to discuss?
                </Label>
                <Textarea
                  id="demo-message"
                  rows={4}
                  placeholder="Tell us about your red team use case, team size, or specific features you're interested in…"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="bg-white/[0.04] border-white/[0.09] text-white placeholder:text-gray-600 resize-none focus-visible:ring-[#00d4ff]/30 focus-visible:border-[#00d4ff]/40"
                />
              </div>

              <Button
                type="submit"
                className="w-full h-11 gap-2 text-sm font-semibold"
                style={{
                  background: "linear-gradient(135deg, #7c3aed, #6d28d9)",
                  boxShadow: "0 0 24px rgba(124,58,237,0.35)",
                }}
              >
                <Send className="w-4 h-4" />
                Send Request
              </Button>

              <p className="text-center text-gray-600 text-[11px]">
                No spam. We'll only reach out about your demo request.
              </p>
            </form>
          )}
        </div>
      </div>
    </>
    </>
  );
}
