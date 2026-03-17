"use client";

import { useEffect, useRef, useState } from "react";
import {
  Shield,
  Terminal,
  Brain,
  Network,
  MessageSquare,
  BarChart3,
  Map,
  Users,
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

const stats = [
  { value: "11", label: "ATLAS AI Tactics", color: "#7c3aed" },
  { value: "400+", label: "AI Attack Scripts", color: "#ef4444" },
  { value: "20+", label: "LLM Providers Tested", color: "#00d4ff" },
  { value: "65%+", label: "AI Risk Mitigated", color: "#00ff9d" },
];

const modules = [
  { icon: Shield, label: "Automated AI Red Teaming", color: "#ef4444", desc: "AI red teaming modules" },
  { icon: Brain, label: "ATLAS AI", color: "#7c3aed", desc: "11 AI tactics interactive matrix" },
  { icon: Map, label: "ATT&CK", color: "#00d4ff", desc: "14 tactics interactive matrix" },
  { icon: Terminal, label: "Kali Terminal", color: "#00ff9d", desc: "Browser based terminal" },
  { icon: Network, label: "C2 Framework", color: "#f59e0b", desc: "Nodes based C2 framework" },
  { icon: MessageSquare, label: "Team Chat", color: "#00d4ff", desc: "E2E encrypted operator comms" },
  { icon: BarChart3, label: "Analytics", color: "#7c3aed", desc: "Kill chain & coverage dashboard" },
  { icon: Users, label: "Admin Panel", color: "#00ff9d", desc: "RBAC, licenses, audit logs" },
];

export default function StatsSection() {
  const { ref, inView } = useInView();

  return (
    <section className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050a0f] to-[#070c12]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00d4ff]/15 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#7c3aed]/15 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stats row */}
        <div
          ref={ref}
          className={`grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 transition-all duration-500 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="text-center p-6 rounded-xl transition-all duration-500"
              style={{
                background: `${stat.color}06`,
                border: `1px solid ${stat.color}15`,
                transitionDelay: `${i * 80}ms`,
              }}
            >
              <div
                className="text-4xl font-black mb-2"
                style={{ color: stat.color }}
              >
                {stat.value}
              </div>
              <div className="text-sm text-gray-500 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Modules strip */}
        <div
          className={`transition-all duration-500 delay-300 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        >
          <div className="text-center mb-8">
            <p className="text-xs text-gray-600 font-mono uppercase tracking-widest">
              All Modules Included in SATLAS AI First Red Team Platform
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {modules.map((mod, i) => {
              const Icon = mod.icon;
              return (
                <div
                  key={mod.label}
                  className={`flex flex-col items-center gap-2 p-4 rounded-xl border transition-all duration-500 hover:-translate-y-0.5 cursor-default group ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
                  style={{
                    background: `${mod.color}05`,
                    borderColor: `${mod.color}15`,
                    transitionDelay: `${400 + i * 50}ms`,
                  }}
                >
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-200"
                    style={{
                      background: `${mod.color}12`,
                      border: `1px solid ${mod.color}25`,
                    }}
                  >
                    <Icon className="w-4 h-4" style={{ color: mod.color }} />
                  </div>
                  <div className="text-center">
                    <div className="text-xs font-semibold text-white leading-tight">
                      {mod.label}
                    </div>
                    <div className="text-[10px] text-gray-600 mt-0.5 leading-tight hidden sm:block">
                      {mod.desc}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
