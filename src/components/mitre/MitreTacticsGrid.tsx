import React, { useState } from 'react';
import { MitreDataset } from '@/redux/types/Mitre';
import { ScrollArea } from '@/components/ui/scroll-area';
// import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { CheckCircle2, Shield, Layers } from 'lucide-react';

interface RecentUpdate {
  tacticIndex: number;
  techniqueIndex: number;
  subIndex?: number;
}

interface MitreTacticsGridProps {
  data: MitreDataset | null;
  expandedTactics: Record<string, boolean>;
  expandedTechniques: Record<string, boolean>;
  onToggleTactic: (key: string) => void;
  onToggleTechniqueExpansion: (key: string) => void;
  onToggleTechnique: (tacticIndex: number, techniqueIndex: number) => void;
  onToggleSubTechnique: (
    tacticIndex: number,
    techniqueIndex: number,
    subIndex: number,
  ) => void;
  recentUpdate?: RecentUpdate | null;
}

const MitreTacticsGrid: React.FC<MitreTacticsGridProps> = ({
  data,
  // onToggleTechnique,
  recentUpdate,
}) => {
  const [hoveredTactic, setHoveredTactic] = useState<number | null>(null);
  const [hoveredTechnique, setHoveredTechnique] = useState<string | null>(null);

  if (!data) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-200px)]">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>
          <div className="relative px-8 py-12 bg-slate-950/80 backdrop-blur-xl rounded-2xl border border-white/10">
            <div className="flex flex-col items-center gap-4">
              <Shield className="h-16 w-16 text-purple-400 opacity-50" />
              <p className="text-lg font-medium text-slate-300">
                Please select a profile to view MITRE Navigator
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Glassmorphism container */}
      <div className="relative group">
        {/* Animated gradient background */}
        <div className="absolute -inset-0.5 rounded-md blur-xs opacity-40"></div>
        
        <div className="relative bg-slate-950/40 backdrop-blur-xl rounded-md border border-white/10 overflow-hidden">
          <ScrollArea className="h-[calc(100vh-150px)]">
            <div className="min-w-full">
              {/* Header row with glassmorphism */}
              <div
                className="sticky top-0 z-10 grid border-b backdrop-blur-xl"
                style={{ gridTemplateColumns: '280px minmax(0, 1fr)' }}
              >
                {/* Gradient overlay for header */}
                <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/90 to-slate-900/95 backdrop-blur-xl border-b border-white/5"></div>
                
                <div className="relative px-6 py-4 flex items-center gap-3 border-r border-white/10">
                  <div className="p-2 bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 rounded-lg backdrop-blur-sm border border-emerald-500/20">
                    <Shield className="h-4 w-4 text-emerald-400" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                      Tactics
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5">
                      {data.techniques.filter(t => t.sub_tactics.some(st => st.state)).length} Active
                    </div>
                  </div>
                </div>
                
                <div className="relative px-6 py-4 flex items-center gap-3">
                  <div className="p-2 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-lg backdrop-blur-sm border border-blue-500/20">
                    <Layers className="h-4 w-4 text-blue-400" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                      Techniques
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5">
                      Completed Methods
                    </div>
                  </div>
                </div>
              </div>

              {/* Rows: each tactic + its techniques */}
              {data.techniques.map((tactic, tacticIndex) => {
                // Only show tactics with at least one completed technique
                const completedTechniques = tactic.sub_tactics.filter(t => t.state);
                if (completedTechniques.length === 0) return null;

                const isHovered = hoveredTactic === tacticIndex;
                const isRecentTacticUpdate = recentUpdate?.tacticIndex === tacticIndex;
                const completedCount = completedTechniques.length;
                const totalCount = tactic.sub_tactics.length;
                const completionPercentage = Math.round((completedCount / totalCount) * 100);

                return (
                  <div
                    key={`${tacticIndex}-${tactic.tactic}`}
                    className={cn(
                      "grid border-b border-white/5 transition-all duration-300 relative group/row",
                      isHovered && "bg-gradient-to-r from-emerald-500/5 via-transparent to-blue-500/5"
                    )}
                    style={{ gridTemplateColumns: '280px minmax(0, 1fr)' }}
                    onMouseEnter={() => setHoveredTactic(tacticIndex)}
                    onMouseLeave={() => setHoveredTactic(null)}
                  >
                    {/* Tactic cell with glassmorphism */}
                    <div className="relative px-6 py-4 border-r border-white/10">
                      {/* Hover gradient effect */}
                      {isHovered && (
                        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-transparent backdrop-blur-sm"></div>
                      )}
                      
                      <div className="relative">
                        <div className="flex items-start justify-between gap-3 mb-3">
                          <h3 className={cn(
                            "text-sm font-bold transition-all duration-300 flex-1",
                            isHovered 
                              ? "bg-gradient-to-r from-emerald-300 to-cyan-300 bg-clip-text text-transparent scale-[1.02]" 
                              : "text-white",
                            isRecentTacticUpdate && "text-blue-400"
                          )}>
                            {tactic.tactic}
                          </h3>
                          
                          {/* Completion badge */}
                          <div className={cn(
                            "px-2 py-0.5 rounded-full text-[10px] font-bold transition-all duration-300 shrink-0",
                            completionPercentage === 100 
                              ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30" 
                              : "bg-cyan-500/20 text-cyan-300 border border-cyan-500/30",
                            isHovered && "scale-105 shadow-lg shadow-emerald-500/20"
                          )}>
                            {completionPercentage}%
                          </div>
                        </div>

                        {/* Stats */}
                        <div className="flex items-center gap-2 text-xs text-slate-400 mb-3">
                          <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                          <span>{completedCount} / {totalCount}</span>
                        </div>

                        {/* Progress bar */}
                        <div className="relative">
                          <div className="h-1.5 bg-slate-800/60 rounded-full overflow-hidden backdrop-blur-sm border border-white/5">
                            <div 
                              className={cn(
                                "h-full rounded-full transition-all duration-700",
                                completionPercentage === 100 
                                  ? "bg-gradient-to-r from-emerald-500 to-cyan-500" 
                                  : "bg-gradient-to-r from-cyan-500 to-blue-500",
                                isHovered && "shadow-lg shadow-cyan-500/50"
                              )}
                              style={{ width: `${completionPercentage}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Techniques cell with glassmorphism */}
                    <div className={cn(
                      "px-6 py-4 relative",
                      isRecentTacticUpdate && 'bg-blue-500/5'
                    )}>
                      {/* Hover gradient effect */}
                      {isHovered && (
                        <div className="absolute inset-0 bg-gradient-to-l from-blue-500/5 to-transparent backdrop-blur-xs"></div>
                      )}
                      
                      <div className="relative flex flex-wrap gap-2">
                        {completedTechniques.map((technique) => {
                          const originalTechIndex = tactic.sub_tactics.findIndex(
                            t => t.technique_name === technique.technique_name
                          );
                          const isRecentTechniqueUpdate =
                            recentUpdate?.tacticIndex === tacticIndex &&
                            recentUpdate?.techniqueIndex === originalTechIndex &&
                            recentUpdate?.subIndex === undefined;

                          const techniqueKey = `${tacticIndex}-${originalTechIndex}`;
                          const isTechHovered = hoveredTechnique === techniqueKey;
                          const completedSubTechniques = technique.sub_techniques?.filter(sub => sub.state) || [];
                          const hasSubTechniques = completedSubTechniques.length > 0;

                          return (
                            <div
                              key={techniqueKey}
                              className={cn(
                                "group/tech relative",
                                "transition-all duration-300"
                              )}
                              onMouseEnter={() => setHoveredTechnique(techniqueKey)}
                              onMouseLeave={() => setHoveredTechnique(null)}
                            >
                              {/* Glow effect on hover */}
                              <div className={cn(
                                "absolute -inset-0.5 rounded-sm transition-all duration-300 opacity-0",
                                isRecentTechniqueUpdate 
                                  ? "bg-gradient-to-r from-blue-500 to-purple-500" 
                                  : "bg-gradient-to-r from-emerald-500 to-cyan-500"
                              )}></div>

                              <div
                                className={cn(
                                  "relative flex items-center gap-2 px-3 py-2 rounded-md border text-xs transition-all duration-300",
                                  "bg-slate-900/40 backdrop-blur-xs border-white/10",
                                  "hover:bg-emerald-500/10 hover:border-emerald-500/30 hover:scale-105",
                                  "hover:shadow-xs hover:shadow-emerald-500/20",
                                  technique.state && 'border-emerald-500/30 bg-emerald-500/5',
                                  isRecentTechniqueUpdate &&
                                    'border-blue-500/40 bg-blue-500/10 shadow-lg shadow-blue-500/20',
                                  isHovered && ""
                                )}
                              >
                                {/* <Checkbox
                                  checked={technique.state}
                                  onCheckedChange={() => onToggleTechnique(tacticIndex, originalTechIndex)}
                                  className={cn(
                                    "h-5 w-5 data-[state=checked]:bg-emerald-500 data-[state=checked]:border-emerald-500",
                                    "transition-all duration-300"
                                  )}
                                  disabled={true}
                                />  */}
                                <div className="flex items-center gap-2">
                                  <span className={cn(
                                    "font-medium transition-colors duration-300",
                                    isRecentTechniqueUpdate 
                                      ? "text-blue-300" 
                                      : "text-slate-200 group-hover/tech:text-emerald-300"
                                  )}>
                                    {technique.technique_name}
                                  </span>
                                  {technique.techniqueId && (
                                    <Badge 
                                      variant="outline" 
                                      className="text-[9px] px-1.5 py-0 h-4 bg-slate-800/50 border-slate-700/50 text-slate-400"
                                    >
                                      {technique.techniqueId}
                                    </Badge>
                                  )}
                                  {hasSubTechniques && (
                                    <Badge 
                                      className="text-[9px] px-1.5 py-0 h-4 bg-purple-500/20 border-purple-500/30 text-purple-300"
                                    >
                                      {completedSubTechniques.length}
                                    </Badge>
                                  )}
                                </div>
                              </div>

                              {/* Sub-techniques tooltip on hover */}
                              {isTechHovered && hasSubTechniques && (
                                <div className="absolute top-full left-0 mt-2 z-50 min-w-[300px] animate-in fade-in slide-in-from-top-2 duration-200">
                                  {/* Glassmorphic tooltip */}
                                  <div className="relative group/tooltip">
                                    {/* Glow effect */}
                                    <div className="absolute -inset-0.5 rounded-md blur-xs opacity-50"></div>
                                    
                                    <div className="relative bg-slate-900/95 backdrop-blur-xl rounded-md border border-purple-500/30 shadow-2xl shadow-purple-500/20 overflow-hidden">
                                      {/* Header */}
                                      <div className="px-4 py-2.5 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border-b border-purple-500/20">
                                        <div className="flex items-center gap-2">
                                          <div className="p-1 bg-purple-500/20 rounded border border-purple-500/30">
                                            <Layers className="h-3 w-3 text-purple-400" />
                                          </div>
                                          <span className="text-[10px] font-bold uppercase tracking-wider bg-clip-text text-light">
                                            Sub-Techniques ({completedSubTechniques.length})
                                          </span>
                                        </div>
                                      </div>
                                      
                                      {/* Sub-techniques list */}
                                      <div className="p-2 space-y-1.5 max-h-[200px] overflow-y-auto custom-scrollbar">
                                        {completedSubTechniques.map((subTech, subIndex) => (
                                          <div
                                            key={`sub-${tacticIndex}-${originalTechIndex}-${subIndex}`}
                                            className={cn(
                                              "flex items-start gap-2 px-2.5 py-2 rounded-sm transition-all duration-200",
                                              "bg-slate-800/40 backdrop-blur-sm border border-white/5",
                                              "hover:bg-purple-500/10 hover:border-purple-500/30"
                                            )}
                                          >
                                            <CheckCircle2 className="h-3 w-3 text-purple-400 mt-0.5 shrink-0" />
                                            <div className="flex-1 min-w-0">
                                              <p className="text-[11px] font-medium text-slate-200 leading-tight">
                                                {subTech.subtechnique_name}
                                              </p>
                                              {subTech.subtechniqueId && (
                                                <Badge 
                                                  variant="outline" 
                                                  className="mt-1 text-[9px] px-1 py-0 h-3.5 bg-slate-800/50 border-slate-700/50 text-slate-400"
                                                >
                                                  {subTech.subtechniqueId}
                                                </Badge>
                                              )}
                                            </div>
                                          </div>
                                        ))}
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Empty state */}
              {data.techniques.every(t => t.sub_tactics.every(st => !st.state)) && (
                <div className="flex items-center justify-center py-20">
                  <div className="relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-slate-600 to-slate-700 rounded-2xl blur-xl opacity-20"></div>
                    <div className="relative px-12 py-12 bg-slate-950/60 backdrop-blur-xl rounded-2xl border border-white/10">
                      <div className="flex flex-col items-center gap-4 text-center">
                        <Shield className="h-16 w-16 text-slate-600 opacity-40" />
                        <p className="text-base font-medium text-slate-400">
                          No completed techniques yet
                        </p>
                        <p className="text-sm text-slate-500 max-w-md">
                          Complete techniques to see them appear here
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>
        </div>
      </div>

      {/* Custom scrollbar styles */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(15, 23, 42, 0.3);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(6, 182, 212, 0.4);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(6, 182, 212, 0.6);
        }
      `}</style>
    </div>
  );
};

export default MitreTacticsGrid;
