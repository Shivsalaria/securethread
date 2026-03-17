"use client";

import { useEffect, useRef, useState } from "react";
import {
  Terminal,
  Map,
  Swords,
  GitBranch,
  Users,
  Lock,
  Zap,
  BarChart3,
  Globe,
  MessageSquare,
  Network,
  Brain,
  FileText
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

const features = [
  {
    icon: Brain,
    color: "#7c3aed",
    category: "AI/ML",
    title: "ATLAS AI Framework",
    description:
      "Dedicated ATLAS matrix for AI/ML adversarial techniques the only officially recognized framework for AI threat modeling. Coverage tracking across all 11 AI tactics: ML Model Access, AI Attack Staging, Execution, and more.",
    highlight: true,
  },
  {
    icon: Swords,
    color: "#ef4444",
    category: "AI Security",
    title: "Automated AI Red Teaming",
    description:
      "400+ pre-built ATLAS TTP scripts for automated adversarial probing of AI and ML model APIs. Detects prompt injection, jailbreaking, safety bypass, system prompt leakage, and training data extraction across 20+ LLM providers.",
    highlight: true,
  },
  {
    icon: Map,
    color: "#00d4ff",
    category: "Core",
    title: "Interactive ATLAS TTP Matrix",
    description:
      "Full 14 tactics, 193+ techniques interactive matrix. Mark techniques as in scope or completed, add notes per technique, view progress bars and donut charts, and maintain a per engagement profile completion timeline.",
    highlight: false,
  },
  {
    icon: Terminal,
    color: "#00ff9d",
    category: "Core",
    title: "Browser Based Red Team Lab",
    description:
      "Fully functional browser based terminal no SSH, no VPN, no setup. Pre loaded with industry standard red team tools. Multi session support with persistent session storage, history maintained and recoverable across engagements.",
    highlight: false,
  },
  {
    icon: Network,
    color: "#f59e0b",
    category: "Core",
    title: "C2 Framework (Nodes Based)",
    description:
      "Visual hierarchical mapping of full C2 framework. Track team servers, listeners, redirectors, and relay nodes in one view. Monitor active beacon and implant connections during live operations.",
    highlight: true,
  },
  {
    icon: GitBranch,
    color: "#00d4ff",
    category: "Planning",
    title: "AI Generated Attack Plans",
    description:
      "AI generates a fully structured, step by step engagement strategy tailored to your scoped ATLAS TTPs. Output in clean team ready markdown, compatible with both ATT&CK and ATLAS navigators. Post-generation refinement supported.",
    highlight: false,
  },
  {
    icon: MessageSquare,
    color: "#00ff9d",
    category: "Collaboration",
    title: "Encrypted Operator Comms",
    description:
      "Dedicated team chat room per organization fully isolated. End to end encrypted messaging for maximum operational security. Secure file sharing directly within the engagement workspace, keeping sensitive comms off external channels.",
    highlight: false,
  },
  {
    icon: FileText,
    color: "#7c3aed",
    category: "Documentation",
    title: "Intelligence Ready Findings",
    description:
      "Structured finding creation for every engagement observation directly linked to ATT&CK or ATLAS technique IDs. Supports successful exploits, partial results, and passive observations. Keeps navigator coverage automatically in sync.",
    highlight: false,
  },
  {
    icon: BarChart3,
    color: "#f59e0b",
    category: "Analytics",
    title: "Kill Chain & Engagement Timeline Dashboard",
    description:
      "Auto-updating kill chain visualization driven by completed findings. Chronological TTP tracking with timestamps, durations, and progress. Tracks engagement velocity and provides leadership ready progress visibility without manual reporting.",
    highlight: false,
  },
  {
    icon: Users,
    color: "#ef4444",
    category: "Admin",
    title: "Precision Organization Control",
    description:
      "Role-based user provisioning with ADMIN and MEMBER access tiers. Live seat capacity monitoring, license lifecycle management with expiry visibility, and immutable audit logs capturing every login, action, and session.",
    highlight: false,
  },
  {
    icon: Lock,
    color: "#00d4ff",
    category: "Security",
    title: "Zero Trust Operator Access",
    description:
      "AI-verified identity with credential based secure onboarding. TOTP driven two-factor authentication for elite account protection. First login enforcement with mandatory password hardening. Admin controlled access provisioning.",
    highlight: false,
  },
  {
    icon: Globe,
    color: "#00ff9d",
    category: "Deployment",
    title: "Local Control & Secure On Prem Deployment",
    description:
      "Maintain full control with local or on prem deployments, reducing testing complexity while ensuring data privacy and compliance. Easily integrates with existing CI/CD and testing pipelines. Each org deploys their own isolated backend.",
    highlight: false,
  },
];

export default function FeaturesSection() {
  const { ref, inView } = useInView();

  return (
    <section className="relative py-32 overflow-hidden" id="features">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050a0f] to-[#07101a]" />
      <div className="absolute inset-0 cyber-grid-bg opacity-20" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#7c3aed]/20 to-transparent" />

      <div className="absolute top-1/3 left-0 w-64 h-64 bg-[#7c3aed] opacity-[0.04] blur-3xl rounded-full pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 w-64 h-64 bg-[#00d4ff] opacity-[0.04] blur-3xl rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={ref} className="text-center mb-16 space-y-5">
          <div
            className={`flex justify-center transition-all duration-500 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            <span className="section-badge">
              <Zap className="w-3 h-3" />
              Platform Features
            </span>
          </div>
          <h2
            className={`text-4xl text-gray-200 sm:text-5xl font-bold tracking-tight transition-all duration-500 delay-100 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            Purpose Built to{" "}
            <span className="text-gradient-cyan">AI Red Team</span>
          </h2>
          <p
            className={`text-lg text-gray-400 max-w-2xl mx-auto transition-all duration-500 delay-200 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            SATLAS is the only platform that combines ATLAS-structured AI red teaming with
            automated adversarial scanning, C2 framework visualization, and full engagement management all in one place.
          </p>
        </div>

        {/* Highlighted features */}
        <div
          className={`grid md:grid-cols-2 gap-5 mb-5 transition-all duration-500 delay-300 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        >
          {features
            .filter((f) => f.highlight)
            .map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="relative group rounded-xl p-7 border transition-all duration-300 hover:-translate-y-1"
                  style={{
                    background: `linear-gradient(135deg, ${feature.color}08 0%, transparent 60%)`,
                    borderColor: `${feature.color}20`,
                  }}
                >
                  <div
                    className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ boxShadow: `inset 0 0 40px ${feature.color}08` }}
                  />
                  <div className="relative z-10">
                    <div className="flex items-start gap-4 mb-4">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                        style={{
                          background: `${feature.color}12`,
                          border: `1px solid ${feature.color}25`,
                        }}
                      >
                        <Icon className="w-6 h-6" style={{ color: feature.color }} />
                      </div>
                      <div>
                        <span
                          className="text-xs font-semibold tracking-wider uppercase px-2 py-0.5 rounded"
                          style={{
                            color: feature.color,
                            background: `${feature.color}10`,
                          }}
                        >
                          {feature.category}
                        </span>
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              );
            })}
        </div>

        {/* Regular features grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features
            .filter((f) => !f.highlight)
            .map((feature, i) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className={`glass-card-hover rounded-xl p-5 transition-all duration-500 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                  style={{ transitionDelay: `${400 + i * 60}ms` }}
                >
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center mb-3"
                    style={{
                      background: `${feature.color}10`,
                      border: `1px solid ${feature.color}20`,
                    }}
                  >
                    <Icon className="w-4.5 h-4.5" style={{ color: feature.color }} />
                  </div>
                  <span
                    className="text-[10px] font-bold tracking-wider uppercase mb-2 block"
                    style={{ color: feature.color }}
                  >
                    {feature.category}
                  </span>
                  <h3 className="text-sm font-semibold text-white mb-2 leading-snug">
                    {feature.title}
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
        </div>
      </div>
    </section>
  );
}
