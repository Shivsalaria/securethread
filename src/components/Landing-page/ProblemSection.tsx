"use client";

import { useEffect, useRef, useState } from "react";
import { AlertTriangle, GitBranch, Eye, Cpu, Wifi, Layers, Users } from "lucide-react";

const problems = [
  {
    icon: Layers,
    color: "#ef4444",
    bgColor: "rgba(239,68,68,0.08)",
    borderColor: "rgba(239,68,68,0.2)",
    title: "Fragmented Tooling",
    description:
      "Red teams juggle Cobalt Strike, Burp Suite, Metasploit, Notion, spreadsheets, and Slack just to run a single engagement. There's no single pane of glass to plan, execute, and document.",
    severity: "CRITICAL",
    severityColor: "#ef4444",
    stat: "8–12 tools",
    statLabel: "used per average red team engagement",
  },
  {
    icon: GitBranch,
    color: "#f59e0b",
    bgColor: "rgba(245,158,11,0.08)",
    borderColor: "rgba(245,158,11,0.2)",
    title: "No Structured Methodology",
    description:
      "Security teams lack structured ATT&CK coverage tracking. Ad-hoc testing leaves entire tactic categories untested, leading to blind spots in your adversary simulation.",
    severity: "HIGH",
    severityColor: "#f59e0b",
    stat: "89% of teams",
    statLabel: "lack formal ATT&CK coverage tracking",
  },
  {
    icon: Cpu,
    color: "#7c3aed",
    bgColor: "rgba(124,58,237,0.08)",
    borderColor: "rgba(124,58,237,0.2)",
    title: "No AI / LLM Attack Capability",
    description:
      "Traditional red team tools were built for infrastructure, not AI systems. Testing LLMs for prompt injection, jailbreaks, and data extraction requires a completely different approach.",
    severity: "HIGH",
    severityColor: "#7c3aed",
    stat: "0 tools",
    statLabel: "in most red teams can test LLM models",
  },
  {
    icon: Wifi,
    color: "#06b6d4",
    bgColor: "rgba(6,182,212,0.08)",
    borderColor: "rgba(6,182,212,0.2)",
    title: "C2 Infrastructure Blindness",
    description:
      "Command & Control infrastructure is complex. Without visual topology management, tracking C2 nodes, origins, and connectivity across an engagement becomes nearly impossible.",
    severity: "CRITICAL",
    severityColor: "#ef4444",
    stat: "C2 complexity",
    statLabel: "growing 200% per year in red team ops",
  },
  {
    icon: Users,
    color: "#00ff9d",
    bgColor: "rgba(0,255,157,0.08)",
    borderColor: "rgba(0,255,157,0.2)",
    title: "Poor Team Collaboration",
    description:
      "Red team members use external chat apps, shared spreadsheets, and email threads to coordinate attacks. Context is lost, findings go undocumented, and ops security suffers.",
    severity: "HIGH",
    severityColor: "#f59e0b",
    stat: "3–5 hrs/week",
    statLabel: "wasted on coordination per operator",
  },
  {
    icon: Eye,
    color: "#f59e0b",
    bgColor: "rgba(245,158,11,0.08)",
    borderColor: "rgba(245,158,11,0.2)",
    title: "Incomplete Finding Documentation",
    description:
      "Evidence, notes, and findings are scattered across files, screenshots, and chats. Tying each finding back to a specific technique for reporting is a manual, error-prone process.",
    severity: "MEDIUM",
    severityColor: "#f59e0b",
    stat: "40% of findings",
    statLabel: "are under-documented in final reports",
  },
];

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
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

export default function ProblemSection() {
  const { ref, inView } = useInView();

  return (
    <section className="relative py-32 overflow-hidden" id="problem">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050a0f] via-[#070c12] to-[#050a0f]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-500/20 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={ref} className="text-center mb-16 space-y-5">
          <div
            className={`flex justify-center transition-all duration-500 ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <span
              className="section-badge"
              style={{
                background: "rgba(239,68,68,0.08)",
                borderColor: "rgba(239,68,68,0.25)",
                color: "#ef4444",
              }}
            >
              <AlertTriangle className="w-3 h-3" />
              The Problem
            </span>
          </div>

          <h2
            className={`text-4xl text-gray-200 sm:text-5xl font-bold tracking-tight transition-all duration-500 delay-100 ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            Red Teaming Is{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-400">
              Still Broken.
            </span>
          </h2>

          <p
            className={`text-lg text-gray-400 max-w-2xl mx-auto transition-all duration-500 delay-200 ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            Modern adversary simulation demands structured methodology, AI attack capability,
            and real-time team coordination. Most platforms deliver none of these.
          </p>
        </div>

        {/* Problem Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {problems.map((problem, i) => {
            const Icon = problem.icon;
            return (
              <div
                key={problem.title}
                className={`relative rounded-xl border p-6 transition-all duration-500 group cursor-default ${
                  inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{
                  background: problem.bgColor,
                  borderColor: problem.borderColor,
                  transitionDelay: `${i * 80}ms`,
                }}
              >
                <div
                  className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    boxShadow: `inset 0 0 30px ${problem.color}10`,
                  }}
                />

                <div className="flex items-center justify-between mb-4">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ background: `${problem.color}15` }}
                  >
                    <Icon
                      className="w-5 h-5"
                      style={{ color: problem.color }}
                    />
                  </div>
                  <span
                    className="text-[10px] font-bold tracking-widest px-2 py-1 rounded border"
                    style={{
                      color: problem.severityColor,
                      borderColor: `${problem.severityColor}30`,
                      background: `${problem.severityColor}10`,
                    }}
                  >
                    {problem.severity}
                  </span>
                </div>

                <h3 className="text-base font-semibold text-white mb-2 leading-snug">
                  {problem.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">
                  {problem.description}
                </p>

                <div
                  className="pt-4 border-t"
                  style={{ borderColor: `${problem.color}15` }}
                >
                  <div
                    className="text-sm font-bold"
                    style={{ color: problem.color }}
                  >
                    {problem.stat}
                  </div>
                  <div className="text-xs text-gray-600">{problem.statLabel}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom callout */}
        <div
          className={`mt-16 text-center transition-all duration-500 delay-500 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div className="inline-flex items-center gap-3 px-6 py-4 rounded-xl border border-red-500/20 bg-red-500/5">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-sm text-gray-400">
              The attack surface is expanding faster than teams can adapt.{" "}
              <span className="text-white font-medium">
                Red teams need a unified, structured response.
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
