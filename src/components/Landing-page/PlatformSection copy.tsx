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
  const [scrollProgress, setScrollProgress] = useState(0); // 0 → tabs.length (continuous)
  const [tabProgress, setTabProgress] = useState(0);       // 0 → 1 within current tab
  const [contentVisible, setContentVisible] = useState(true);
  const prevIndexRef = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionScrollHeight = sectionRef.current.offsetHeight - window.innerHeight;
      if (sectionScrollHeight <= 0) return;
      const scrolled = Math.max(0, -rect.top);
      const p = Math.min(1, scrolled / sectionScrollHeight);
      const continuous = p * tabs.length;
      const newIdx = Math.min(tabs.length - 1, Math.floor(continuous));
      setScrollProgress(continuous);
      setTabProgress(continuous - Math.floor(continuous));
      setActiveIndex(newIdx);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fade-out → fade-in on tab change
  useEffect(() => {
    if (prevIndexRef.current === activeIndex) return;
    prevIndexRef.current = activeIndex;
    setContentVisible(false);
    const t = setTimeout(() => setContentVisible(true), 180);
    return () => clearTimeout(t);
  }, [activeIndex]);

  const handleTabClick = (i: number) => {
    if (!sectionRef.current) return;
    const sectionTop = sectionRef.current.offsetTop;
    const sectionHeight = sectionRef.current.offsetHeight - window.innerHeight;
    const targetScroll = sectionTop + (i / tabs.length) * sectionHeight + 1;
    window.scrollTo({ top: targetScroll, behavior: "smooth" });
  };

  const tab = tabs[activeIndex];
  const TabIcon = tab.icon;

  // Screenshot subtle parallax — moves up slightly as you scroll through the tab
  const parallaxY = tabProgress * -18;

  return (
    <>
      <div
        ref={sectionRef}
        className="relative"
        style={{ height: `${tabs.length * 100}vh` }}
        id="platform"
      >
        <div className="sticky top-0 h-screen overflow-hidden">
          {/* Backgrounds */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#050a0f] via-[#060d16] to-[#050a0f]" />
          <div className="absolute inset-0 cyber-grid-bg opacity-[0.15]" />

          {/* ── Scroll progress bar ── */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-white/[0.04] z-20">
            <div
              className="h-full rounded-full"
              style={{
                width: `${(scrollProgress / tabs.length) * 100}%`,
                background: `linear-gradient(90deg, ${tab.color}, ${tab.color}99)`,
                boxShadow: `0 0 8px ${tab.color}80`,
                transition: "width 0.08s linear, background 0.5s ease, box-shadow 0.5s ease",
              }}
            />
          </div>

          {/* Dynamic color glow — follows active tab color */}
          <div
            className="absolute -right-32 top-1/2 w-[600px] h-[600px] rounded-full blur-[140px] opacity-[0.12] -translate-y-1/2 pointer-events-none"
            style={{
              background: tab.color,
              transition: "background 0.6s ease",
            }}
          />
          <div
            className="absolute -left-32 bottom-0 w-[400px] h-[400px] rounded-full blur-[120px] opacity-[0.07] pointer-events-none"
            style={{
              background: tab.color,
              transition: "background 0.6s ease",
            }}
          />

          <div className="relative h-full flex flex-col max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-10 pb-8 gap-6">

            {/* ── Header ── */}
            <div className="text-center space-y-4 shrink-0">
              <div className="flex justify-center">
                <span className="section-badge">
                  <Terminal className="w-3 h-3" />
                  The Platform
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-tight text-white">
                One Platform for Every{" "}
                <span className="text-gradient-cyan">Red Team Operation</span>
              </h2>
              <p className="text-base text-gray-500 max-w-xl mx-auto">
                From ATT&CK coverage tracking to automated AI adversarial scanning —
                RTF consolidates your entire red team workflow.
              </p>
            </div>

            {/* ── Horizontal Tab Pills ── */}
            <div className="flex items-center justify-center gap-2 shrink-0 flex-wrap">
              {tabs.map((t, i) => {
                const Icon = t.icon;
                const isActive = i === activeIndex;
                return (
                  <button
                    key={t.id}
                    onClick={() => handleTabClick(i)}
                    className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer"
                    style={{
                      background: isActive ? `${t.color}18` : "rgba(255,255,255,0.04)",
                      border: `1px solid ${isActive ? t.color + "45" : "rgba(255,255,255,0.08)"}`,
                      color: isActive ? t.color : "#6b7280",
                      boxShadow: isActive ? `0 0 24px ${t.color}25` : "none",
                    }}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {t.label}
                  </button>
                );
              })}
            </div>

            {/* ── Main content — text left, huge screenshot right ── */}
            <div
              className="flex-1 grid lg:grid-cols-[380px_1fr] gap-8 items-stretch min-h-0"
              style={{
                opacity: contentVisible ? 1 : 0,
                transform: contentVisible ? "translateY(0px)" : "translateY(16px)",
                transition: "opacity 0.35s ease, transform 0.35s ease",
              }}
            >
              {/* Left: Text content */}
              <div className="hidden lg:flex flex-col justify-center space-y-6">

                {/* Icon + label */}
                <div className="flex items-center gap-4">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0"
                    style={{
                      background: `${tab.color}15`,
                      border: `1px solid ${tab.color}35`,
                      boxShadow: `0 0 32px ${tab.color}25`,
                    }}
                  >
                    <TabIcon className="w-8 h-8" style={{ color: tab.color }} />
                  </div>
                  <div>
                    <span
                      className="text-xs font-mono font-bold tracking-[0.18em] uppercase block mb-1"
                      style={{ color: tab.color }}
                    >
                      {tab.step} / {String(tabs.length).padStart(2, "0")}
                    </span>
                    <h3 className="text-3xl font-bold text-white leading-tight">
                      {tab.title}
                    </h3>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-400 leading-relaxed text-[0.95rem]">
                  {tab.description}
                </p>

                {/* Detail hint */}
                <div
                  className="flex items-start gap-3 px-4 py-3.5 rounded-xl"
                  style={{
                    background: `${tab.color}08`,
                    border: `1px solid ${tab.color}20`,
                  }}
                >
                  <ArrowRight
                    className="w-4 h-4 mt-0.5 shrink-0"
                    style={{ color: tab.color }}
                  />
                  <span className="text-gray-400 text-sm leading-relaxed">{tab.detail}</span>
                </div>

                {/* Progress dots with live fill */}
                <div className="flex items-center gap-2 pt-1">
                  {tabs.map((t, i) => {
                    const isActive = i === activeIndex;
                    const isDone = i < activeIndex;
                    return (
                      <button
                        key={i}
                        onClick={() => handleTabClick(i)}
                        className="rounded-full cursor-pointer overflow-hidden relative"
                        style={{
                          width: isActive ? "36px" : "7px",
                          height: "7px",
                          background: isDone ? `${t.color}60` : "rgba(255,255,255,0.12)",
                          transition: "width 0.35s ease, background 0.4s ease",
                        }}
                      >
                        {isActive && (
                          <div
                            className="absolute inset-y-0 left-0 rounded-full"
                            style={{
                              width: `${tabProgress * 100}%`,
                              background: tab.color,
                              transition: "width 0.08s linear",
                            }}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right: Large Screenshot */}
              <div
                className="rounded-2xl overflow-hidden flex flex-col min-h-0"
                style={{
                  border: `1px solid ${tab.color}28`,
                  boxShadow: `0 0 100px rgba(0,0,0,0.7), 0 0 50px ${tab.color}14`,
                  background: "#080d12",
                }}
              >
                {/* Browser chrome */}
                <div
                  className="flex items-center gap-3 px-4 py-3 border-b shrink-0"
                  style={{ background: "#0c1520", borderColor: `${tab.color}18` }}
                >
                  <div className="flex gap-1.5 shrink-0">
                    <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                    <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
                    <div className="w-3 h-3 rounded-full bg-[#28c840]" />
                  </div>
                  <div className="flex-1 bg-white/[0.05] rounded-md px-3 py-1.5 text-[11px] font-mono text-gray-500 flex items-center gap-2 min-w-0">
                    <div
                      className="w-2 h-2 rounded-full shrink-0 animate-pulse"
                      style={{ background: tab.color }}
                    />
                    <span className="truncate">app.satlas.io / {tab.id}</span>
                  </div>
                  <span
                    className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-md shrink-0"
                    style={{
                      color: tab.color,
                      background: `${tab.color}18`,
                      border: `1px solid ${tab.color}35`,
                    }}
                  >
                    LIVE
                  </span>
                </div>

                {/* Screenshot — fills all remaining height + parallax */}
                <div className="relative flex-1 overflow-hidden min-h-0">
                  <img
                    src={tab.screenshot}
                    alt={tab.screenshotAlt}
                    className="w-full h-full object-cover object-top block"
                    style={{
                      transform: `translateY(${parallaxY}px) scale(1.04)`,
                      transition: "transform 0.1s linear",
                      transformOrigin: "top center",
                    }}
                  />
                  {/* Bottom fade */}
                  <div
                    className="absolute bottom-0 left-0 right-0 h-20 pointer-events-none"
                    style={{ background: "linear-gradient(to top, #080d12, transparent)" }}
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ── CTA after all tabs ── */}
      <div className="relative bg-gradient-to-b from-[#07101a] to-[#050a0f] py-28">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00d4ff]/20 to-transparent" />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h3 className="text-3xl sm:text-4xl font-bold text-white">
            Ready to explore the platform?
          </h3>
          <p className="text-gray-500 text-base">
            Everything you need for a complete red team engagement — in one place.
          </p>
          <Button variant="glow-purple" size="lg" className="gap-2 h-12 px-8 text-base">
            <Play className="w-5 h-5" />
            Launch the Platform
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </>
  );
}
