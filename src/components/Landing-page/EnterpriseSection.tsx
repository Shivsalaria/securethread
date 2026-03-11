"use client";

import { useEffect, useRef, useState } from "react";
import {
  Building2,
  Users,
  MessageSquare,
  FileText,
  Key,
  BarChart3,
  ChevronRight,
  Zap,
  Lock,
  Network,
  Server,
} from "lucide-react";
import { Button } from "@/components/ui/button";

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

const enterpriseFeatures = [
  {
    icon: Server,
    color: "#00d4ff",
    title: "Self-Hosted Deployment",
    description:
      "Deploy your own RTF backend within your infrastructure. Each organization runs an isolated instance — your data never leaves your environment. Configure via Docker Compose, downloadable from the admin panel.",
  },
  {
    icon: Users,
    color: "#7c3aed",
    title: "Role-Based Access Control",
    description:
      "Three-tier role system: MEMBER (engagement access), ADMIN (user management + logs), and SUPER_ADMIN (full platform control). Assign roles, manage users, and control permissions from the Teams panel.",
  },
  {
    icon: MessageSquare,
    color: "#00ff9d",
    title: "Encrypted Team Chat",
    description:
      "Socket.io-powered real-time chat with file attachments, emoji picker, presence indicators, and message deletion. Coordinate live operations without leaving the platform.",
  },
  {
    icon: FileText,
    color: "#ef4444",
    title: "Audit Logs",
    description:
      "Paginated audit trail of all user and platform actions — timestamp, action description, success/fail status, and IP address. Essential for compliance and post-operation review.",
  },
  {
    icon: Key,
    color: "#f59e0b",
    title: "License & Seat Management",
    description:
      "Track license key, seat usage vs. total with a live progress bar, expiration dates, and feature flags — all from the admin panel. Export Docker Compose config for deployment.",
  },
  {
    icon: Lock,
    color: "#00d4ff",
    title: "Two-Factor Authentication",
    description:
      "Per-user TOTP 2FA with QR code setup, backup codes, code regeneration, and disable flows. Admins can view 2FA adoption across the organization in the Teams dashboard.",
  },
  {
    icon: Network,
    color: "#7c3aed",
    title: "C2 Infrastructure Management",
    description:
      "Create and manage multiple C2 frameworks with visual topology graphs. Configure nodes, set origins, view framework statistics — all isolated per engagement profile.",
  },
  {
    icon: BarChart3,
    color: "#00ff9d",
    title: "Executive Analytics Dashboard",
    description:
      "Per-profile analytics with ATT&CK vs ATLAS coverage comparison, top tactics, completion timelines, recent activity, and finding distribution charts via ECharts.",
  },
];


export default function EnterpriseSection() {
  const { ref, inView } = useInView();

  return (
    <section className="relative py-32 overflow-hidden" id="enterprise">
      <div className="absolute inset-0 bg-gradient-to-b from-[#07101a] via-[#050a0f] to-[#07101a]" />
      <div className="absolute inset-0 cyber-grid-bg opacity-30" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#7c3aed]/30 to-transparent" />

      <div className="absolute top-1/2 right-0 w-96 h-96 bg-[#7c3aed] opacity-[0.05] blur-3xl rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={ref} className="text-center mb-16 space-y-5">
          <div
            className={`flex justify-center transition-all duration-500 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            <span
              className="section-badge"
              style={{
                background: "rgba(124,58,237,0.08)",
                borderColor: "rgba(124,58,237,0.25)",
                color: "#a78bfa",
              }}
            >
              <Building2 className="w-3 h-3" />
              Enterprise
            </span>
          </div>
          <h2
            className={`text-4xl text-gray-200 sm:text-5xl font-bold tracking-tight transition-all duration-500 delay-100 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            Built for Red Team{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7c3aed] to-[#00d4ff]">
              Operations at Scale
            </span>
          </h2>
          <p
            className={`text-lg text-gray-400 max-w-2xl mx-auto transition-all duration-500 delay-200 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            RTF Enterprise gives security operations centers the controls, compliance features,
            and self-hosted deployment model to run structured red team operations at any scale.
          </p>
        </div>

        {/* Enterprise features grid */}
        <div
          className={`grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-20 transition-all duration-500 delay-300 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        >
          {enterpriseFeatures.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className={`glass-card-hover rounded-xl p-5 transition-all duration-500 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: `${300 + i * 60}ms` }}
              >
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center mb-3"
                  style={{
                    background: `${feature.color}10`,
                    border: `1px solid ${feature.color}20`,
                  }}
                >
                  <Icon className="w-4 h-4" style={{ color: feature.color }} />
                </div>
                <h3 className="text-sm font-semibold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className={`mt-8 text-center flex flex-wrap gap-4 justify-center transition-all duration-500 delay-500 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <Button size="lg" variant="glow-purple" className="gap-2">
            <Building2 className="w-4 h-4" />
            Request Enterprise Demo
            <ChevronRight className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="lg" className="gap-2">
            <Zap className="w-4 h-4" />
            View Full Pricing
          </Button>
        </div>
      </div>
    </section>
  );
}
