"use client";

import { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  Building2,
  ChevronRight,
  Server,
  Lock,
  Users,
  Shield,
  BarChart3,
  MessageSquare,
  Key,
  Network,
  FileText,
  Zap,
  ArrowRight,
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
  "ATT&CK matrix — 14 tactics, 193+ techniques",
  "ATLAS AI/ML adversarial framework",
  "Automated AI Red Teaming — 20+ LLM providers",
  "C2 Framework (Nodes-based)",
  "Embedded Kali Linux web terminal",
  "Unlimited engagement profiles",
  "Unlimited team members",
  "Role-based access (MEMBER / ADMIN / SUPER_ADMIN)",
  "Self-hosted backend — Docker Compose export",
  "Real-time encrypted team chat with attachments",
  "Full audit logs + system logs viewer",
  "Two-factor authentication (TOTP + backup codes)",
  "License & seat management dashboard",
  "Executive analytics — ATT&CK vs ATLAS comparison",
  "99.9% uptime SLA",
  "Dedicated customer success manager",
];

const compareRows = [
  { feature: "ATT&CK Matrix (14 tactics, 193+ techniques)", icon: Shield, value: true },
  { feature: "ATLAS AI Framework", icon: Shield, value: true },
  { feature: "Kali Linux Web Terminal", icon: Shield, value: true },
  { feature: "Automated AI Red Teaming (20+ LLMs)", icon: Zap, value: true },
  { feature: "C2 Framework (Nodes-based)", icon: Network, value: true },
  { feature: "Engagement Profiles", icon: FileText, value: "Unlimited" },
  { feature: "Team Members", icon: Users, value: "Unlimited" },
  { feature: "Real-Time Team Chat", icon: MessageSquare, value: true },
  { feature: "Role-Based Access Control", icon: Users, value: true },
  { feature: "Self-Hosted Deployment", icon: Server, value: true },
  { feature: "Docker Compose Config Export", icon: Server, value: true },
  { feature: "Full Audit Logs + System Logs", icon: FileText, value: true },
  { feature: "Two-Factor Authentication (TOTP)", icon: Lock, value: true },
  { feature: "License & Seat Management", icon: Key, value: true },
  { feature: "Executive Analytics Dashboard", icon: BarChart3, value: true },
  { feature: "Uptime SLA", icon: Zap, value: "99.9%" },
  { feature: "Dedicated Support", icon: Building2, value: true },
];

export default function PricingSection({ onDemoOpen }: { onDemoOpen: () => void }) {
  const { ref, inView } = useInView();

  return (
    <section className="relative py-32 overflow-hidden" id="pricing">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050a0f] to-[#07101a]" />
      <div className="absolute inset-0 cyber-grid-bg opacity-20" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#7c3aed]/30 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#7c3aed] opacity-[0.04] blur-3xl rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div ref={ref} className="text-center mb-16 space-y-5">
          <div className={`flex justify-center gap-3 transition-all duration-500 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
            <span
              className="section-badge"
              style={{ background: "rgba(124,58,237,0.08)", borderColor: "rgba(124,58,237,0.25)", color: "#a78bfa" }}
            >
              <Building2 className="w-3 h-3" />
              Pricing
            </span>
            <span
              className="section-badge"
              style={{ background: "rgba(0,255,157,0.06)", borderColor: "rgba(0,255,157,0.2)", color: "#00ff9d" }}
            >
              <Server className="w-3 h-3" />
              On-Premises Only
            </span>
          </div>

          <h2 className={`text-4xl text-gray-200 sm:text-5xl font-bold tracking-tight transition-all duration-500 delay-100 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
            Enterprise Plan —{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7c3aed] to-[#00d4ff]">
              Self-Hosted
            </span>
          </h2>

          <p className={`text-lg text-gray-400 max-w-2xl mx-auto transition-all duration-500 delay-200 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
            Satlas Framework is available exclusively as an{" "}
            <span className="text-white font-medium">Enterprise, on-premises deployment</span>.
            Your data never leaves your infrastructure — fully self-hosted within your environment.
          </p>
        </div>

        {/* Enterprise Plan Card */}
        <div className={`transition-all duration-500 delay-300 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div
            className="relative rounded-2xl overflow-hidden"
            style={{
              background: "linear-gradient(135deg, rgba(124,58,237,0.08) 0%, rgba(0,212,255,0.04) 100%)",
              border: "1px solid rgba(124,58,237,0.3)",
              boxShadow: "0 0 60px rgba(124,58,237,0.1), 0 0 120px rgba(0,212,255,0.05)",
            }}
          >
            {/* Top accent line */}
            <div className="h-1 w-full bg-gradient-to-r from-[#7c3aed] via-[#00d4ff] to-[#00ff9d]" />

            <div className="grid lg:grid-cols-[1fr_1.2fr] gap-0">
              {/* Left: Plan Info */}
              <div className="p-10 lg:border-r border-white/[0.06]">
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ background: "rgba(124,58,237,0.15)", border: "1px solid rgba(124,58,237,0.3)" }}
                  >
                    <Building2 className="w-6 h-6 text-[#a78bfa]" />
                  </div>
                  <div>
                    <div className="text-xs font-mono font-bold text-[#a78bfa] tracking-widest mb-0.5">
                      ENTERPRISE PLAN
                    </div>
                    <div className="text-white font-bold text-lg">Satlas Framework</div>
                  </div>
                </div>

                <div className="mb-6">
                  <div className="text-5xl font-black text-white mb-1">Custom</div>
                  <div className="text-gray-500 text-sm">Pricing based on team size & requirements</div>
                </div>

                <p className="text-gray-400 text-sm leading-relaxed mb-8">
                  For security operations centers needing a fully self-hosted, on-premises red team platform
                  with complete data isolation, compliance controls, and unlimited team scale.
                </p>

                {/* On-premises highlight */}
                <div
                  className="flex items-start gap-3 p-4 rounded-xl mb-8"
                  style={{ background: "rgba(0,255,157,0.06)", border: "1px solid rgba(0,255,157,0.15)" }}
                >
                  <Server className="w-4 h-4 text-[#00ff9d] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-[#00ff9d] mb-1">On-Premises Deployment</div>
                    <div className="text-xs text-gray-500 leading-relaxed">
                      Deploy within your own infrastructure via Docker Compose.
                      Zero data leaves your environment — fully air-gapped compatible.
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <Button
                    size="lg"
                    className="w-full gap-2"
                    style={{
                      background: "linear-gradient(135deg, #7c3aed, #6d28d9)",
                      boxShadow: "0 0 20px rgba(124,58,237,0.3)",
                    }}
                    onClick={onDemoOpen}
                  >
                    <Building2 className="w-4 h-4" />
                    Request Enterprise Demo
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                  <Button onClick={onDemoOpen} variant="outline" size="lg" className="w-full gap-2">
                    <ArrowRight className="w-4 h-4" />
                    Contact Sales
                  </Button>
                </div>

                <div className="mt-6 flex flex-col gap-2 text-xs text-gray-600">
                  <span className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#00ff9d]" /> No vendor lock-in</span>
                  <span className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#00ff9d]" /> Air-gapped deployment supported</span>
                  <span className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#00ff9d]" /> Dedicated onboarding & support</span>
                </div>
              </div>

              {/* Right: Feature List */}
              <div className="p-10">
                <div className="text-xs font-mono font-bold text-[#a78bfa] tracking-widest mb-6">
                  EVERYTHING INCLUDED
                </div>
                <div className="grid sm:grid-cols-2 gap-x-6 gap-y-3">
                  {enterpriseFeatures.map((feature) => (
                    <div key={feature} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#7c3aed] shrink-0 mt-0.5" />
                      <span className="text-xs text-gray-400 leading-relaxed">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Compare Plans — Enterprise Only */}
        <div className={`mt-20 transition-all duration-500 delay-500 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="text-center mb-10 space-y-3">
            <h3 className="text-2xl text-gray-200 font-bold">Compare Plans</h3>
            <p className="text-sm text-gray-500">
              Full feature breakdown — Enterprise is the only available plan.
            </p>
          </div>

          <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(124,58,237,0.15)" }}>
            {/* Table header */}
            <div
              className="grid grid-cols-[1fr_200px] gap-4 px-6 py-4 border-b"
              style={{ background: "rgba(124,58,237,0.08)", borderColor: "rgba(124,58,237,0.15)" }}
            >
              <div className="text-xs font-mono text-gray-500 uppercase tracking-widest">Feature</div>
              <div className="text-center">
                <div className="text-xs font-mono font-bold text-[#a78bfa] tracking-widest">ENTERPRISE</div>
                <div className="text-[10px] text-gray-600 mt-0.5">Self-Hosted · On-Premises</div>
              </div>
            </div>

            {/* Table rows */}
            <div className="divide-y divide-white/[0.04]">
              {compareRows.map((row, i) => {
                const Icon = row.icon;
                return (
                  <div
                    key={row.feature}
                    className="grid grid-cols-[1fr_200px] gap-4 px-6 py-3.5 transition-colors hover:bg-white/[0.02]"
                    style={{ background: i % 2 === 1 ? "rgba(255,255,255,0.01)" : "transparent" }}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className="w-3.5 h-3.5 text-gray-600 shrink-0" />
                      <span className="text-sm text-gray-400">{row.feature}</span>
                    </div>
                    <div className="flex items-center justify-center">
                      {row.value === true ? (
                        <CheckCircle2 className="w-4 h-4 text-[#7c3aed]" />
                      ) : (
                        <span
                          className="text-xs font-semibold px-2.5 py-0.5 rounded-full"
                          style={{ background: "rgba(124,58,237,0.12)", color: "#a78bfa" }}
                        >
                          {row.value}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Table footer CTA */}
            <div
              className="px-6 py-5 flex items-center justify-between border-t"
              style={{ background: "rgba(124,58,237,0.05)", borderColor: "rgba(124,58,237,0.15)" }}
            >
              <div>
                <div className="text-sm font-semibold text-white">Ready to deploy Satlas?</div>
                <div className="text-xs text-gray-500 mt-0.5">Contact us for a custom quote and onboarding.</div>
              </div>
              <Button onClick={onDemoOpen} size="sm" className="gap-2 shrink-0" style={{ background: "rgba(124,58,237,0.8)" }}>
                <Building2 className="w-3.5 h-3.5" />
                Get Enterprise Access
                <ChevronRight className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
