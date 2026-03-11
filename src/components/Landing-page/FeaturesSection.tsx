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
    icon: Map,
    color: "#00d4ff",
    category: "Core",
    title: "Interactive  ATT&CK Matrix",
    description:
      "Full 14-tactic, 193+ technique interactive matrix. Mark techniques as in-scope or completed, add notes per technique, view progress bars and donut charts, and maintain a per-profile completion timeline.",
    highlight: true,
  },
  {
    icon: Terminal,
    color: "#00ff9d",
    category: "Core",
    title: "Embedded Kali Linux Terminal",
    description:
      "A full xterm.js Kali web terminal built directly into the platform. Run commands, manage multiple sessions, browse the filesystem, and execute attack tools — without switching windows or opening SSH.",
    highlight: true,
  },
  {
    icon: Brain,
    color: "#7c3aed",
    category: "AI/ML",
    title: " ATLAS AI Framework",
    description:
      "Dedicated  ATLAS matrix for AI/ML adversarial techniques. Coverage tracking for AI Model Access, AI Attack Staging, and more — same structured interface as ATT&CK.",
    highlight: false,
  },
  {
    icon: Swords,
    color: "#ef4444",
    category: "AI Security",
    title: "Automated AI Red Teaming",
    description:
      "Automated adversarial scanning against 20+ LLM providers — OpenAI, Anthropic, Google, Ollama, Azure, AWS Bedrock, Groq, HuggingFace, and custom HTTP. Multi-intensity scan modes with real-time status.",
    highlight: false,
  },
  {
    icon: Network,
    color: "#f59e0b",
    category: "Infrastructure",
    title: "C2 Infrastructure Graph",
    description:
      "Visual React Flow network graph for Command & Control infrastructure. Create frameworks, configure C2 nodes and origins, visualize topology, and view framework statistics — all in a real-time graph.",
    highlight: false,
  },
  {
    icon: GitBranch,
    color: "#00d4ff",
    category: "Planning",
    title: "AI-Powered Attack Planning",
    description:
      "AI generates and refines attack plans based on  ATT&CK and ATLAS frameworks. Get tool suggestions per technique, refine plans iteratively, and view suggestion history per engagement.",
    highlight: false,
  },
  {
    icon: MessageSquare,
    color: "#00ff9d",
    category: "Collaboration",
    title: "Real-Time Team Chat",
    description:
      "Socket.io-powered team chat with file attachments, emoji picker, online/offline presence, typing indicators, unread badges, and message deletion. Coordinate attacks within the platform.",
    highlight: false,
  },
  {
    icon: FileText,
    color: "#7c3aed",
    category: "Documentation",
    title: "Per-Technique Findings",
    description:
      "Create, edit, and track notes and findings tied to specific  techniques. Attach evidence files, set status (in-progress, complete), and paginate findings by tactic or attack path.",
    highlight: false,
  },
  {
    icon: BarChart3,
    color: "#f59e0b",
    category: "Analytics",
    title: "Engagement Dashboard",
    description:
      "Per-profile analytics: total findings, top tools used,  ATT&CK vs ATLAS coverage comparison, top tactics, recent activity timeline, and finding coverage charts powered by ECharts.",
    highlight: false,
  },
  {
    icon: Users,
    color: "#ef4444",
    category: "Admin",
    title: "User & License Management",
    description:
      "Role-based access (MEMBER / ADMIN / SUPER_ADMIN), user CRUD, license seat tracking with progress bars, expiration dates, feature flags, and Docker Compose deployment config export.",
    highlight: false,
  },
  {
    icon: Lock,
    color: "#00d4ff",
    category: "Security",
    title: "2FA & Audit Logs",
    description:
      "Full TOTP 2FA setup with QR code, backup codes, and regeneration. Paginated audit logs of all user actions with timestamp, action, status, and IP address. System logs for ops visibility.",
    highlight: false,
  },
  {
    icon: Globe,
    color: "#00ff9d",
    category: "Deployment",
    title: "Self-Hosted Backend",
    description:
      "Each organization deploys their own RTF backend. Users configure a custom host endpoint — the platform connects dynamically, enabling fully isolated, private red team environments.",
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
            Everything Your Red Team{" "}
            <span className="text-gradient-cyan">Needs in One Place</span>
          </h2>
          <p
            className={`text-lg text-gray-400 max-w-2xl mx-auto transition-all duration-500 delay-200 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            RTF replaces a stack of scattered tools with a single, structured platform —
            from  framework coverage to AI adversarial scanning, C2 management, and team collaboration.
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
