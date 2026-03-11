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
    color: "#00d4ff",
    title: "Create an Engagement Profile",
    description:
      "Start by creating an Engagement Profile with your target name, description, and sub-profiles. Set up your team and configure your self-hosted backend endpoint. Satlas organizes every engagement as a separate, isolated profile.",
    detail: "Supports multiple concurrent engagement profiles per team",
    terminalCmd: "$ satlas profile create --name 'APT29-Sim' --target 'Acme Corp'",
    terminalOut: "✓ Profile created | Sub-profiles: 3 | Team: 5 operators",
    screenshot: null,
    screenshotAlt: "",
  },
  {
    step: "02",
    icon: Map,
    color: "#7c3aed",
    title: "Map ATT&CK & ATLAS",
    description:
      "Open the interactive ATT&CK matrix and mark techniques in-scope. Add notes per technique, set coverage goals, and use the AI Attack Plan generator to get technique recommendations. For AI targets, activate ATLAS.",
    detail: "14 ATT&CK tactics + ATLAS AI framework with full subtechnique detail",
    terminalCmd: "$ satlas attack map --tactic 'initial-access' --scope all",
    terminalOut: "✓ 9 techniques in scope | AI plan generated",
    screenshot: "/screenshots/attack-dashboard.png",
    screenshotAlt: "ATT&CK Dashboard",
  },
  {
    step: "03",
    icon: Terminal,
    color: "#00ff9d",
    title: "Execute via Kali Terminal + C2",
    description:
      "Open the embedded Kali web terminal to run attack commands directly from your browser. Manage C2 infrastructure in the visual React Flow graph — configure nodes, set origins, and monitor topology without switching tools.",
    detail: "xterm.js terminal + React Flow C2 topology, all in-browser",
    terminalCmd: "$ satlas terminal --session kali-0x9f | c2 nodes --list",
    terminalOut: "✓ Terminal live | C2 nodes: 3 active, 1 origin",
    screenshot: "/screenshots/kali-terminal-2.png",
    screenshotAlt: "Kali Linux Terminal — Live Session",
  },
  {
    step: "04",
    icon: Brain,
    color: "#ef4444",
    title: "Run Automated AI Red Teaming",
    description:
      "For AI/LLM targets, launch Automated AI Red Teaming scans from the ATLAS module. Select your LLM provider, configure scan intensity and security level, and watch findings populate in real-time with auto-refresh every 5 seconds.",
    detail: "Supports 20+ providers: OpenAI, Anthropic, Google, Ollama, and more",
    terminalCmd: "$ satlas atlas scan --provider anthropic --model claude-3 --intensity advanced",
    terminalOut: "[!] CRITICAL: Prompt injection vector confirmed",
    screenshot: "/screenshots/atlas-dashboard.png",
    screenshotAlt: "ATLAS AI Dashboard",
  },
  {
    step: "05",
    icon: FileText,
    color: "#f59e0b",
    title: "Document Findings per Technique",
    description:
      "For every technique, create structured findings with title, description, status, and file attachments. Evidence is tied directly to the specific tactic/technique/subtechnique path for clean, traceable reporting.",
    detail: "Findings grouped by attack path, filterable by tactic/technique",
    terminalCmd: "$ satlas findings add --technique T1566.001 --severity critical",
    terminalOut: "✓ Finding #47 saved — T1566.001 Spearphishing Attachment",
    screenshot: null,
    screenshotAlt: "",
  },
  {
    step: "06",
    icon: BarChart3,
    color: "#00d4ff",
    title: "Analyze Dashboard & Report",
    description:
      "Review your engagement analytics dashboard — ATT&CK vs ATLAS comparison, top tactics, completion timeline, and tool usage charts. Export comprehensive reports with all findings, techniques, and remediation guidance.",
    detail: "Auto-generated report with full technique coverage map",
    terminalCmd: "$ satlas report --profile APT29-Sim --format pdf --framework both",
    terminalOut: "✓ Report generated — 47 findings, 42% ATT&CK coverage",
    screenshot: "/screenshots/dashboard.png",
    screenshotAlt: "Analytics Dashboard & Report",
  },
];

export default function HowItWorksSection() {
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
                From Profile Creation to{" "}
                <span className="text-gradient-cyan">Final Report</span>
              </h2>
              <p className="text-base text-gray-500 max-w-xl mx-auto">
                Satlas structures your entire red team engagement lifecycle — from initial
                scoping to coverage tracking, attack execution, and documented findings.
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

              {/* Right: Screenshot or Terminal */}
              <div
                className="rounded-2xl overflow-hidden flex flex-col h-[500px]"
                style={{
                  border: `1px solid ${step.color}28`,
                  boxShadow: `0 0 100px rgba(0,0,0,0.7), 0 0 50px ${step.color}14`,
                  background: "#080d12",
                }}
              >
                {step.screenshot ? (
                  <>
                    {/* Browser chrome */}
                    <div
                      className="flex items-center gap-3 px-4 py-3 border-b shrink-0"
                      style={{ background: "#0c1520", borderColor: `${step.color}18` }}
                    >
                      <div className="flex gap-1.5 shrink-0">
                        <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                        <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
                        <div className="w-3 h-3 rounded-full bg-[#28c840]" />
                      </div>
                      <div className="flex-1 bg-white/[0.05] rounded-md px-3 py-1.5 text-[11px] font-mono text-gray-500 flex items-center gap-2 min-w-0">
                        <div
                          className="w-2 h-2 rounded-full shrink-0 animate-pulse"
                          style={{ background: step.color }}
                        />
                        <span className="truncate">app.satlas.io — step {step.step}</span>
                      </div>
                      <span
                        className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-md shrink-0"
                        style={{
                          color: step.color,
                          background: `${step.color}18`,
                          border: `1px solid ${step.color}35`,
                        }}
                      >
                        LIVE
                      </span>
                    </div>

                    {/* Screenshot with parallax */}
                    <div className="relative flex-1 overflow-hidden min-h-0">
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
                      <div
                        className="absolute bottom-0 left-0 right-0 h-20 pointer-events-none"
                        style={{ background: "linear-gradient(to top, #080d12, transparent)" }}
                      />
                    </div>
                  </>
                ) : (
                  <>
                    {/* Terminal chrome */}
                    <div
                      className="flex items-center gap-3 px-4 py-3 border-b shrink-0"
                      style={{ background: "#0c1520", borderColor: `${step.color}18` }}
                    >
                      <div className="flex gap-1.5 shrink-0">
                        <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                        <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
                        <div className="w-3 h-3 rounded-full bg-[#28c840]" />
                      </div>
                      <span className="ml-1 text-xs font-mono text-gray-500">
                        satlas — step {step.step}
                      </span>
                      <div className="ml-auto flex items-center gap-2">
                        <div
                          className="w-2 h-2 rounded-full animate-pulse"
                          style={{ background: step.color }}
                        />
                        <span
                          className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-md"
                          style={{
                            color: step.color,
                            background: `${step.color}18`,
                            border: `1px solid ${step.color}35`,
                          }}
                        >
                          RUNNING
                        </span>
                      </div>
                    </div>

                    {/* Terminal body */}
                    <div className="flex-1 p-6 font-mono text-sm space-y-3 flex flex-col justify-center">
                      <div style={{ color: step.color }}>{step.terminalCmd}</div>
                      <div
                        style={{
                          color: step.terminalOut.startsWith("[!") ? "#ef4444" : "#00ff9d",
                        }}
                      >
                        {step.terminalOut}
                      </div>
                      <div className="flex items-center mt-2">
                        <span className="text-gray-600 text-xs">satlas@redteam:~$ </span>
                        <span className="inline-block w-2 h-3.5 bg-[#00d4ff] ml-0.5 animate-terminal-blink" />
                      </div>
                    </div>
                  </>
                )}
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
            Ready to run your first engagement?
          </h3>
          <p className="text-gray-500 text-base">
            Six steps from scoping to final report — structured, traceable, and fully in-browser.
          </p>
          <Button variant="glow-purple" size="lg" className="gap-2 h-12 px-8 text-base">
            <Rocket className="w-5 h-5" />
            Start Your First Engagement
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </>
  );
}
