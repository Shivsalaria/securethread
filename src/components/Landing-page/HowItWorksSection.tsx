"use client";

import { useEffect, useRef, useState } from "react";
import {
  Rocket,
  Terminal,
  Map,
  BarChart3,
  ArrowRight,
  Brain,
  FileText,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const steps = [
  {
    step: "01",
    icon: Rocket,
    color: "#7c3aed",
    title: "Create an AI Red Team Engagement Profile",
    description:
      "Start by creating an Engagement Profile for your AI target LLM API, chatbot, computer vision system, or ML pipeline. Configure sub-profiles, assign your team, and SATLAS auto-assigns both ATT&CK and ATLAS navigators to every profile instantly.",
    detail: "Automatic dual-navigator assignment ATT&CK and ATLAS on every profile",
    terminalCmd: "$ satlas profile create --name 'GPT4-Adversarial' --target 'OpenAI API'",
    terminalOut: "✓ Profile created | ATLAS navigator assigned | ATT&CK navigator assigned",
    screenshot: "/screenshots/profile-creation.png",
    screenshotAlt: "AI Engagement Profile",
  },
  {
    step: "02",
    icon: Brain,
    color: "#ef4444",
    title: "Scope ATLAS AI Tactics & TTPs",
    description:
      "Open the ATLAS navigator and scope your target's AI attack surface. AI automatically picks the right TTPs for your target ML Model Access, AI Attack Staging, Prompt Injection, Training Data Extraction so you don't have to guess.",
    detail: "AI-Guided Precision Scoping AI selects the right ATLAS TTPs for your AI target",
    terminalCmd: "$ satlas atlas scope --tactic 'ml-attack-staging' --provider openai",
    terminalOut: "✓ 9 ATLAS techniques in scope | AI plan generated | Kill chain ready",
    screenshot: "/screenshots/atlas-dashboard.png",
    screenshotAlt: "ATLAS AI Navigator",
  },
  {
    step: "03",
    icon: Map,
    color: "#00d4ff",
    title: "Generate AI Attack Plan",
    description:
      "SATLAS AI generates a fully structured, step-by-step adversarial engagement strategy tailored to your scoped ATLAS TTPs and AI target profile. Output delivered in clean, team-ready markdown. Post-generation refinement to match your team's preference.",
    detail: "Plan tailored to your scoped TTPs natively compatible with ATLAS navigator",
    terminalCmd: "$ satlas plan generate --profile GPT4-Adversarial --framework atlas",
    terminalOut: "✓ Attack plan generated — 12 steps | Markdown exported | Navigator synced",
    screenshot: "/screenshots/attack-plan.png",
    screenshotAlt: "AI Attack Plan",
  },
  {
    step: "04",
    icon: Terminal,
    color: "#00ff9d",
    title: "Execute via Browser Terminal + 400+ Scripts",
    description:
      "Open the embedded Kali web terminal  no SSH, no VPN, no setup. Run 400+ pre-built ATLAS TTP scripts directly from the browser. AI recommends the right tool tied to your active ATLAS technique, factoring in your command history.",
    detail: "400+ pre-built ATLAS scripts fully functional browser terminal, pre-loaded tools",
    terminalCmd: "$ satlas atlas run --technique AML.T0054 --provider anthropic --intensity advanced",
    terminalOut: "[!] CRITICAL: Prompt injection vector confirmed safety bypass achieved",
    screenshot: "/screenshots/kali-terminal-2.png",
    screenshotAlt: "Red Team Lab Browser Terminal",
  },
  {
    step: "05",
    icon: FileText,
    color: "#f59e0b",
    title: "Kill Chain Visualization & Report",
    description:
      "Watch your AI attack kill chain build itself in real time auto-updating as techniques are completed. Review ATLAS coverage, engagement timeline, operator activity, and AI tool usage trends. Export comprehensive reports with mitigation and detection guidance per finding.",
    detail: "Auto-generated kill chain + full ATLAS coverage report with defensive guidance",
    terminalCmd: "$ satlas report --profile GPT4-Adversarial --format pdf --framework atlas",
    terminalOut: "✓ Report generated — 23 AI findings | 73% ATLAS coverage | Mitigations mapped",
    screenshot: "/screenshots/atlas-timeline.png",
    screenshotAlt: "Kill Chain & Analytics Dashboard",
  },
  {
    step: "06",
    icon: BarChart3,
    color: "#00d4ff",
    title: "Analytics Dashboard & Admin",
    description:
      "Review your engagement analytics dashboard  ATT&CK vs ATLAS comparison, top tactics, completion timeline, and tool usage charts. Export comprehensive reports with all findings, techniques, and remediation guidance.",
    detail: "Auto-generated report with full technique coverage map",
    terminalCmd: "$ satlas report --profile APT29-Sim --format pdf --framework both",
    terminalOut: "✓ Report generated — 47 findings, 42% ATT&CK coverage",
    screenshot: "/screenshots/dashboard.png",
    screenshotAlt: "Analytics Dashboard & Report",
  },
];

export default function HowItWorksSection({ onDemoOpen }: { onDemoOpen: () => void }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [tabProgress, setTabProgress] = useState(0);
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
      const continuous = p * steps.length;
      const newIdx = Math.min(steps.length - 1, Math.floor(continuous));
      setScrollProgress(continuous);
      setTabProgress(continuous - Math.floor(continuous));
      setActiveIndex(newIdx);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fade-out → fade-in on step change
  useEffect(() => {
    if (prevIndexRef.current === activeIndex) return;
    prevIndexRef.current = activeIndex;
    setContentVisible(false);
    const t = setTimeout(() => setContentVisible(true), 180);
    return () => clearTimeout(t);
  }, [activeIndex]);

  const handleStepClick = (i: number) => {
    if (!sectionRef.current) return;
    const sectionTop = sectionRef.current.offsetTop;
    const sectionHeight = sectionRef.current.offsetHeight - window.innerHeight;
    const targetScroll = sectionTop + (i / steps.length) * sectionHeight + 1;
    window.scrollTo({ top: targetScroll, behavior: "smooth" });
  };

  const step = steps[activeIndex];
  const StepIcon = step.icon;

  const parallaxY = tabProgress * -18;

  return (
    <>
      <div
        ref={sectionRef}
        className="relative"
        style={{ height: `${steps.length * 100}vh` }}
        id="how-it-works"
      >
        <div className="sticky top-0 h-screen overflow-hidden">
          {/* Backgrounds */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#050a0f] via-[#060d16] to-[#050a0f]" />
          <div className="absolute inset-0 cyber-grid-bg opacity-[0.15]" />

          {/* Scroll progress bar */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-white/[0.04] z-20">
            <div
              className="h-full rounded-full"
              style={{
                width: `${(scrollProgress / steps.length) * 100}%`,
                background: `linear-gradient(90deg, ${step.color}, ${step.color}99)`,
                boxShadow: `0 0 8px ${step.color}80`,
                transition: "width 0.08s linear, background 0.5s ease, box-shadow 0.5s ease",
              }}
            />
          </div>

          {/* Dynamic color glow */}
          <div
            className="absolute -right-32 top-1/2 w-[600px] h-[600px] rounded-full blur-[140px] opacity-[0.12] -translate-y-1/2 pointer-events-none"
            style={{
              background: step.color,
              transition: "background 0.6s ease",
            }}
          />
          <div
            className="absolute -left-32 bottom-0 w-[400px] h-[400px] rounded-full blur-[120px] opacity-[0.07] pointer-events-none"
            style={{
              background: step.color,
              transition: "background 0.6s ease",
            }}
          />

          <div className="relative h-full flex flex-col max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-10 pb-8 gap-6">

            {/* Header */}
            <div className="text-center space-y-4 shrink-0">
              <div className="flex justify-center">
                <span className="section-badge">
                  <Map className="w-3 h-3" />
                  How It Works
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-tight text-white">
                How SATLAS AI Red Teams{" "}
                <span className="text-gradient-cyan">AI Targets</span>
              </h2>
              <p className="text-base text-gray-500 max-w-xl mx-auto">
                From AI target profiling to ATLAS mapped findings SATLAS structures
                your entire adversarial AI red team engagement lifecycle in six structured steps.
              </p>
            </div>

            {/* Horizontal Step Pills */}
            <div className="flex items-center justify-center gap-2 shrink-0 flex-wrap">
              {steps.map((s, i) => {
                const Icon = s.icon;
                const isActive = i === activeIndex;
                return (
                  <button
                    key={s.step}
                    onClick={() => handleStepClick(i)}
                    className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer"
                    style={{
                      background: isActive ? `${s.color}18` : "rgba(255,255,255,0.04)",
                      border: `1px solid ${isActive ? s.color + "45" : "rgba(255,255,255,0.08)"}`,
                      color: isActive ? s.color : "#6b7280",
                      boxShadow: isActive ? `0 0 24px ${s.color}25` : "none",
                    }}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    Step {s.step}
                  </button>
                );
              })}
            </div>

            {/* Main content — text left, screenshot/terminal right */}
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
                      background: `${step.color}15`,
                      border: `1px solid ${step.color}35`,
                      boxShadow: `0 0 32px ${step.color}25`,
                    }}
                  >
                    <StepIcon className="w-8 h-8" style={{ color: step.color }} />
                  </div>
                  <div>
                    <span
                      className="text-xs font-mono font-bold tracking-[0.18em] uppercase block mb-1"
                      style={{ color: step.color }}
                    >
                      {step.step} / {String(steps.length).padStart(2, "0")}
                    </span>
                    <h3 className="text-3xl font-bold text-white leading-tight">
                      {step.title}
                    </h3>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-400 leading-relaxed text-[0.95rem]">
                  {step.description}
                </p>

                {/* Detail hint */}
                <div
                  className="flex items-start gap-3 px-4 py-3.5 rounded-xl"
                  style={{
                    background: `${step.color}08`,
                    border: `1px solid ${step.color}20`,
                  }}
                >
                  <ArrowRight
                    className="w-4 h-4 mt-0.5 shrink-0"
                    style={{ color: step.color }}
                  />
                  <span className="text-gray-400 text-sm leading-relaxed">{step.detail}</span>
                </div>

                {/* Progress dots with live fill */}
                <div className="flex items-center gap-2 pt-1">
                  {steps.map((s, i) => {
                    const isActive = i === activeIndex;
                    const isDone = i < activeIndex;
                    return (
                      <button
                        key={i}
                        onClick={() => handleStepClick(i)}
                        className="rounded-full cursor-pointer overflow-hidden relative"
                        style={{
                          width: isActive ? "36px" : "7px",
                          height: "7px",
                          background: isDone ? `${s.color}60` : "rgba(255,255,255,0.12)",
                          transition: "width 0.35s ease, background 0.4s ease",
                        }}
                      >
                        {isActive && (
                          <div
                            className="absolute inset-y-0 left-0 rounded-full"
                            style={{
                              width: `${tabProgress * 100}%`,
                              background: step.color,
                              transition: "width 0.08s linear",
                            }}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right: Screenshot or Terminal — unified terminal frame */}
              <div
                className="rounded-2xl overflow-hidden flex flex-col h-[500px]"
                style={{
                  border: `1px solid ${step.color}28`,
                  boxShadow: `0 0 120px rgba(0,0,0,0.7), 0 0 60px ${step.color}14`,
                  background: "#070c12",
                }}
              >
                {/* Terminal chrome bar — same for both screenshot & text */}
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
                    <Terminal className="w-3 h-3 shrink-0" style={{ color: step.color }} />
                    <span className="text-[11px] font-mono text-gray-500 truncate">
                      satlas@sandboxsecurity.ai — step {step.step} / {String(steps.length).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <div
                      className="w-2 h-2 rounded-full animate-pulse"
                      style={{ background: step.color }}
                    />
                    <span
                      className="text-[10px] font-mono font-bold px-2 py-0.5 rounded"
                      style={{
                        color: step.color,
                        border: `1px solid ${step.color}40`,
                        background: `${step.color}12`,
                      }}
                    >
                      {step.screenshot ? "LIVE" : "RUNNING"}
                    </span>
                  </div>
                </div>

                {step.screenshot ? (
                  /* Screenshot body with all overlays */
                  <div className="relative flex-1 overflow-hidden min-h-0" style={{ background: "#070c12" }}>
                    <img
                      src={step.screenshot}
                      alt={step.screenshotAlt}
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
                          color: step.color,
                          border: `1px solid ${step.color}35`,
                          background: `${step.color}12`,
                        }}
                      >
                        {step.step} / {String(steps.length).padStart(2, "0")}
                      </span>
                    </div>

                    {/* Label bottom-left */}
                    <div className="absolute bottom-4 left-4 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: step.color }} />
                      <span className="text-[10px] font-mono" style={{ color: step.color }}>
                        {step.screenshotAlt}
                      </span>
                    </div>

                    {/* Progress dots bottom-right */}
                    <div className="absolute bottom-4 right-4 flex items-center gap-1.5">
                      {steps.map((_, i) => (
                        <div
                          key={i}
                          className="rounded-full transition-all duration-300"
                          style={{
                            width: i === activeIndex ? "16px" : "5px",
                            height: "5px",
                            background: i === activeIndex ? step.color : "rgba(255,255,255,0.18)",
                          }}
                        />
                      ))}
                    </div>
                  </div>
                ) : (
                  /* Terminal text body */
                  <div className="relative flex-1 overflow-hidden min-h-0" style={{ background: "#070c12" }}>
                    <div className="flex-1 p-6 font-mono text-sm space-y-3 flex flex-col justify-center h-full">
                      <div className="text-xs leading-relaxed" style={{ color: step.color }}>
                        {step.terminalCmd}
                      </div>
                      <div
                        className="text-xs leading-relaxed"
                        style={{
                          color: step.terminalOut.startsWith("[!") ? "#ef4444" : "#00ff9d",
                        }}
                      >
                        {step.terminalOut}
                      </div>
                      <div className="flex items-center mt-2">
                        <span className="text-gray-600 text-xs">satlas@sandboxsecurity.ai:~$ </span>
                        <span className="inline-block w-2 h-3.5 bg-[#00d4ff] ml-0.5 animate-terminal-blink" />
                      </div>
                    </div>

                    {/* Step badge top-right */}
                    <div className="absolute top-3 right-3">
                      <span
                        className="text-[9px] font-mono font-bold px-2 py-0.5 rounded"
                        style={{
                          color: step.color,
                          border: `1px solid ${step.color}35`,
                          background: `${step.color}12`,
                        }}
                      >
                        {step.step} / {String(steps.length).padStart(2, "0")}
                      </span>
                    </div>

                    {/* Progress dots bottom-right */}
                    <div className="absolute bottom-4 right-4 flex items-center gap-1.5">
                      {steps.map((_, i) => (
                        <div
                          key={i}
                          className="rounded-full transition-all duration-300"
                          style={{
                            width: i === activeIndex ? "16px" : "5px",
                            height: "5px",
                            background: i === activeIndex ? step.color : "rgba(255,255,255,0.18)",
                          }}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Footer strip */}
                <div
                  className="px-5 py-2.5 border-t border-white/[0.04] flex items-center justify-between shrink-0"
                  style={{ background: "#0b1219" }}
                >
                  <div className="flex items-center gap-4 text-[10px] font-mono text-gray-600">
                    <span style={{ color: step.color }}>● SATLAS ACTIVE</span>
                    <span className="truncate max-w-[200px]">{step.detail.split("—")[0].trim()}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <BarChart3 className="w-3 h-3 text-[#7c3aed]" />
                    <span className="text-[10px] font-mono text-[#7c3aed]">Live</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* CTA after all steps */}
      <div className="relative bg-gradient-to-b from-[#07101a] to-[#050a0f] py-28">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00d4ff]/20 to-transparent" />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h3 className="text-3xl sm:text-4xl font-bold text-white">
            Ready to start your first AI red team engagement?
          </h3>
          <p className="text-gray-500 text-base">
            Six ATLAS-structured steps  from AI target scoping to kill chain visualization and final report.
          </p>
          <Button onClick={onDemoOpen} variant="glow-purple" size="lg" className="gap-2 h-12 px-8 text-base">
            <Rocket className="w-5 h-5" />
            Start Your First AI Red Team Engagement
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </>
  );
}
