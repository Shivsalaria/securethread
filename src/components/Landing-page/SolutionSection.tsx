import { useEffect, useRef, useState } from "react";
import {
  ShieldCheck,
  Brain,
  Swords,
  FileSearch,
  Lightbulb,
  GitBranch,
  Activity,
  Zap,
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

const atlasPillars = [
  {
    icon: Brain,
    color: "#7c3aed",
    title: "ATLAS AI Framework",
    description:
      "Dedicated  ATLAS matrix for AI/ML adversarial attacks. Coverage tracking for all AI tactics — from ML Model Access to AI Attack Staging — with the same structured interface as ATT&CK.",
  },
  {
    icon: Swords,
    color: "#ef4444",
    title: "400+ AI Attack Scripts",
    description:
      "Pre-built testing scripts covering every ATLAS TTP. Detects prompt injection, jailbreaking, safety bypass, system prompt leakage, and training data extraction — one click execution.",
  },
  {
    icon: GitBranch,
    color: "#00d4ff",
    title: "AI-Generated Attack Plans",
    description:
      "AI generates a fully structured, step-by-step engagement strategy tailored to your ATLAS TTPs. Output delivered in clean markdown, compatible with both ATT&CK and ATLAS navigators.",
  },
  {
    icon: Activity,
    color: "#00ff9d",
    title: "Live Kill Chain Visualization",
    description:
      "Graphical kill chain visualization tied to ATLAS engagement scope. Auto-syncs with findings the moment a technique is completed — watch your AI attack narrative build in real time.",
  },
  {
    icon: FileSearch,
    color: "#f59e0b",
    title: "Per-Technique Playbooks",
    description:
      "Living playbooks for every ATLAS technique. Default SATLAS instructions pre-loaded, fully editable by operators — transforms static techniques into dynamic, team-aware engagement guides.",
  },
  {
    icon: Lightbulb,
    color: "#7c3aed",
    title: "AI Tool Recommendations",
    description:
      "Context-aware tool and command suggestions tied to the active ATLAS technique. AI factors in operator command history and path-aware intelligence for smarter, faster recommendations.",
  },
];

const atlasTactics = [
  { phase: "01", name: "Reconnaissance", color: "#00d4ff", desc: "ML target & infrastructure mapping" },
  { phase: "02", name: "Resource Development", color: "#00d4ff", desc: "AI attack capability setup" },
  { phase: "03", name: "Initial Access", color: "#7c3aed", desc: "Gaining access to AI systems" },
  { phase: "04", name: "ML Model Access", color: "#7c3aed", desc: "Accessing target ML models" },
  { phase: "05", name: "Execution", color: "#f59e0b", desc: "Running adversarial payloads" },
  { phase: "06", name: "Persistence", color: "#f59e0b", desc: "Maintaining AI system foothold" },
  { phase: "07", name: "Discovery", color: "#ef4444", desc: "Enumerating AI system internals" },
  { phase: "08", name: "Collection", color: "#ef4444", desc: "Extracting training data & outputs" },
  { phase: "09", name: "ML Attack Staging", color: "#ef4444", desc: "Crafting adversarial inputs" },
  { phase: "10", name: "Exfiltration", color: "#ef4444", desc: "Data and model extraction" },
  { phase: "11", name: "Impact", color: "#00ff9d", desc: "AI system degradation & manipulation" },
];

export default function SolutionSection() {
  const { ref, inView } = useInView();

  return (
    <>
      {/* ── SATLAS AI Red Teaming Solution ── */}
      <section className="relative py-32 overflow-hidden" id="solution">
        <div className="absolute inset-0 bg-gradient-to-b from-[#050a0f] to-[#07101a]" />
        <div className="absolute inset-0 cyber-grid-bg opacity-40" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#7c3aed] opacity-[0.04] blur-3xl rounded-full pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">

            {/* Left: Content */}
            <div ref={ref} className="space-y-8">
              <div className={`transition-all duration-500 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
                <span className="section-badge">
                  <ShieldCheck className="w-3 h-3" />
                  The Solution
                </span>
              </div>

              <h2 className={`text-4xl sm:text-5xl font-bold tracking-tight transition-all duration-500 delay-100 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
                <span className="text-[#7c3aed]">SATLAS</span>
                <span className="text-white"> — We Red Team</span>
                <br />
                <span className="text-white">the </span>
                <span className="text-gradient-cyan">AI Itself.</span>
              </h2>

              <p className={`text-lg text-gray-400 leading-relaxed transition-all duration-500 delay-200 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
                <span className="text-[#00d4ff] font-medium">Sandbox Security SATLAS</span> is the
                purpose-built adversarial AI testing framework. While traditional red teams attack
                networks and endpoints, we attack{" "}
                <span className="text-white font-medium">AI models, LLM APIs, chatbots, computer
                vision systems, and ML inference pipelines</span> — using structured  ATLAS
                techniques to surface risks invisible to conventional security tools.
              </p>

              {/* ATLAS 11 Tactics */}
              <div className={`space-y-1.5 transition-all duration-500 delay-300 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
                <div className="text-xs text-gray-600 font-mono uppercase tracking-wider mb-3 flex items-center gap-2">
                  <Brain className="w-3 h-3 text-[#7c3aed]" />
                   ATLAS — 11 AI/ML Adversarial Tactics
                </div>
                {atlasTactics.map((tactic, i) => (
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
                      className="flex-1 h-7 rounded-md flex items-center px-3 text-xs font-medium justify-between"
                      style={{
                        background: `${tactic.color}06`,
                        border: `1px solid ${tactic.color}12`,
                        color: `${tactic.color}cc`,
                      }}
                    >
                      <span>{tactic.name}</span>
                      <span className="text-[10px] opacity-50 hidden sm:block">{tactic.desc}</span>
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

                <div className="mt-4 grid grid-cols-2 gap-2">
                  <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-[#7c3aed]/20 bg-[#7c3aed]/05">
                    <Swords className="w-3.5 h-3.5 text-[#ef4444]" />
                    <span className="text-xs text-gray-500">400+ ATLAS attack scripts</span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-[#00d4ff]/20 bg-[#00d4ff]/05">
                    <Zap className="w-3.5 h-3.5 text-[#00d4ff]" />
                    <span className="text-xs text-gray-500">20+ LLM providers supported</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: ATLAS pillars grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {atlasPillars.map((pillar, i) => {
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
                      <Icon className="w-4 h-4" style={{ color: pillar.color }} />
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
    </>
  );
}
