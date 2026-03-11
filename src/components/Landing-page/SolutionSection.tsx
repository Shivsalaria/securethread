"use client";

import { useEffect, useRef, useState } from "react";
import {
  Map,
  Swords,
  ShieldCheck,
  Terminal,
  Network,
  Brain,
  MessageSquare,
} from "lucide-react";

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, inView };
}

const pillars = [
  {
    icon: Map,
    color: "#00d4ff",
    title: "ATT&CK Matrix",
    description:
      "Full interactive ATT&CK matrix covering all 14 tactics and 193+ techniques. Track completion, scope, and notes per technique with per-profile persistence.",
  },
  {
    icon: Brain,
    color: "#7c3aed",
    title: "ATLAS for AI",
    description:
      "Dedicated ATLAS framework for AI/ML adversarial attacks. Test AI models using the officially recognized AI threat matrix alongside traditional ATT&CK.",
  },
  {
    icon: Terminal,
    color: "#00ff9d",
    title: "Embedded Kali Terminal",
    description:
      "A full xterm.js Kali Linux web terminal integrated directly into the platform. Run commands, manage sessions, browse the file system — no SSH needed.",
  },
  {
    icon: Network,
    color: "#f59e0b",
    title: "C2 Infrastructure Graph",
    description:
      "Visual React Flow network graph for your Command & Control infrastructure. Create, configure, and manage C2 nodes and origins with real-time topology.",
  },
  {
    icon: Swords,
    color: "#ef4444",
    title: "Automated AI Red Teaming",
    description:
      "Automated adversarial scanning against 20+ LLM providers — OpenAI, Anthropic, Google, Ollama, Azure, AWS Bedrock and more. Multi-intensity scan modes.",
  },
  {
    icon: MessageSquare,
    color: "#00d4ff",
    title: "Real-Time Team Chat",
    description:
      "Socket.io-powered team chat with file attachments, presence indicators, emoji picker, and unread badges. Coordinate attacks without leaving the platform.",
  },
];

const attackTactics = [
  { phase: "01", name: "Reconnaissance", color: "#00d4ff" },
  { phase: "02", name: "Resource Development", color: "#00d4ff" },
  { phase: "03", name: "Initial Access", color: "#7c3aed" },
  { phase: "04", name: "Execution", color: "#7c3aed" },
  { phase: "05", name: "Persistence", color: "#f59e0b" },
  { phase: "06", name: "Privilege Escalation", color: "#f59e0b" },
  { phase: "07", name: "Defense Evasion", color: "#ef4444" },
  { phase: "08", name: "Credential Access", color: "#ef4444" },
  { phase: "09", name: "Discovery", color: "#ef4444" },
  { phase: "10", name: "Lateral Movement", color: "#ef4444" },
  { phase: "11", name: "Collection", color: "#ef4444" },
  { phase: "12", name: "Command & Control", color: "#ef4444" },
  { phase: "13", name: "Exfiltration", color: "#ef4444" },
  { phase: "14", name: "Impact", color: "#00ff9d" },
];

export default function SolutionSection() {
  const { ref, inView } = useInView();

  return (
    <section className="relative py-32 overflow-hidden" id="solution">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050a0f] to-[#07101a]" />
      <div className="absolute inset-0 cyber-grid-bg opacity-40" />

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#00d4ff] opacity-[0.03] blur-3xl rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Content */}
          <div ref={ref} className="space-y-8">
            <div
              className={`transition-all duration-500 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            >
              <span className="section-badge">
                <ShieldCheck className="w-3 h-3" />
                The Solution
              </span>
            </div>

            <h2
              className={`text-4xl text-blue-400 sm:text-5xl font-bold tracking-tight transition-all duration-500 delay-100 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            >
              Introducing{" "}
              <span className="text-white"> — Satlas</span>
              <br />
              <span className="text-white">Framework</span>
            </h2>

            <p
              className={`text-lg text-gray-400 leading-relaxed transition-all duration-500 delay-200 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            >
              RTF by{" "}
              <span className="text-[#00d4ff] font-medium">Sandbox Security</span>{" "}
              is the complete Red Team Operations Platform — built on ATT&CK
              and ATLAS. Plan, execute, and document adversarial simulations
              with a structured, repeatable methodology trusted by offensive security teams.
            </p>

            {/* ATT&CK 14 Tactics */}
            <div
              className={`space-y-1.5 transition-all duration-500 delay-300 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            >
              <div className="text-xs text-gray-600 font-mono uppercase tracking-wider mb-3">
                ATT&CK — 14 Tactics, Full Coverage
              </div>
              {attackTactics.map((tactic, i) => (
                <div
                  key={tactic.phase}
                  className="flex items-center gap-3 group"
                  style={{ transitionDelay: `${300 + i * 40}ms` }}
                >
                  <div
                    className="w-7 h-7 rounded-md flex items-center justify-center text-[10px] font-mono font-bold shrink-0"
                    style={{
                      color: tactic.color,
                      background: `${tactic.color}10`,
                      border: `1px solid ${tactic.color}25`,
                    }}
                  >
                    {tactic.phase}
                  </div>
                  <div
                    className="flex-1 h-7 rounded-md flex items-center px-3 text-xs font-medium"
                    style={{
                      background: `${tactic.color}06`,
                      border: `1px solid ${tactic.color}12`,
                      color: `${tactic.color}cc`,
                    }}
                  >
                    {tactic.name}
                  </div>
                  <div
                    className="w-1.5 h-1.5 rounded-full"
                    style={{
                      background: tactic.color,
                      boxShadow: `0 0 4px ${tactic.color}`,
                    }}
                  />
                </div>
              ))}
              <div className="mt-3 flex items-center gap-2 px-3 py-2 rounded-lg border border-[#7c3aed]/20 bg-[#7c3aed]/05">
                <Brain className="w-3.5 h-3.5 text-[#7c3aed]" />
                <span className="text-xs text-gray-500">+ ATLAS for AI/ML adversarial attacks</span>
              </div>
            </div>
          </div>

          {/* Right: Pillars grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {pillars.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className={`glass-card-hover rounded-xl p-5 transition-all duration-500 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                  style={{ transitionDelay: `${100 + i * 80}ms` }}
                >
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center mb-3"
                    style={{
                      background: `${pillar.color}12`,
                      border: `1px solid ${pillar.color}25`,
                    }}
                  >
                    <Icon className="w-4.5 h-4.5" style={{ color: pillar.color }} />
                  </div>
                  <h3 className="text-sm font-semibold text-white mb-1.5 leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
