"use client";

import { Terminal, Github, XIcon, Linkedin, ExternalLink } from "lucide-react";

const footerLinks = {
  Platform: [
    { label: "Platform Overview", href: "#platform" },
    { label: "Features", href: "#features" },
    { label: " ATT&CK", href: "#solution" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Pricing", href: "#pricing" },
    { label: "Roadmap", href: "#" },
  ],
  Enterprise: [
    { label: "Enterprise Overview", href: "#enterprise" },
    { label: "Self-Hosted Deployment", href: "#enterprise" },
    { label: "Role-Based Access", href: "#enterprise" },
    { label: "Audit Logs", href: "#enterprise" },
    { label: "Contact Sales", href: "#" },
    { label: "Request Demo", href: "#" },
  ],
  Documentation: [
    { label: "Getting Started", href: "#" },
    { label: " ATT&CK Guide", href: "#" },
    { label: " ATLAS Guide", href: "#" },
    { label: "AI Red Teaming Docs", href: "#" },
    { label: "API Reference", href: "#" },
    { label: "Self-Hosting Guide", href: "#" },
  ],
  Security: [
    { label: "Security Overview", href: "#" },
    { label: "Responsible Disclosure", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Data Processing", href: "#" },
    { label: "sandboxsecurity.ae", href: "https://sandboxsecurity.ae" },
  ],
};

export default function Footer() {
  const handleNavClick = (href: string) => {
    if (href.startsWith("#") && href.length > 1) {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="relative border-t border-white/[0.06] bg-[#050a0f]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00d4ff]/15 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Top section */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-16">
          {/* Brand */}
          <div className="col-span-2 space-y-5">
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

            <p className="text-sm text-gray-500 leading-relaxed max-w-xs">
              The complete Red Team Operations Platform — covering  ATT&CK,
              ATLAS, automated AI red teaming, C2 visualization, and a
              built-in Kali terminal.
            </p>

            {/* Status badge */}
            <div className="flex items-center gap-2 text-xs">
              <div className="w-2 h-2 rounded-full bg-[#00ff9d] animate-pulse" />
              <span className="text-gray-500">All systems operational</span>
            </div>

            {/* Sandbox Security link */}
            <div className="flex items-center gap-1.5 text-xs text-gray-600 hover:text-gray-400 transition-colors">
              <span>Made with ❤️ by</span>
              <a
                href="https://sandboxsecurity.ae"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#00d4ff] hover:underline flex items-center gap-1"
              >
                Sandbox Security
                <ExternalLink className="w-2.5 h-2.5" />
              </a>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-3">
              {[
                { icon: Github, label: "GitHub", href: "#" },
                { icon: XIcon, label: "X", href: "#" },
                { icon: Linkedin, label: "LinkedIn", href: "#" },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-8 h-8 rounded-lg border border-white/[0.08] bg-white/[0.03] flex items-center justify-center text-gray-500 hover:text-white hover:border-white/20 hover:bg-white/[0.06] transition-all duration-200"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="space-y-4">
              <h3 className="text-xs font-semibold text-white tracking-wider uppercase">
                {category}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    {link.href.startsWith("http") ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-gray-500 hover:text-gray-300 transition-colors duration-150 flex items-center gap-1"
                      >
                        {link.label}
                        <ExternalLink className="w-2.5 h-2.5 opacity-50" />
                      </a>
                    ) : (
                      <button
                        onClick={() => handleNavClick(link.href)}
                        className="text-sm text-gray-500 hover:text-gray-300 transition-colors duration-150 text-left"
                      >
                        {link.label}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="gradient-line mb-8" />

        {/* Bottom section */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-sm text-gray-600">
            © 2026 Sandbox Security. All rights reserved.
          </div>

          <div className="flex items-center gap-6 text-xs text-gray-600">
            <a href="#" className="hover:text-gray-400 transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-gray-400 transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-gray-400 transition-colors">
              Security
            </a>
            <a
              href="#"
              className="flex items-center gap-1 hover:text-gray-400 transition-colors"
            >
              Status
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          {/* Terminal tagline */}
          <div className="font-mono text-xs text-gray-700">
            <span className="text-[#00d4ff]">$</span> satlas --version 0.1 --made-with-love
          </div>
        </div>
      </div>
    </footer>
  );
}
