"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import {
  Terminal,
  ChevronRight,
  MessageCircle,
  Shield,
  Zap,
  Network,
  Brain,
} from "lucide-react";


function PlatformPreview() {
  return (
    <div className="rounded-2xl overflow-hidden border border-[rgba(0,212,255,0.18)] shadow-[0_0_80px_rgba(0,212,255,0.12),0_32px_64px_rgba(0,0,0,0.6)]">
      {/* Browser chrome */}
      <div className="bg-[#0c1520] px-4 py-3 flex items-center gap-2.5 border-b border-white/[0.06]">
        <div className="flex gap-1.5 shrink-0">
          <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
          <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
          <div className="w-3 h-3 rounded-full bg-[#28c840]" />
        </div>
        <div className="flex-1 mx-3 bg-white/[0.06] rounded-md px-3 py-1.5 text-[11px] font-mono text-gray-500 flex items-center gap-2 min-w-0">
          <div className="w-2 h-2 rounded-full bg-[#00ff9d] shrink-0" />
          <span className="truncate">app.satlas.io — Satlas Framework</span>
        </div>
        <div className="shrink-0 flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-[#00d4ff] animate-pulse" />
          <span className="text-[10px] font-mono text-[#00d4ff]">LIVE</span>
        </div>
      </div>
      {/* Screenshot */}
      <div className="relative overflow-hidden bg-[#0a0f14]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/screenshots/login-page.png"
          alt="Satlas Platform — Login"
          className="w-full object-cover object-top"
        />
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#050a0f] to-transparent" />
      </div>
    </div>
  );
}

export default function HeroSection() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-6">
      <div className="absolute inset-0 cyber-grid-animate opacity-100" />
      <div className="absolute inset-0 bg-hero-gradient" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#02060b]" />

      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#020b0d] rounded-full opacity-[0.04] blur-3xl animate-glow-pulse pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-[#0b0603] rounded-full opacity-[0.06] blur-3xl animate-glow-pulse animate-delay-300 pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/2 w-72 h-72 bg-[#020b0d] rounded-full opacity-[0.03] blur-3xl animate-glow-pulse animate-delay-600 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Content */}
          <div
            className={`space-y-8 transition-all duration-700 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            {/* Badge */}
            <div className="flex items-center gap-3">
              <span className="section-badge">
                <Shield className="w-3 h-3" />
                Red Team Operations Platform
              </span>
              <Badge variant="default" className="animate-pulse">
                v0.1 Beta
              </Badge>
            </div>

            {/* Headline */}
            <div className="space-y-3">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight">
                <span className="text-white">Plan.</span>
                <span className="text-white"> Execute.</span>
                <br />
                <span className="text-gradient-cyan glow-text-cyan">Red Team.</span>
                <br />
                <span className="text-white/60">Report.</span>
              </h1>
            </div>

            {/* Subheadline */}
            <p className="text-lg text-gray-400 leading-relaxed max-w-lg">
              <span className="text-white font-medium">Satlas</span> is the complete Red Team Operations Platform by{" "}
              <span className="text-[#00d4ff] font-medium">Sandbox Security</span>.{" "}
              Covering{" "}
              <span className="text-white font-medium"> ATT&CK</span>,{" "}
              <span className="text-white font-medium">ATLAS</span>, automated AI red teaming,
              C2 visualization, and a built-in Kali terminal — all in one platform.
            </p>

            {/* Stats */}
            <div className="flex items-center gap-8 py-2">
              {[
                { value: "14", label: "ATT&CK Tactics" },
                { value: "20+", label: "AI LLM Providers" },
                { value: "193+", label: "Techniques Mapped" },
              ].map((stat) => (
                <div key={stat.label} className="space-y-1">
                  <div className="text-2xl font-bold text-gradient-cyan">
                    {stat.value}
                  </div>
                  <div className="text-xs text-gray-500">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Module pills */}
            <div className="flex flex-wrap gap-2">
              {[
                { label: " ATT&CK", color: "#00d4ff", icon: Shield },
                { label: "ATLAS", color: "#7c3aed", icon: Brain },
                { label: "C2 Channel", color: "#00ff9d", icon: Network },
                { label: "Kali Terminal", color: "#f59e0b", icon: Terminal },
              ].map(({ label, color, icon: Icon }) => (
                <span
                  key={label}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border"
                  style={{ color, borderColor: `${color}30`, background: `${color}08` }}
                >
                  <Icon className="w-3 h-3" />
                  {label}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3">
              <Link to="/signin" className="gap-2 h-12">
                <Button  variant="glow-purple" size="lg" className="gap-2 h-12">
                  <Terminal className="w-4 h-4" />
                  Launch Satlas Platform
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </Link>
              <a href="mailto:sales@sandboxsecurity.ae?subject=Demo%20Request%20—%20Satlas">
                <Button variant="default" size="lg" className="gap-2 h-12 text-gray-400 hover:text-white">
                  <MessageCircle className="w-4 h-4" />
                  Request Demo
                </Button>
              </a>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-3 pt-2">
              <div className="flex -space-x-2">
                {["S", "A", "T", "L", "A", "S"].map((letter, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-[#050a0f] flex items-center justify-center text-xs font-bold"
                    style={{
                      background: `hsl(${i * 60 + 180}, 60%, 30%)`,
                      color: `hsl(${i * 60 + 180}, 80%, 70%)`,
                    }}
                  >
                    {letter}
                  </div>
                ))}
              </div>
              <div className="text-sm text-gray-500">
                Trusted by{" "}
                <span className="text-white">500+ red team operators</span>
              </div>
            </div>
          </div>

          {/* Right: Platform Preview */}
          <div
            className={`transition-all duration-700 delay-300 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <div className="relative">
              <div className="absolute -top-4 -right-4 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full bg-[rgba(0,255,157,0.1)] border border-[rgba(0,255,157,0.2)] text-[#00ff9d] text-xs font-mono animate-float">
                <Zap className="w-3 h-3" />
                ATT&CK Matrix Active
              </div>
              <div className="absolute -bottom-4 -left-4 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full bg-[rgba(239,68,68,0.1)] border border-[rgba(239,68,68,0.2)] text-red-400 text-xs font-mono animate-float animate-delay-300">
                <Shield className="w-3 h-3" />
                12 Findings Tracked
              </div>

              <PlatformPreview />
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-600">
          <span className="text-xs font-mono">SCROLL TO EXPLORE</span>
          <div className="w-5 h-8 rounded-full border border-gray-700 flex items-start justify-center pt-1.5">
            <div className="w-1 h-2 bg-[#00d4ff] rounded-full animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}
