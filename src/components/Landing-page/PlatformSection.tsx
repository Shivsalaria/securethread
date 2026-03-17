"use client";

import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Terminal,
  Cpu,
  ShieldCheck,
  Play,
  Brain,
  BarChart3,
  ArrowRight,
  Map,
  MessageSquare,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const tabs = [
  {
    id: "dashboard",
    step: "01",
    label: "Dashboard",
    icon: BarChart3,
    color: "#f59e0b",
    title: "Analytics Dashboard & Admin",
    description:
      "Comprehensive analytics dashboard showing total findings, tool usage charts, ATT&CK + ATLAS completion comparison, top tactics coverage, and recent activity all per engagement profile. Full admin panel with user management, license tracking, audit logs, and Docker Compose deployment.",
    detail: "Per profile analytics · admin panel · license tracking · audit logs",
    screenshot: "/screenshots/dashboard.png",
    screenshotAlt: "Analytics Dashboard Overview",
  },
  {
    id: "atlas",
    step: "02",
    label: "ATLAS",
    icon: Brain,
    color: "#7c3aed",
    title: "ATLAS AI Framework",
    description:
      "Dedicated ATLAS matrix for AI/ML adversarial security. Test AI systems using the officially recognized framework covering AI Model Access, AI Attack Staging, and more. Same interactive coverage tracking as ATT&CK, purpose built for AI targets.",
    detail: "Full ATLAS tactic matrix · side by side ATT&CK + ATLAS comparison",
    screenshot: "/screenshots/atlas-dashboard.png",
    screenshotAlt: "ATLAS Dashboard",
  },
  {
    id: "attack",
    step: "03",
    label: "ATT&CK",
    icon: ShieldCheck,
    color: "#00d4ff",
    title: "ATT&CK Matrix",
    description:
      "Full interactive ATT&CK matrix with all 14 tactics and 193+ techniques. Mark techniques as in-scope or completed, add per-technique notes, track coverage progress, and view your attack timeline. All state is persisted per engagement profile.",
    detail: "14 tactics · 193+ techniques · per engagement profile persistence via REST API",
    screenshot: "/screenshots/attack-dashboard.png",
    screenshotAlt: "ATT&CK Dashboard",
  },
  {
    id: "airedteam",
    step: "04",
    label: "AI Red Teaming",
    icon: Cpu,
    color: "#ef4444",
    title: "Automated AI Red Teaming",
    description:
      "Automated adversarial scanning against 20+ LLM providers including OpenAI, Anthropic, Google Gemini, Azure OpenAI, AWS Bedrock, Groq, Ollama (local), and custom HTTP endpoints. Configure intensity, security level, and run concurrent scans with real-time status.",
    detail: "20+ LLM providers · Fast / Medium / Advanced intensity modes",
    screenshot: "/screenshots/automated-redteam.png",
    screenshotAlt: "Kali Terminal AI Red Teaming Session",
  },
  {
    id: "c2",
    step: "05",
    label: "C2 framework",
    icon: Map,
    color: "#00ff9d",
    title: "C2 framework + Kali Terminal",
    description:
      "Visual Command & Control infrastructure management powered by React Flow. Create C2 frameworks, configure nodes and origins, visualize topology, and view statistics  all alongside a fully embedded Kali Linux web terminal for live command execution.",
    detail: "React Flow topology · xterm.js Kali terminal · multi session management",
    screenshot: "/screenshots/c2-framework.png",
    screenshotAlt: "C2 Framework Infrastructure Graph",
  },
  {
    id: "chatroom",
    step: "06",
    label: "Chatroom",
    icon: MessageSquare,
    color: "#00d4ff",
    title: "Team Chatroom",
    description:
      "Real-time encrypted team chat with file attachments, emoji picker, presence indicators, and message deletion. Coordinate live operations without leaving the platform.",
    detail: "E2E encrypted messaging · file attachments · emoji picker · presence indicators",
    screenshot: "/screenshots/team-chatroom.png",
    screenshotAlt: "Team Chatroom",
  },
  {
    id: "teams",
    step: "07",
    label: "Teams",
    icon: Users,
    color: "#00d4ff",
    title: "Teams Management",
    description:
      "Create and manage teams with role based access control (RBAC). Invite team members, manage permissions, and track team activity. Add team members to engagements, and manage their permissions.",
    detail: "RBAC · team management · team activity tracking",
    screenshot: "/screenshots/team.png",
    screenshotAlt: "Teams Management",
  }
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
                From ATT&CK coverage tracking to automated AI adversarial scanning to C2 framework visualization,
                SATLAS consolidates your entire red team workflow.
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

              {/* Right: Large Screenshot — terminal frame */}
              <div
                className="rounded-2xl overflow-hidden flex flex-col h-[500px]"
                style={{
                  border: `1px solid ${tab.color}28`,
                  boxShadow: `0 0 120px rgba(0,0,0,0.7), 0 0 60px ${tab.color}14`,
                  background: "#070c12",
                }}
              >
                {/* Terminal chrome bar */}
                <div
                  className="flex items-center gap-3 px-5 py-3.5 border-b border-white/[0.05] shrink-0"
                  style={{ background: "#0b1219" }}
                >
                  <div className="flex gap-2 shrink-0">
                    <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                    <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
                    <div className="w-3 h-3 rounded-full bg-[#28c840]" />
                  </div>
                  <div className="flex items-center gap-2 flex-1 min-w-0 bg-white/[0.04] rounded-md px-3 py-1.5">
                    <Terminal className="w-3 h-3 shrink-0" style={{ color: tab.color }} />
                    <span className="text-[11px] font-mono text-gray-500 truncate">
                      satlas.sandboxsecurity.io / {tab.id}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <div
                      className="w-2 h-2 rounded-full animate-pulse"
                      style={{ background: tab.color }}
                    />
                    <span
                      className="text-[10px] font-mono font-bold px-2 py-0.5 rounded"
                      style={{
                        color: tab.color,
                        border: `1px solid ${tab.color}40`,
                        background: `${tab.color}12`,
                      }}
                    >
                      LIVE
                    </span>
                  </div>
                </div>

                {/* Screenshot body — fills all remaining height + parallax + overlays */}
                <div className="relative flex-1 overflow-hidden min-h-0" style={{ background: "#070c12" }}>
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

                  {/* Scan line overlay */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.08) 2px, rgba(0,0,0,0.08) 4px)",
                    }}
                  />

                  {/* Top gradient */}
                  <div
                    className="absolute top-0 inset-x-0 h-10 pointer-events-none"
                    style={{ background: "linear-gradient(to bottom, #070c12, transparent)" }}
                  />
                  {/* Bottom gradient */}
                  <div
                    className="absolute bottom-0 inset-x-0 h-20 pointer-events-none"
                    style={{ background: "linear-gradient(to top, #070c12, transparent)" }}
                  />

                  {/* Step badge top-right */}
                  <div className="absolute top-3 right-3">
                    <span
                      className="text-[9px] font-mono font-bold backdrop-blur-sm px-2 py-0.5 rounded"
                      style={{
                        color: tab.color,
                        border: `1px solid ${tab.color}35`,
                        background: `${tab.color}12`,
                      }}
                    >
                      {tab.step} / {String(tabs.length).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Label bottom-left */}
                  <div className="absolute bottom-4 left-4 flex items-center gap-2">
                    <div
                      className="w-1.5 h-1.5 rounded-full animate-pulse"
                      style={{ background: tab.color }}
                    />
                    <span className="text-[10px] font-mono" style={{ color: tab.color }}>
                      {tab.title}
                    </span>
                  </div>

                  {/* Tab progress dots bottom-right */}
                  <div className="absolute bottom-4 right-4 flex items-center gap-1.5">
                    {tabs.map((_, i) => (
                      <div
                        key={i}
                        className="rounded-full transition-all duration-300"
                        style={{
                          width: i === activeIndex ? "16px" : "5px",
                          height: "5px",
                          background: i === activeIndex ? tab.color : "rgba(255,255,255,0.18)",
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Footer strip */}
                <div
                  className="px-5 py-2.5 border-t border-white/[0.04] flex items-center justify-between shrink-0"
                  style={{ background: "#0b1219" }}
                >
                  <div className="flex items-center gap-4 text-[10px] font-mono text-gray-600">
                    <span style={{ color: tab.color }}>● {tab.label.toUpperCase()}</span>
                    <span>{tab.detail.split("·")[0].trim()}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <BarChart3 className="w-3 h-3 text-[#7c3aed]" />
                    <span className="text-[10px] font-mono text-[#7c3aed]">Analytics</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ── CTA after all tabs ── */}
      <div className="relative bg-gradient-to-b from-[#07101a] to-[#050a0f] py-28">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00d4ff]/20 to-transparent" />
        <Link to="/signin" className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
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
        </Link>
      </div>
    </>
  );
}
