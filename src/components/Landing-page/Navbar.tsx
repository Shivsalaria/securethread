"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Terminal, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";

const navLinks: { label: string; href: string; external?: boolean }[] = [
  { label: "Platform", href: "#platform" },
  { label: "Features", href: "#features" },
  { label: "Enterprise", href: "#enterprise" },
  { label: "Pricing", href: "#pricing" },
  { label: "Docs", href: "https://docs.satlas.sandboxsecurity.ae/", external: true },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
          <Link to="/signin" className="hidden md:flex items-center gap-3">
            <Button variant="default" size="sm" className="gap-1.5 text-gray-400 hover:text-white">
              Sign In
            </Button>
            <Button variant="glow-purple" size="sm" className="gap-1.5">
              Launch Satlas
              <ChevronRight className="w-3.5 h-3.5" />
            </Button>
          </Link>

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
            <Button variant="outline" size="sm" className="w-full">
              Sign In
            </Button>
            <Button size="sm" className="w-full">
              Start Red Teaming
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
