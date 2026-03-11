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

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionScrollHeight = sectionRef.current.offsetHeight - window.innerHeight;
      if (sectionScrollHeight <= 0) return;
      const scrolled = Math.max(0, -rect.top);
      const p = Math.min(1, scrolled / sectionScrollHeight);
      const newIdx = Math.min(steps.length - 1, Math.floor(p * steps.length));
      setActiveIndex(newIdx);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const step = steps[activeIndex];
  const StepIcon = step.icon;

  return (
    <>
      <div
        ref={sectionRef}
        className="relative"
        style={{ height: `${steps.length * 100}vh` }}
        id="how-it-works"
      >
        <div className="sticky top-0 h-screen overflow-hidden flex flex-col">
          {/* Backgrounds */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#050a0f] to-[#07101a]" />
          <div className="absolute inset-0 cyber-grid-bg opacity-20" />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00ff9d]/20 to-transparent" />

          <div className="relative flex-1 flex flex-col max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 gap-6 min-h-0">

            {/* Header */}
            <div className="text-center space-y-3 shrink-0">
              <div className="flex justify-center">
                <span className="section-badge">
                  <Map className="w-3 h-3" />
                  How It Works
                </span>
              </div>
              <h2 className="text-3xl text-gray-200 sm:text-4xl font-bold tracking-tight">
                From Profile Creation to{" "}
                <span className="text-gradient-cyan">Final Report</span>
                <br className="hidden sm:block" />
                {" "}in One Platform
              </h2>
              <p className="text-sm text-gray-400 max-w-lg mx-auto">
                Satlas structures your entire red team engagement lifecycle — from initial
                scoping to coverage tracking, attack execution, and documented findings.
              </p>
            </div>

            {/* Main Content */}
            <div className="flex-1 grid lg:grid-cols-[320px_1fr] gap-8 min-h-0">

              {/* Left: Steps List */}
              <div className="hidden lg:flex flex-col justify-center gap-1.5">
                {steps.map((s, i) => {
                  const Icon = s.icon;
                  const isActive = i === activeIndex;
                  const isDone = i < activeIndex;

                  return (
                    <div
                      key={s.step}
                      className="flex items-center gap-3.5 px-4 py-3 rounded-xl transition-all duration-400 relative overflow-hidden"
                      style={{
                        background: isActive ? `${s.color}07` : "transparent",
                        borderLeft: `3px solid ${isActive ? s.color : "transparent"}`,
                      }}
                    >
                      {/* Icon */}
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-all duration-300"
                        style={{
                          background: isActive
                            ? `${s.color}18`
                            : isDone
                            ? `${s.color}08`
                            : "rgba(255,255,255,0.03)",
                          border: `1px solid ${
                            isActive
                              ? `${s.color}35`
                              : isDone
                              ? `${s.color}18`
                              : "rgba(255,255,255,0.07)"
                          }`,
                          boxShadow: isActive ? `0 0 12px ${s.color}20` : "none",
                        }}
                      >
                        <Icon
                          className="w-4 h-4 transition-all duration-300"
                          style={{
                            color: isActive ? s.color : isDone ? `${s.color}55` : "#374151",
                          }}
                        />
                      </div>

                      {/* Text */}
                      <div>
                        <div
                          className="text-[10px] font-mono font-bold mb-0.5 transition-colors duration-300"
                          style={{ color: isActive ? s.color : "#2d3748" }}
                        >
                          STEP {s.step}
                        </div>
                        <div
                          className="text-sm font-medium leading-tight transition-colors duration-300"
                          style={{
                            color: isActive ? "#fff" : isDone ? "#6b7280" : "#374151",
                          }}
                        >
                          {s.title}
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
                {/* Large step number watermark */}
                <div
                  className="absolute -top-6 -right-2 text-[140px] font-bold font-mono leading-none select-none pointer-events-none"
                  style={{ color: `${step.color}07` }}
                >
                  {step.step}
                </div>

                <div className="relative space-y-5">
                  {/* Step header */}
                  <div className="flex items-center gap-4">
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
                      style={{
                        background: `${step.color}15`,
                        border: `1px solid ${step.color}30`,
                        boxShadow: `0 0 24px ${step.color}18`,
                      }}
                    >
                      <StepIcon className="w-7 h-7" style={{ color: step.color }} />
                    </div>
                    <div>
                      <span
                        className="text-xs font-mono font-bold tracking-widest"
                        style={{ color: step.color }}
                      >
                        STEP {step.step} / 06
                      </span>
                      <h3 className="text-2xl font-bold text-white leading-tight">
                        {step.title}
                      </h3>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-400 leading-relaxed text-sm">
                    {step.description}
                  </p>

                  {/* Detail hint */}
                  <div
                    className="flex items-center gap-2.5 px-4 py-3 rounded-xl text-sm"
                    style={{
                      background: `${step.color}08`,
                      border: `1px solid ${step.color}18`,
                    }}
                  >
                    <ArrowRight
                      className="w-4 h-4 shrink-0"
                      style={{ color: step.color }}
                    />
                    <span className="text-gray-400 text-xs">{step.detail}</span>
                  </div>

                  {/* Screenshot or Terminal */}
                  {step.screenshot ? (
                    <div
                      className="rounded-xl overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.5)]"
                      style={{ border: `1px solid ${step.color}20` }}
                    >
                      {/* Browser chrome */}
                      <div
                        className="flex items-center gap-2.5 px-3 py-2.5 border-b"
                        style={{ background: "#0c1520", borderColor: `${step.color}15` }}
                      >
                        <div className="flex gap-1.5 shrink-0">
                          <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                          <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                          <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                        </div>
                        <div className="flex-1 bg-white/[0.05] rounded px-2.5 py-1 text-[10px] font-mono text-gray-500 flex items-center gap-1.5 min-w-0">
                          <div
                            className="w-1.5 h-1.5 rounded-full shrink-0 animate-pulse"
                            style={{ background: step.color }}
                          />
                          <span className="truncate">app.satlas.io — step {step.step}</span>
                        </div>
                        <span className="text-[10px] font-mono shrink-0" style={{ color: step.color }}>
                          LIVE
                        </span>
                      </div>
                      {/* Screenshot */}
                      <div className="relative bg-[#080d12] overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={step.screenshot}
                          alt={step.screenshotAlt}
                          className="w-full object-cover object-top"
                          style={{ maxHeight: "220px" }}
                        />
                        <div
                          className="absolute bottom-0 left-0 right-0 h-10 pointer-events-none"
                          style={{ background: "linear-gradient(to top, #080d12, transparent)" }}
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="terminal-window">
                      <div className="terminal-header">
                        <div className="terminal-dot bg-[#ff5f57]" />
                        <div className="terminal-dot bg-[#febc2e]" />
                        <div className="terminal-dot bg-[#28c840]" />
                        <span className="ml-3 text-xs font-mono text-gray-600">
                          satlas — step {step.step}
                        </span>
                        <div className="ml-auto flex items-center gap-2">
                          <div
                            className="w-2 h-2 rounded-full animate-pulse"
                            style={{ background: step.color }}
                          />
                          <span className="text-[10px] font-mono" style={{ color: step.color }}>
                            RUNNING
                          </span>
                        </div>
                      </div>
                      <div className="p-5 font-mono text-sm space-y-2">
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
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA — appears after scrolling through all steps */}
      <div className="relative bg-gradient-to-b from-[#07101a] to-[#050a0f] py-20">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00ff9d]/20 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Button variant="glow-purple" className="gap-2">
            <Rocket className="w-5 h-5" />
            Start Your First Engagement
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </>
  );
}
