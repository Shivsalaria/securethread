"use client";

import { useEffect, useRef, useState } from "react";
import {
  Terminal,
  Cpu,
  ShieldCheck,
  Play,
  Network,
  Brain,
  BarChart3,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const tabs = [
  {
    id: "attack",
    step: "01",
    label: "ATT&CK",
    icon: ShieldCheck,
    color: "#00d4ff",
    title: "ATT&CK Matrix",
    description:
      "Full interactive ATT&CK matrix with all 14 tactics and 193+ techniques. Mark techniques as in-scope or completed, add per-technique notes, track coverage progress, and view your attack timeline. All state is persisted per engagement profile.",
    detail: "14 tactics · 193+ techniques · per-profile persistence via REST API",
    screenshot: "/screenshots/attack-dashboard.png",
    screenshotAlt: "ATT&CK Dashboard",
  },
  {
    id: "atlas",
    step: "02",
    label: "ATLAS",
    icon: Brain,
    color: "#7c3aed",
    title: "ATLAS AI Framework",
    description:
      "Dedicated ATLAS matrix for AI/ML adversarial security. Test AI systems using the officially recognized framework covering AI Model Access, AI Attack Staging, and more. Same interactive coverage tracking as ATT&CK, purpose-built for AI targets.",
    detail: "Full ATLAS tactic matrix · side-by-side ATT&CK + ATLAS comparison",
    screenshot: "/screenshots/atlas-dashboard.png",
    screenshotAlt: "ATLAS Dashboard",
  },
  {
    id: "airedteam",
    step: "03",
    label: "AI Red Teaming",
    icon: Cpu,
    color: "#ef4444",
    title: "Automated AI Red Teaming",
    description:
      "Automated adversarial scanning against 20+ LLM providers including OpenAI, Anthropic, Google Gemini, Azure OpenAI, AWS Bedrock, Groq, Ollama (local), and custom HTTP endpoints. Configure intensity, security level, and run concurrent scans with real-time status.",
    detail: "20+ LLM providers · Fast / Medium / Advanced intensity modes",
    screenshot: "/screenshots/kali-terminal-1.png",
    screenshotAlt: "Kali Terminal — AI Red Teaming Session",
  },
  {
    id: "c2",
    step: "04",
    label: "C2 Channel",
    icon: Network,
    color: "#00ff9d",
    title: "C2 Channel + Kali Terminal",
    description:
      "Visual Command & Control infrastructure management powered by React Flow. Create C2 frameworks, configure nodes and origins, visualize topology, and view statistics — all alongside a fully embedded Kali Linux web terminal for live command execution.",
    detail: "React Flow topology · xterm.js Kali terminal · multi-session management",
    screenshot: "/screenshots/c2-framework.png",
    screenshotAlt: "C2 Framework Infrastructure Graph",
  },
  {
    id: "dashboard",
    step: "05",
    label: "Dashboard",
    icon: BarChart3,
    color: "#f59e0b",
    title: "Analytics Dashboard & Admin",
    description:
      "Comprehensive analytics dashboard showing total findings, tool usage charts, ATT&CK + ATLAS completion comparison, top tactics coverage, and recent activity — all per engagement profile. Full admin panel with user management, license tracking, audit logs, and Docker Compose deployment.",
    detail: "Per-profile analytics · admin panel · license tracking · audit logs",
    screenshot: "/screenshots/dashboard.png",
    screenshotAlt: "Analytics Dashboard Overview",
  },
];

export default function PlatformSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionScrollHeight = sectionRef.current.offsetHeight - window.innerHeight;
      if (sectionScrollHeight <= 0) return;
      const scrolled = Math.max(0, -rect.top);
      const p = Math.min(1, scrolled / sectionScrollHeight);
      const newIdx = Math.min(tabs.length - 1, Math.floor(p * tabs.length));
      setActiveIndex(newIdx);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const tab = tabs[activeIndex];
  const TabIcon = tab.icon;

  return (
    <>
      <div
        ref={sectionRef}
        className="relative"
        style={{ height: `${tabs.length * 100}vh` }}
        id="platform"
      >
        <div className="sticky top-0 h-screen overflow-hidden flex flex-col">
          {/* Backgrounds */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#07101a] to-[#050a0f]" />
          <div className="absolute inset-0 cyber-grid-bg opacity-30" />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00d4ff]/20 to-transparent" />

          <div className="relative flex-1 flex flex-col max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 gap-6 min-h-0">

            {/* Header */}
            <div className="text-center space-y-3 shrink-0">
              <div className="flex justify-center">
                <span className="section-badge">
                  <Terminal className="w-3 h-3" />
                  The Platform
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-200">
                One Platform for Every{" "}
                <span className="text-gradient-cyan">Red Team Operation</span>
              </h2>
              <p className="text-sm text-gray-500 max-w-lg mx-auto">
                From ATT&CK coverage tracking to automated AI adversarial scanning —
                RTF consolidates your entire red team workflow.
              </p>
            </div>

            {/* Main Content */}
            <div className="flex-1 grid lg:grid-cols-[320px_1fr] gap-8 min-h-0">

              {/* Left: Tab List */}
              <div className="hidden lg:flex flex-col justify-center gap-1.5">
                {tabs.map((t, i) => {
                  const Icon = t.icon;
                  const isActive = i === activeIndex;
                  const isDone = i < activeIndex;

                  return (
                    <div
                      key={t.id}
                      className="flex items-center gap-3.5 px-4 py-3 rounded-xl transition-all duration-400 relative overflow-hidden"
                      style={{
                        background: isActive ? `${t.color}07` : "transparent",
                        borderLeft: `3px solid ${isActive ? t.color : "transparent"}`,
                      }}
                    >
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-all duration-300"
                        style={{
                          background: isActive
                            ? `${t.color}18`
                            : isDone
                            ? `${t.color}08`
                            : "rgba(255,255,255,0.03)",
                          border: `1px solid ${
                            isActive
                              ? `${t.color}35`
                              : isDone
                              ? `${t.color}18`
                              : "rgba(255,255,255,0.07)"
                          }`,
                          boxShadow: isActive ? `0 0 12px ${t.color}20` : "none",
                        }}
                      >
                        <Icon
                          className="w-4 h-4 transition-all duration-300"
                          style={{
                            color: isActive ? t.color : isDone ? `${t.color}55` : "#374151",
                          }}
                        />
                      </div>

                      <div>
                        <div
                          className="text-[10px] font-mono font-bold mb-0.5 transition-colors duration-300"
                          style={{ color: isActive ? t.color : "#2d3748" }}
                        >
                          TAB {t.step}
                        </div>
                        <div
                          className="text-sm font-medium leading-tight transition-colors duration-300"
                          style={{
                            color: isActive ? "#fff" : isDone ? "#6b7280" : "#374151",
                          }}
                        >
                          {t.label}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Right: Detail Panel */}
              <div
                key={activeIndex}
                className="how-content-enter flex flex-col justify-center relative overflow-hidden"
              >
                {/* Large tab number watermark */}
                <div
                  className="absolute -top-6 -right-2 text-[140px] font-bold font-mono leading-none select-none pointer-events-none"
                  style={{ color: `${tab.color}07` }}
                >
                  {tab.step}
                </div>

                <div className="relative grid lg:grid-cols-[1fr_1.4fr] gap-6 items-center">

                  {/* Left: Text content */}
                  <div className="space-y-4">
                    {/* Tab header */}
                    <div className="flex items-center gap-3">
                      <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                        style={{
                          background: `${tab.color}15`,
                          border: `1px solid ${tab.color}30`,
                          boxShadow: `0 0 20px ${tab.color}18`,
                        }}
                      >
                        <TabIcon className="w-6 h-6" style={{ color: tab.color }} />
                      </div>
                      <div>
                        <span
                          className="text-xs font-mono font-bold tracking-widest"
                          style={{ color: tab.color }}
                        >
                          TAB {tab.step} / {String(tabs.length).padStart(2, "0")}
                        </span>
                        <h3 className="text-xl font-bold text-white leading-tight">
                          {tab.title}
                        </h3>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-gray-400 leading-relaxed text-sm">
                      {tab.description}
                    </p>

                    {/* Detail hint */}
                    <div
                      className="flex items-center gap-2.5 px-4 py-3 rounded-xl"
                      style={{
                        background: `${tab.color}08`,
                        border: `1px solid ${tab.color}18`,
                      }}
                    >
                      <ArrowRight
                        className="w-4 h-4 shrink-0"
                        style={{ color: tab.color }}
                      />
                      <span className="text-gray-400 text-xs">{tab.detail}</span>
                    </div>
                  </div>

                  {/* Right: Screenshot Frame — large & fully visible */}
                  <div
                    className="rounded-xl overflow-hidden shadow-[0_0_60px_rgba(0,0,0,0.6)]"
                    style={{
                      border: `1px solid ${tab.color}25`,
                      boxShadow: `0 0 60px rgba(0,0,0,0.6), 0 0 30px ${tab.color}10`,
                    }}
                  >
                    {/* Browser chrome */}
                    <div
                      className="flex items-center gap-2.5 px-3 py-2.5 border-b"
                      style={{ background: "#0c1520", borderColor: `${tab.color}15` }}
                    >
                      <div className="flex gap-1.5 shrink-0">
                        <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                        <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                        <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                      </div>
                      <div className="flex-1 bg-white/[0.06] rounded px-2.5 py-1 text-[10px] font-mono text-gray-500 flex items-center gap-1.5 min-w-0">
                        <div
                          className="w-1.5 h-1.5 rounded-full shrink-0 animate-pulse"
                          style={{ background: tab.color }}
                        />
                        <span className="truncate">app.satlas.io / {tab.id}</span>
                      </div>
                      <span
                        className="text-[10px] font-mono font-bold shrink-0"
                        style={{ color: tab.color }}
                      >
                        LIVE
                      </span>
                    </div>

                    {/* Screenshot — full width, no height cap */}
                    <div className="relative bg-[#080d12] overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={tab.screenshot}
                        alt={tab.screenshotAlt}
                        className="w-full h-auto object-cover object-top block"
                      />
                      <div
                        className="absolute bottom-0 left-0 right-0 h-8 pointer-events-none"
                        style={{ background: `linear-gradient(to top, #080d12, transparent)` }}
                      />
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA — appears after scrolling through all tabs */}
      <div className="relative bg-gradient-to-b from-[#07101a] to-[#050a0f] py-20">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00d4ff]/20 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Button variant="glow-purple" className="gap-2">
            <Play className="w-5 h-5" />
            Launch the Platform
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </>
  );
}
