import React from 'react';
import { MitreDataset, MitreTechnique, MitreTactic } from '@/redux/types/Mitre';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { ChevronDown, ChevronRight, CheckCircle2, Circle } from 'lucide-react';
import { cn } from '@/lib/utils';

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
}

const MitreTacticsGrid: React.FC<MitreTacticsGridProps> = ({
  data,
  expandedTactics,
  expandedTechniques,
  onToggleTactic,
  onToggleTechniqueExpansion,
  onToggleTechnique,
  onToggleSubTechnique,
}) => {
  if (!data) {
    return (
      <div className="col-span-full text-center text-gray-400 py-12">
        Please select a profile to view MITRE Navigator
      </div>
    );
  }

  const renderSubTechniques = (
    tacticIndex: number,
    techIndex: number,
    technique: MitreTechnique,
  ) => {
    const key = `${tacticIndex}-${techIndex}`;
    const isExpanded = expandedTechniques[key];
    if (!technique.sub_techniques?.length) return null;

    const completedSubs = technique.sub_techniques.filter((sub) => sub.state).length;
    const totalSubs = technique.sub_techniques.length;

    return (
      <div className="mt-2 space-y-1">
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onToggleTechniqueExpansion(key);
          }}
          className="flex items-center gap-1.5 text-xs text-[#c4da35] hover:text-[#818cf8] transition-colors px-2 py-1 rounded hover:bg-[#6366f1]/10"
        >
          {isExpanded ? (
            <ChevronDown className="h-3 w-3" />
          ) : (
            <ChevronRight className="h-3 w-3" />
          )}
          <span>
            {completedSubs}/{totalSubs} sub-techniques
          </span>
        </button>
        {isExpanded && (
          <div className="ml-4 mt-1 space-y-1 border-l-2 border-[#6366f1]/30 pl-12">
            {technique.sub_techniques.map((sub, subIndex) => (
                <div
                  key={`${key}-${subIndex}`}
                  className={cn(
                    "flex items-start gap-2 py-1.5 px-2 rounded hover:bg-[#2d2d39]/50 transition-colors group",
                    sub.state && "bg-green-500/10"
                  )}
                >
                <Checkbox
                  checked={sub.state}
                  onCheckedChange={() => onToggleSubTechnique(tacticIndex, techIndex, subIndex)}
                  className="mt-0.5"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className={cn(
                        "text-xs font-medium",
                        sub.state
                          ? "text-green-400 line-through"
                          : "text-gray-300"
                      )}
                    >
                      {sub.subtechnique_name}
                    </span>
                    <Badge
                        variant="outline"
                        className="text-[10px] px-1.5 py-0 h-4 text-gray-400 border-gray-800"
                    >
                      {sub.subtechniqueId}
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const renderTechniques = (tactic: MitreTactic, tacticIndex: number) => {
    const tacticKey = `${tacticIndex}-${tactic.tactic}`;
    // Default to expanded if not explicitly set to false
    const isExpanded = expandedTactics[tacticKey] !== false;
    if (!isExpanded) return null;

    return (
      <div className="space-y-1 mt-2">
        {tactic.sub_tactics.map((technique, techIndex) => {
          const key = `${tacticIndex}-${techIndex}`;
          const hasSubs = technique.sub_techniques?.length > 0;
          const totalSubs = technique.sub_techniques?.length ?? 0;
          const completedSubs =
            technique.sub_techniques?.filter((sub) => sub.state).length ?? 0;
          const subProgress =
            totalSubs > 0 ? Math.round((completedSubs / totalSubs) * 100) : 0;

          return (
            <div
              key={key}
              className={cn(
                "p-2.5 rounded-md border transition-all",
                technique.state
                  ? "bg-green-500/10 border-green-500/30"
                  : "bg-[#2d2d39]/50 border-gray-800/50 hover:border-gray-700"
              )}
            >
              <div className="flex items-start gap-2.5">
                <Checkbox
                  checked={technique.state}
                  onCheckedChange={() => onToggleTechnique(tacticIndex, techIndex)}
                  className="mt-1"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div className="flex-1 min-w-0">
                        <h4
                        className={cn(
                          "text-sm font-semibold leading-tight mb-0.5",
                          technique.state ? "text-green-400" : "text-white"
                        )}
                      >
                        {technique.technique_name}
                      </h4>
                      <Badge
                        variant="outline"
                        className="text-[10px] px-1.5 py-0 h-4 text-gray-400 border-gray-800 mt-0.5"
                      >
                        {technique.techniqueId}
                      </Badge>
                    </div>
                    {hasSubs && (
                      <div className="text-xs text-gray-400 whitespace-nowrap">
                        {completedSubs}/{totalSubs}
                      </div>
                    )}
                  </div>
                  {hasSubs && (
                    <div className="mt-2 space-y-1.5">
                      <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#a4b8e4] transition-all duration-300"
                          style={{ width: `${subProgress}%` }}
                        />
                      </div>
                      <div className="text-[10px] text-gray-500">
                        {subProgress}% complete
                      </div>
                      {renderSubTechniques(tacticIndex, techIndex, technique)}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="w-full -mx-4 px-3">
      <div 
        className="mitre-horizontal-scroll overflow-x-auto overflow-y-hidden scroll-smooth pb-2"
        style={{ 
          width: '100%',
          WebkitOverflowScrolling: 'touch',
          scrollbarWidth: 'thin',
          scrollbarColor: 'rgba(75, 85, 99, 0.8) rgba(31, 41, 55, 0.5)'
        }}
      >
        <div className="inline-flex gap-4 pb-4 min-w-max px-1">
        {data.techniques.map((tactic, index) => {
            const key = `${index}-${tactic.tactic}`;
            // Default to expanded if not explicitly set to false
            const isExpanded = expandedTactics[key] !== false;
            const totalTechniques = tactic.sub_tactics.length;
            const completedTechniques = tactic.sub_tactics.filter((t) => t.state).length;
            const progress =
              totalTechniques > 0
                ? Math.round((completedTechniques / totalTechniques) * 100)
                : 0;
            const totalSubtechniques = tactic.sub_tactics.reduce(
              (sum, technique) => sum + (technique.sub_techniques?.length ?? 0),
              0,
            );
            const completedSubtechniques = tactic.sub_tactics.reduce(
              (sum, technique) =>
                sum + (technique.sub_techniques?.filter((sub) => sub.state).length ?? 0),
              0,
            );

            return (
              <Card
                key={key}
                className={cn(
                  "w-80 flex-shrink-0 bg-[#1d1d26] border-0 shadow-lg",
                  "flex flex-col h-[calc(100vh-300px)] min-h-[600px]"
                )}
              >
                <CardHeader
                  className={cn(
                    "pb-3 border-b border-gray-800 cursor-pointer transition-colors",
                    "hover:bg-[#2d2d39]/50",
                    isExpanded && "bg-[#2d2d39]/30"
                  )}
                  onClick={() => onToggleTactic(key)}
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-bold text-white mb-1 leading-tight">
                        {tactic.tactic}
                      </h3>
                      <p className="text-xs text-gray-400">
                        {totalTechniques} technique{totalTechniques !== 1 ? 's' : ''}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {isExpanded ? (
                        <ChevronDown className="h-4 w-4 text-gray-400" />
                      ) : (
                        <ChevronRight className="h-4 w-4 text-gray-400" />
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span
                        className={cn(
                          "text-2xl font-bold",
                          progress === 100 ? "text-green-400" : "text-[#6366f1]"
                        )}
                      >
                        {progress}%
                      </span>
                      <div className="flex items-center gap-1.5">
                        {tactic.state ? (
                          <CheckCircle2 className="h-4 w-4 text-green-400" />
                        ) : (
                          <Circle className="h-4 w-4 text-gray-500" />
                        )}
                        <span className="text-xs text-gray-400">
                          {completedTechniques}/{totalTechniques}
                        </span>
                      </div>
                    </div>

                    <div className="h-2 w-full bg-gray-800 rounded-full overflow-hidden">
                      <div
                        className={cn(
                          "h-full transition-all duration-300",
                          progress === 100
                            ? "bg-gradient-to-r from-green-500 to-emerald-500"
                            : "bg-gradient-to-r from-blue-600 to-purple-600 shadow-[0_0_10px_rgba(99,102,241,0.5)]"
                        )}
                        style={{ width: `${progress}%` }}
                      />
                    </div>

                    {totalSubtechniques > 0 && (
                      <div className="text-xs text-gray-500 pt-1">
                        Sub-techniques: {completedSubtechniques}/{totalSubtechniques}
                      </div>
                    )}
                  </div>
                </CardHeader>

                <CardContent className="flex-1 overflow-y-auto p-3">
                  <ScrollArea className="h-full">
                    {renderTechniques(tactic, index)}
                    {!isExpanded && (
                      <div className="text-center text-gray-500 text-sm py-8">
                        Click header to expand
                      </div>
                    )}
                  </ScrollArea>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default MitreTacticsGrid;

