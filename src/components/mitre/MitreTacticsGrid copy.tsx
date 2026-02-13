import React, { useState } from 'react';
import { MitreDataset } from '@/redux/types/Mitre';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { CheckCircle2, Shield, Target } from 'lucide-react';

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
  onToggleTechnique,
  recentUpdate,
}) => {
  const [hoveredTactic, setHoveredTactic] = useState<number | null>(null);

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

  // Filter only tactics that have at least one completed technique
  const completedTactics = data.techniques.map((tactic, tacticIndex) => {
    const completedTechniques = tactic.sub_tactics.filter(t => t.state);
    return {
      tactic,
      tacticIndex,
      completedTechniques,
      completedCount: completedTechniques.length,
      totalCount: tactic.sub_tactics.length
    };
  }).filter(item => item.completedCount > 0);

  return (
    <div className="w-full -mx-4 px-3 py-6">
      {/* Header with glassmorphism */}
      <div className="relative mb-8 group">
        <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 via-cyan-500 to-blue-500 rounded-2xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>
        <div className="relative px-8 py-6 bg-slate-950/60 backdrop-blur-xl rounded-2xl border border-white/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 rounded-xl backdrop-blur-sm border border-emerald-500/20">
                <Target className="h-6 w-6 text-emerald-400" />
              </div>
              <div>
                <h2 className="text-2xl font-bold bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  Completed MITRE ATT&CK Tactics
                </h2>
                <p className="text-sm text-slate-400 mt-1">
                  Hover over tactics to view completed techniques
                </p>
              </div>
            </div>
            <Badge className="px-4 py-2 text-base font-semibold bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 border-emerald-500/30 text-emerald-300">
              {completedTactics.length} Active
            </Badge>
          </div>
        </div>
      </div>

      {/* Tactics Grid with glassmorphism */}
      <ScrollArea className="h-[calc(100vh-280px)]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 pb-4">
          {completedTactics.map(({ tactic, tacticIndex, completedTechniques, completedCount, totalCount }) => {
            const isHovered = hoveredTactic === tacticIndex;
            const isRecentTacticUpdate = recentUpdate?.tacticIndex === tacticIndex;
            const completionPercentage = Math.round((completedCount / totalCount) * 100);

            return (
              <div
                key={`${tacticIndex}-${tactic.tactic}`}
                className="relative group"
                onMouseEnter={() => setHoveredTactic(tacticIndex)}
                onMouseLeave={() => setHoveredTactic(null)}
              >
                {/* Animated gradient background */}
                <div className={cn(
                  "absolute -inset-0.5 rounded-2xl blur-xl transition-all duration-500",
                  isHovered 
                    ? "bg-gradient-to-r from-emerald-500 via-cyan-500 to-blue-500 opacity-60" 
                    : "bg-gradient-to-r from-emerald-500/30 via-cyan-500/30 to-blue-500/30 opacity-20",
                  isRecentTacticUpdate && "opacity-80 animate-pulse"
                )}></div>

                {/* Main tactic card */}
                <div className={cn(
                  "relative p-6 rounded-2xl transition-all duration-500 cursor-pointer",
                  "bg-slate-950/60 backdrop-blur-xl border",
                  isHovered 
                    ? "border-white/20 shadow-2xl shadow-emerald-500/20 scale-[1.02]" 
                    : "border-white/10 hover:border-white/15",
                  isRecentTacticUpdate && "border-blue-500/40"
                )}>
                  {/* Tactic header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Shield className={cn(
                          "h-5 w-5 transition-colors duration-300",
                          isHovered ? "text-emerald-400" : "text-cyan-400"
                        )} />
                        <h3 className={cn(
                          "text-lg font-bold transition-all duration-300",
                          isHovered 
                            ? "bg-gradient-to-r from-emerald-300 to-cyan-300 bg-clip-text text-transparent" 
                            : "text-white"
                        )}>
                          {tactic.tactic}
                        </h3>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                        <span>{completedCount} / {totalCount} Techniques</span>
                      </div>
                    </div>
                    
                    {/* Completion badge */}
                    <div className={cn(
                      "px-3 py-1 rounded-full text-xs font-bold transition-all duration-300",
                      completionPercentage === 100 
                        ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30" 
                        : "bg-cyan-500/20 text-cyan-300 border border-cyan-500/30",
                      isHovered && "scale-110"
                    )}>
                      {completionPercentage}%
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div className="mb-4">
                    <div className="h-1.5 bg-slate-800/60 rounded-full overflow-hidden backdrop-blur-sm">
                      <div 
                        className={cn(
                          "h-full rounded-full transition-all duration-700",
                          completionPercentage === 100 
                            ? "bg-gradient-to-r from-emerald-500 to-cyan-500" 
                            : "bg-gradient-to-r from-cyan-500 to-blue-500"
                        )}
                        style={{ width: `${completionPercentage}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Techniques - shown on hover */}
                  <div className={cn(
                    "overflow-hidden transition-all duration-500 ease-in-out",
                    isHovered ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                  )}>
                    <div className="pt-4 border-t border-white/10 space-y-2">
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                        Completed Techniques
                      </p>
                      <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                        {completedTechniques.map((technique, techIndex) => {
                          const originalTechIndex = tactic.sub_tactics.findIndex(
                            t => t.technique_name === technique.technique_name
                          );
                          const isRecentTechniqueUpdate =
                            recentUpdate?.tacticIndex === tacticIndex &&
                            recentUpdate?.techniqueIndex === originalTechIndex &&
                            recentUpdate?.subIndex === undefined;

                          return (
                            <div
                              key={`${tacticIndex}-${originalTechIndex}`}
                              className={cn(
                                "group/tech p-3 rounded-xl transition-all duration-300",
                                "bg-slate-900/40 backdrop-blur-sm border border-white/5",
                                "hover:bg-emerald-500/10 hover:border-emerald-500/30",
                                isRecentTechniqueUpdate && "bg-blue-500/10 border-blue-500/30 shadow-lg shadow-blue-500/10"
                              )}
                            >
                              <div className="flex items-start gap-3">
                                <Checkbox
                                  checked={technique.state}
                                  onCheckedChange={() => onToggleTechnique(tacticIndex, originalTechIndex)}
                                  className={cn(
                                    "h-4 w-4 mt-0.5 data-[state=checked]:bg-emerald-500 data-[state=checked]:border-emerald-500",
                                    "transition-all duration-300"
                                  )}
                                  disabled={true}
                                />
                                <div className="flex-1 min-w-0">
                                  <p className={cn(
                                    "text-sm font-medium leading-tight transition-colors duration-300",
                                    isRecentTechniqueUpdate ? "text-blue-300" : "text-slate-200 group-hover/tech:text-emerald-300"
                                  )}>
                                    {technique.technique_name}
                                  </p>
                                  {technique.techniqueId && (
                                    <Badge 
                                      variant="outline" 
                                      className="mt-1.5 text-[10px] px-1.5 py-0 h-5 bg-slate-800/50 border-slate-700/50 text-slate-400"
                                    >
                                      {technique.techniqueId}
                                    </Badge>
                                  )}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Hover hint */}
                  {!isHovered && (
                    <div className="mt-4 pt-4 border-t border-white/5">
                      <p className="text-xs text-slate-500 text-center italic">
                        Hover to view techniques
                      </p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty state */}
        {completedTactics.length === 0 && (
          <div className="flex items-center justify-center h-[400px]">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-slate-600 to-slate-700 rounded-2xl blur-xl opacity-20"></div>
              <div className="relative px-12 py-16 bg-slate-950/60 backdrop-blur-xl rounded-2xl border border-white/10">
                <div className="flex flex-col items-center gap-4 text-center">
                  <Shield className="h-20 w-20 text-slate-600 opacity-40" />
                  <p className="text-lg font-medium text-slate-400">
                    No completed tactics yet
                  </p>
                  <p className="text-sm text-slate-500 max-w-md">
                    Complete techniques to see them appear in the MITRE Navigator
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </ScrollArea>

      {/* Custom scrollbar styles */}
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(15, 23, 42, 0.3);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(6, 182, 212, 0.3);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(6, 182, 212, 0.5);
        }
      `}</style>
    </div>
  );
};

export default MitreTacticsGrid;



// import React from 'react';
// import { MitreDataset, MitreTechnique, MitreTactic } from '@/redux/types/Mitre';
// import { Card, CardContent, CardHeader } from '@/components/ui/card';
// import { ScrollArea } from '@/components/ui/scroll-area';
// import { Badge } from '@/components/ui/badge';
// import { Checkbox } from '@/components/ui/checkbox';
// import { ChevronDown, ChevronRight } from 'lucide-react';
// import { cn } from '@/lib/utils';

// interface RecentUpdate {
//   tacticIndex: number;
//   techniqueIndex: number;
//   subIndex?: number;
// }

// interface MitreTacticsGridProps {
//   data: MitreDataset | null;
//   expandedTactics: Record<string, boolean>;
//   expandedTechniques: Record<string, boolean>;
//   onToggleTactic: (key: string) => void;
//   onToggleTechniqueExpansion: (key: string) => void;
//   onToggleTechnique: (tacticIndex: number, techniqueIndex: number) => void;
//   onToggleSubTechnique: (
//     tacticIndex: number,
//     techniqueIndex: number,
//     subIndex: number,
//   ) => void;
//   recentUpdate?: RecentUpdate | null;
// }

// const MitreTacticsGrid: React.FC<MitreTacticsGridProps> = ({
//   data,
//   expandedTactics,
//   expandedTechniques,
//   onToggleTactic,
//   onToggleTechniqueExpansion,
//   onToggleTechnique,
//   onToggleSubTechnique,
//   recentUpdate,
// }) => {

//   if (!data) {
//     return (
//       <div className="col-span-full text-center text-gray-400 py-12">
//         Please select a profile to view MITRE Navigator
//       </div>
//     );
//   }

//   const renderSubTechniques = (
//     tacticIndex: number,
//     techIndex: number,
//     technique: MitreTechnique,
//   ) => {
//     const key = `${tacticIndex}-${techIndex}`;
//     const isExpanded = expandedTechniques[key];
//     if (!technique.sub_techniques?.length) return null;

//     const completedSubs = technique.sub_techniques.filter((sub) => sub.state).length;
//     const totalSubs = technique.sub_techniques.length;
//     const isRecentSubUpdate = recentUpdate?.tacticIndex === tacticIndex && 
//                               recentUpdate?.techniqueIndex === techIndex && 
//                               recentUpdate?.subIndex !== undefined;

//     return (
//       <div className="mt-2 space-y-1">
//         <button
//           type="button"
//           onClick={(event) => {
//             event.stopPropagation();
//             onToggleTechniqueExpansion(key);
//           }}
//           className="flex items-center gap-1.5 text-xs text-[#c4da35] hover:text-[#818cf8] transition-colors px-2 py-1 rounded hover:bg-[#6366f1]/10"
//         >
//           {isExpanded ? (
//             <ChevronDown className="h-3 w-3" />
//           ) : (
//             <ChevronRight className="h-3 w-3" />
//           )}
//           <span>
//             {completedSubs}/{totalSubs} sub-techniques
//           </span>
//         </button>
//         {isExpanded && (
//           <div className="ml-4 mt-1 space-y-1 border-l-2 border-[#6366f1]/30 pl-12">
//             {technique.sub_techniques.map((sub, subIndex) => {
//               const isRecentSub = isRecentSubUpdate && recentUpdate?.subIndex === subIndex;
//               return (
//                 <div
//                   key={`${key}-${subIndex}`}
//                   className={cn(
//                     "flex items-start gap-2 py-1.5 px-2 rounded hover:bg-[#2d2d39]/50 transition-all duration-300 group",
//                     sub.state && "bg-green-500/10",
//                     isRecentSub && "bg-blue-500/20 border-2 border-blue-500/50 shadow-lg shadow-blue-500/20"
//                   )}
//                 >
//                 <Checkbox
//                   checked={sub.state}
//                   onCheckedChange={() => onToggleSubTechnique(tacticIndex, techIndex, subIndex)}
//                   className="mt-0.5 "
//                   disabled={true}
//                 />
//                 <div className="flex-1 min-w-0">
//                   <div className="flex items-center gap-2">
//                     <span
//                       className={cn(
//                         "text-xs font-medium",
//                         sub.state
//                           ? "text-green-400"
//                           : "text-gray-300",
//                         isRecentSub && "text-blue-300 font-semibold"
//                       )}
//                     >
//                       {sub.subtechnique_name}
//                     </span>
//                     <Badge
//                         variant="outline"
//                         className={cn(
//                           "text-[10px] px-1.5 py-0 h-4 text-gray-400 border-gray-800",
//                           isRecentSub && "border-blue-500/50 text-blue-300"
//                         )}
//                     >
//                       {sub.subtechniqueId}
//                     </Badge>
//                   </div>
//                 </div>
//               </div>
//               );
//             })}
//           </div>
//         )}
//       </div>
//     );
//   };

//   const renderTechniques = (tactic: MitreTactic, tacticIndex: number) => {
//     const tacticKey = `${tacticIndex}-${tactic.tactic}`;
//     // Default to expanded if not explicitly set to false
//     const isExpanded = expandedTactics[tacticKey] !== false;
//     if (!isExpanded) return null;

//     return (
//       <div className="space-y-1 mt-2">
//         {tactic.sub_tactics.map((technique, techIndex) => {
//           const key = `${tacticIndex}-${techIndex}`;
//           const hasSubs = technique.sub_techniques?.length > 0;
//           const totalSubs = technique.sub_techniques?.length ?? 0;
//           const completedSubs =
//             technique.sub_techniques?.filter((sub) => sub.state).length ?? 0;
//           const isRecentTechniqueUpdate = recentUpdate?.tacticIndex === tacticIndex && 
//                                          recentUpdate?.techniqueIndex === techIndex &&
//                                          recentUpdate?.subIndex === undefined;

//           return (
//             <div
//               key={key}
//               className={cn(
//                 "p-2.5 rounded-md border transition-all duration-300",
//                 technique.state
//                   ? "bg-green-500/10 border-green-500/30"
//                   : "bg-[#2d2d39]/50 border-gray-800/50 hover:border-gray-700",
//                 isRecentTechniqueUpdate && "bg-blue-500/20 border-2 border-blue-500/50 shadow-lg shadow-blue-500/20"
//               )}
//             >
//               <div className="flex items-start gap-2.5">
//                 <Checkbox
//                   checked={technique.state}
//                   onCheckedChange={() => onToggleTechnique(tacticIndex, techIndex)}
//                   className="mt-1"
//                   disabled={true}
//                 />
//                 <div className="flex-1 min-w-0">
//                   <div className="flex items-start justify-between gap-2 mb-1">
//                     <div className="flex-1 min-w-0">
//                         <h4
//                         className={cn(
//                           "text-sm font-semibold leading-tight mb-0.5",
//                           technique.state ? "text-green-400" : "text-white",
//                           isRecentTechniqueUpdate && "text-blue-300"
//                         )}
//                       >
//                         {technique.technique_name}
//                       </h4>
//                       <Badge
//                         variant="outline"
//                         className={cn(
//                           "text-[10px] px-1.5 py-0 h-4 text-gray-400 border-gray-800 mt-0.5",
//                           isRecentTechniqueUpdate && "border-blue-500/50 text-blue-300"
//                         )}
//                       >
//                         {technique.techniqueId}
//                       </Badge>
//                     </div>
//                     {hasSubs && (
//                       <div className={cn(
//                         "text-xs whitespace-nowrap",
//                         isRecentTechniqueUpdate ? "text-blue-300" : "text-gray-400"
//                       )}>
//                         {completedSubs}/{totalSubs}
//                       </div>
//                     )}
//                   </div>
//                   {hasSubs && (
//                     <div className="mt-2 space-y-1.5">
//                       {renderSubTechniques(tacticIndex, techIndex, technique)}
//                     </div>
//                   )}
//                 </div>
//               </div>
//             </div>
//           );
//         })}
//       </div>
//     );
//   };

//   return (
//     <div className="w-full -mx-4 px-3">
//       <div 
//         className="mitre-horizontal-scroll overflow-x-auto overflow-y-hidden scroll-smooth pb-2"
//         style={{ 
//           width: '100%',
//           WebkitOverflowScrolling: 'touch',
//           scrollbarWidth: 'thin',
//           scrollbarColor: 'rgba(75, 85, 99, 0.8) rgba(31, 41, 55, 0.5)'
//         }}
//       >
//         <div className="inline-flex gap-4 pb-4 min-w-max px-1">
//         {data.techniques.map((tactic, index) => {
//             const key = `${index}-${tactic.tactic}`;
//             // Default to expanded if not explicitly set to false
//             const isExpanded = expandedTactics[key] !== false;
//             const totalTechniques = tactic.sub_tactics.length;
//             const isRecentTacticUpdate = recentUpdate?.tacticIndex === index;

//             return (
//               <Card
//                 key={key}
//                 className={cn(
//                   "w-80 flex-shrink-0 bg-[#1d1d26] border-0 shadow-lg",
//                   "flex flex-col h-[calc(100vh-300px)] min-h-[600px]",
//                   "transition-all duration-300",
//                   isRecentTacticUpdate && "border-2 border-blue-500/50 shadow-xl shadow-blue-500/20 bg-[#1d1d30]"
//                 )}
//               >
//                 <CardHeader
//                   className={cn(
//                     "pb-3 border-b cursor-pointer transition-all duration-300",
//                     "hover:bg-[#2d2d39]/50",
//                     isExpanded && "bg-[#2d2d39]/30",
//                     isRecentTacticUpdate ? "border-blue-500/50" : "border-gray-800"
//                   )}
//                   onClick={() => onToggleTactic(key)}
//                 >
//                   <div className="flex items-start justify-between gap-3 mb-2">
//                     <div className="flex-1 min-w-0">
//                       <h3 className={cn(
//                         "text-lg font-bold mb-1 leading-tight",
//                         isRecentTacticUpdate ? "text-blue-300" : "text-white"
//                       )}>
//                         {tactic.tactic}
//                       </h3>
//                       <p className={cn(
//                         "text-xs",
//                         isRecentTacticUpdate ? "text-blue-400" : "text-gray-400"
//                       )}>
//                         {totalTechniques} technique{totalTechniques !== 1 ? 's' : ''}
//                       </p>
//                     </div>
//                     <div className="flex items-center gap-1.5">
//                       {isExpanded ? (
//                         <ChevronDown className={cn(
//                           "h-4 w-4",
//                           isRecentTacticUpdate ? "text-blue-400" : "text-gray-400"
//                         )} />
//                       ) : (
//                         <ChevronRight className={cn(
//                           "h-4 w-4",
//                           isRecentTacticUpdate ? "text-blue-400" : "text-gray-400"
//                         )} />
//                       )}
//                     </div>
//                   </div>
//                 </CardHeader>

//                 <CardContent className="flex-1 overflow-y-auto p-3">
//                   <ScrollArea className="h-full">
//                     {renderTechniques(tactic, index)}
//                     {!isExpanded && (
//                       <div className="text-center text-gray-500 text-sm py-8">
//                         Click header to expand
//                       </div>
//                     )}
//                   </ScrollArea>
//                 </CardContent>
//               </Card>
//             );
//           })}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default MitreTacticsGrid;

