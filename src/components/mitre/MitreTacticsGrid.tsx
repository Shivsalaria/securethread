import React from 'react';
import { MitreDataset } from '@/redux/types/Mitre';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Checkbox } from '@/components/ui/checkbox';
import { cn } from '@/lib/utils';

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
  // onToggleSubTechnique kept for API compatibility (unused)
  recentUpdate,
}) => {
  if (!data) {
    return (
      <div className="col-span-full text-center text-gray-400 py-12">
        Please select a profile to view MITRE Navigator
      </div>
    );
  }

  // Layout: left column tactics, and just-right side techniques of that tactic in same row
  return (
    <div className="w-full -mx-4 px-3">
      <ScrollArea className="h-[calc(100vh-120px)] rounded-lg border border-gray-800/60 bg-[#020617]">
        <div className="min-w-full">
          {/* Header row */}
          <div
            className="grid border-b border-gray-800 bg-[#020617]"
            style={{ gridTemplateColumns: '220px minmax(0, 1fr)' }}
          >
            <div className="px-4 py-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
              Tactics
            </div>
            <div className="px-4 py-2 text-xs font-semibold uppercase tracking-wide text-gray-400 border-l border-gray-800">
              Techniques
            </div>
          </div>

          {/* Rows: each tactic + its techniques row */}
          {data.techniques.map((tactic, tacticIndex) => {
            const isRecentTacticUpdate = recentUpdate?.tacticIndex === tacticIndex;

            return (
              <div
                key={`${tacticIndex}-${tactic.tactic}`}
                className="grid border-b border-gray-800"
                style={{ gridTemplateColumns: '220px minmax(0, 1fr)' }}
              >
                {/* Tactic cell */}
                <div
                  className={cn(
                    'px-4 py-3 text-sm font-medium text-white flex items-center',
                    isRecentTacticUpdate && 'bg-[#0b1120]'
                  )}
                >
                  {tactic.tactic}
                </div>

                {/* Techniques cell for this tactic */}
                <div
                  className={cn(
                    'px-4 py-3 border-l border-gray-800',
                    isRecentTacticUpdate && 'bg-[#020617]'
                  )}
                >
                  <div className="flex flex-wrap gap-2">
                    {tactic.sub_tactics.map((technique, techIndex) => {
                      // Sirf tick hui techniques dikhani hain
                      if (!technique.state) return null;

                      const isRecentTechniqueUpdate =
                        recentUpdate?.tacticIndex === tacticIndex &&
                        recentUpdate?.techniqueIndex === techIndex &&
                        recentUpdate?.subIndex === undefined;

                      return (
                        <div
                          key={`${tacticIndex}-${techIndex}`}
                          className={cn(
                            'flex items-center gap-2 px-3 py-1.5 rounded-md border text-xs md:text-sm',
                            'bg-[#020617] border-gray-700 text-white',
                            technique.state && 'border-green-500/60 bg-green-500/10',
                            isRecentTechniqueUpdate &&
                              'border-blue-500/70 bg-blue-500/10 shadow-md shadow-blue-500/20'
                          )}
                        >
                          <Checkbox
                            checked={technique.state}
                            onCheckedChange={() => onToggleTechnique(tacticIndex, techIndex)}
                            className="h-3 w-3"
                            disabled={true}
                          />
                          <span className="truncate">{technique.technique_name}</span>
                        </div>
                      );
                    })}

                    {/* If no completed techniques for this tactic, show subtle text */}
                    {tactic.sub_tactics.every((t) => !t.state) && (
                      <span className="text-xs text-gray-500 italic">
                        No completed techniques
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </ScrollArea>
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

