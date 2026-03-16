"use client";

import { useEffect, useRef, useState } from "react";
import {
  Shield,
  Swords,
  Building2,
  Brain,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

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

const useCases = [
  {
    icon: Swords,
    color: "#00d4ff",
    audience: "Red Team Professionals",
    title: "Structured Adversary Simulation",
    description:
      "Professional red teamers need purpose-built tooling to conduct structured adversary simulations against real targets. RTF provides the full ATT&CK matrix, embedded Kali terminal, C2 graph, and per-technique finding documentation to deliver elite red team operations.",
    benefits: [
      "Full ATT&CK coverage tracking (14 tactics, 193+ techniques)",
      "Embedded Kali Linux web terminal — no SSH needed",
      "Visual C2 framework with node management",
      "Per-technique notes, findings, and evidence attachments",
      "AI-generated attack plans per tactic/technique",
      "Completion timeline and coverage analytics dashboard",
    ],
    quote:
      "RTF replaced Notion, Cobalt Strike UI, and our tracking spreadsheet. Everything is in one place now — technique coverage, findings, and the terminal.",
    role: "Red Team Lead, Global Security Firm",
    bgGradient: "from-[#00d4ff]/5 to-transparent",
    borderColor: "#00d4ff",
    stats: [
      { value: "14", label: "ATT&CK Tactics" },
      { value: "193+", label: "Techniques" },
      { value: "100%", label: "Coverage Tracked" },
    ],
  },
  {
    icon: Brain,
    color: "#7c3aed",
    audience: "AI Security Teams",
    title: "AI/LLM Adversarial Testing",
    description:
      "AI security researchers and red teamers testing LLM systems need a framework built specifically for AI threats. RTF integrates ATLAS with automated adversarial scanning across 20+ providers — from OpenAI to on-premise Ollama deployments.",
    benefits: [
      "ATLAS matrix for AI/ML adversarial techniques",
      "Automated scans against 20+ LLM providers",
      "Intensity modes: Fast / Medium / Advanced",
      "Security levels: Low / Medium / High / Critical",
      "YAML-based custom HTTP endpoint configuration",
      "Real-time scan status with auto-refresh every 5s",
    ],
    quote:
      "We can now run structured ATLAS assessments against our LLM stack with the same rigor we apply to infrastructure — finally.",
    role: "AI Security Researcher, Fortune 100",
    bgGradient: "from-[#7c3aed]/5 to-transparent",
    borderColor: "#7c3aed",
    stats: [
      { value: "20+", label: "LLM Providers" },
      { value: "38+", label: "ATLAS Techniques" },
      { value: "4", label: "Scan Intensity Levels" },
    ],
  },
  {
    icon: Building2,
    color: "#ef4444",
    audience: "Enterprise Security Teams",
    title: "Continuous Red Team Operations",
    description:
      "Enterprise security operations centers need structured, repeatable red team workflows with team collaboration, role-based access, license management, and audit trails. RTF is self-hosted with full organizational controls built in.",
    benefits: [
      "Role-based access: MEMBER / ADMIN / SUPER_ADMIN",
      "Real-time team chat with file attachments",
      "Multi-profile concurrent engagements per team",
      "License seat tracking + Docker Compose deployment",
      "Full audit logs with timestamp, action, IP tracking",
      "2FA enforcement and TOTP setup for all users",
    ],
    quote:
      "Having coverage tracking, team chat, and a Kali terminal all in one self-hosted platform gave us full control over our red team operations.",
    role: "CISO, Enterprise Technology Company",
    bgGradient: "from-[#ef4444]/5 to-transparent",
    borderColor: "#ef4444",
    stats: [
      { value: "3", label: "User Roles" },
      { value: "100%", label: "Self-Hosted" },
      { value: "∞", label: "Concurrent Profiles" },
    ],
  },
  {
    icon: Shield,
    color: "#00ff9d",
    audience: "Penetration Testers",
    title: "Structured Pentest Documentation",
    description:
      "Penetration testers need to map every finding back to a technique and generate professional reports. RTF provides per-technique finding creation, evidence attachment, and structured engagement documentation built around ATT&CK.",
    benefits: [
      "Per-technique findings with title, description, status",
      "File attachment and evidence storage per finding",
      "Findings grouped by tactic/technique/subtechnique path",
      "AI tool suggestion per technique",
      "Scope suggestion for engagement planning",
      "Export-ready reports with full ATT&CK mapping",
    ],
    quote:
      "Every finding I create is automatically tied to its technique. My reports are more complete and clients actually understand them now.",
    role: "Senior Penetration Tester, Consulting Firm",
    bgGradient: "from-[#00ff9d]/5 to-transparent",
    borderColor: "#00ff9d",
    stats: [
      { value: "Linked", label: "ATT&CK Findings" },
      { value: "AI", label: "Tool Suggestions" },
      { value: "Clean", label: "Report Output" },
    ],
  },
];

export default function UseCasesSection() {
  const { ref, inView } = useInView();
  const [active, setActive] = useState(0);

  return (
    <section className="relative py-32 overflow-hidden" id="use-cases">
      <div className="absolute inset-0 bg-gradient-to-b from-[#07101a] to-[#050a0f]" />
      <div className="absolute inset-0 cyber-grid-bg opacity-20" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00d4ff]/20 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={ref} className="text-center mb-16 space-y-5">
          <div
            className={`flex justify-center transition-all duration-500 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            <span className="section-badge">
              <Shield className="w-3 h-3" />
              Use Cases
            </span>
          </div>
          <h2
            className={`text-4xl text-gray-200 sm:text-5xl font-bold tracking-tight transition-all duration-500 delay-100 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            Who Uses{" "}
            <span className="text-gradient-cyan">Satlas</span>
          </h2>
          <p
            className={`text-lg text-gray-400 max-w-2xl mx-auto transition-all duration-500 delay-200 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            From solo penetration testers to enterprise SOCs — Satlas serves every
            offensive security professional who needs structure, coverage, and automation.
          </p>
        </div>

        {/* Tab buttons */}
        <div
          className={`flex flex-wrap justify-center gap-2 mb-12 transition-all duration-500 delay-300 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        >
          {useCases.map((uc, i) => {
            const Icon = uc.icon;
            return (
              <button
                key={uc.audience}
                onClick={() => setActive(i)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  active === i
                    ? "text-white"
                    : "bg-white/[0.03] border border-white/[0.06] text-gray-400 hover:text-white hover:bg-white/[0.06]"
                }`}
                style={
                  active === i
                    ? {
                        background: `${uc.color}10`,
                        border: `1px solid ${uc.color}30`,
                        color: uc.color,
                      }
                    : {}
                }
              >
                <Icon className="w-4 h-4" />
                {uc.audience}
              </button>
            );
          })}
        </div>

        {/* Active use case */}
        {useCases.map((uc, i) => {
          if (i !== active) return null;
          const Icon = uc.icon;
          return (
            <div
              key={uc.audience}
              className="grid lg:grid-cols-2 gap-10 items-start animate-fade-up"
            >
              {/* Content */}
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{
                      background: `${uc.color}12`,
                      border: `1px solid ${uc.color}25`,
                    }}
                  >
                    <Icon className="w-6 h-6" style={{ color: uc.color }} />
                  </div>
                  <div>
                    <div
                      className="text-xs font-bold tracking-wider uppercase"
                      style={{ color: uc.color }}
                    >
                      {uc.audience}
                    </div>
                    <h3 className="text-2xl font-bold text-white">{uc.title}</h3>
                  </div>
                </div>

                <p className="text-gray-400 leading-relaxed">{uc.description}</p>

                <ul className="space-y-3">
                  {uc.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-center gap-3">
                      <CheckCircle2
                        className="w-4 h-4 shrink-0"
                        style={{ color: uc.color }}
                      />
                      <span className="text-sm text-gray-300">{benefit}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  size="sm"
                  className="gap-2"
                  style={{
                    background: uc.color,
                    color: "#050a0f",
                    boxShadow: `0 0 20px ${uc.color}30`,
                  }}
                >
                  <Link to="/signin"><Button>Start</Button></Link>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Button>
              </div>

              {/* Quote / Visual */}
              <div className="space-y-6">
                {/* Quote card */}
                <div
                  className="p-8 rounded-2xl relative overflow-hidden"
                  style={{
                    background: `linear-gradient(135deg, ${uc.color}06 0%, transparent 70%)`,
                    border: `1px solid ${uc.color}15`,
                  }}
                >
                  <div
                    className="text-6xl font-serif leading-none mb-4 opacity-20"
                    style={{ color: uc.color }}
                  >
                    "
                  </div>
                  <p className="text-lg text-gray-300 leading-relaxed italic mb-6">
                    {uc.quote}
                  </p>
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
                      style={{ background: `${uc.color}20`, color: uc.color }}
                    >
                      {uc.role[0]}
                    </div>
                    <span className="text-sm text-gray-500">{uc.role}</span>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4">
                  {uc.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="text-center p-4 rounded-xl"
                      style={{
                        background: `${uc.color}06`,
                        border: `1px solid ${uc.color}12`,
                      }}
                    >
                      <div
                        className="text-xl font-bold mb-1"
                        style={{ color: uc.color }}
                      >
                        {stat.value}
                      </div>
                      <div className="text-xs text-gray-600">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
