import React from 'react';
import { MitreDataset, MitreTechnique, MitreTactic } from '@/redux/types/Mitre';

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

    return (
      <div className="mt-3">
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onToggleTechniqueExpansion(key);
          }}
          className="text-blue-400 hover:text-blue-300 text-sm flex items-center gap-2"
        >
          <span>{isExpanded ? '▼' : '▶'}</span>
          {technique.sub_techniques.length} subs
        </button>
        {isExpanded && (
          <div className="mt-3 pl-4 border-l-2 border-blue-500">
            {technique.sub_techniques.map((sub, subIndex) => (
              <div
                key={`${key}-${subIndex}`}
                className="subtechnique-item flex items-center gap-3 py-2"
              >
                <input
                  type="checkbox"
                  checked={sub.state}
                  onChange={() => onToggleSubTechnique(tacticIndex, techIndex, subIndex)}
                  className="w-4 h-4 rounded border-gray-600 text-blue-500 focus:ring-blue-500 focus:ring-offset-gray-800 cursor-pointer"
                />
                <div className="flex-1">
                  <span
                    className={`text-sm ${sub.state ? 'text-green-400 line-through' : 'text-gray-400'}`}
                  >
                    {sub.subtechnique_name}
                  </span>
                  <span className="text-xs text-gray-500 ml-2">{sub.subtechniqueId}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const renderTechniques = (tactic: MitreTactic, tacticIndex: number) =>
    tactic.sub_tactics.map((technique, techIndex) => {
      const key = `${tacticIndex}-${techIndex}`;
      const hasSubs = technique.sub_techniques?.length > 0;
      const totalSubs = technique.sub_techniques?.length ?? 0;
      const completedSubs =
        technique.sub_techniques?.filter((sub) => sub.state).length ?? 0;
      const subProgress =
        totalSubs > 0 ? Math.round((completedSubs / totalSubs) * 100) : 0;

      return (
        <div key={key} className="technique-item border-b border-gray-700 last:border-b-0">
          <div className="p-4 flex items-start gap-3">
            <input
              type="checkbox"
              checked={technique.state}
              onChange={() => onToggleTechnique(tacticIndex, techIndex)}
              className="mt-1 w-5 h-5 rounded border-gray-600 text-blue-500 focus:ring-blue-500 focus:ring-offset-gray-800 cursor-pointer"
            />
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className={`font-semibold ${technique.state ? 'text-green-400' : 'text-gray-300'}`}>
                    {technique.technique_name}
                  </h4>
                  <p className="text-sm text-gray-400 mt-1">{technique.techniqueId}</p>
                </div>
                {hasSubs && (
                  <div className="text-sm text-gray-400">
                    {completedSubs}/{totalSubs} subs
                  </div>
                )}
              </div>
              {hasSubs && (
                <div className="mt-2">
                  <div className="h-1.5 bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-500 transition-all duration-300"
                      style={{ width: `${subProgress}%` }}
                    />
                  </div>
                  <div className="text-xs text-gray-400 mt-1">
                    {completedSubs}/{totalSubs} sub-techniques
                  </div>
                  {renderSubTechniques(tacticIndex, techIndex, technique)}
                </div>
              )}
            </div>
          </div>
        </div>
      );
    });

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {data.techniques.map((tactic, index) => {
        const key = `${index}-${tactic.tactic}`;
        const isExpanded = expandedTactics[key];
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
          <div
            key={key}
            className="tactic-card bg-gray-800 rounded-lg border border-gray-700 overflow-hidden"
          >
            <button
              type="button"
              className="w-full text-left"
              onClick={() => onToggleTactic(key)}
            >
              <div className="p-6 border-b border-gray-700 cursor-pointer">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-blue-400 mb-1">{tactic.tactic}</h3>
                    <p className="text-sm text-gray-400">{totalTechniques} techniques</p>
                  </div>
                  <div className="text-right">
                    <div className={`text-3xl font-bold ${progress === 100 ? 'text-green-400' : 'text-blue-400'}`}>
                      {progress}%
                    </div>
                    <div className="text-xs text-gray-400">
                      {completedTechniques}/{totalTechniques}
                    </div>
                  </div>
                </div>
                <div className="mb-3">
                  <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
                {totalSubtechniques > 0 && (
                  <div className="text-xs text-gray-400">
                    Sub-techniques: {completedSubtechniques}/{totalSubtechniques} completed
                  </div>
                )}
                <div className="mt-3 flex items-center justify-between">
                  <span className={`text-xs ${tactic.state ? 'text-green-400' : 'text-gray-400'}`}>
                    {tactic.state ? '✓ Active' : '○ Inactive'}
                  </span>
                  <span className="text-xs text-gray-400">
                    {isExpanded ? '▲ Collapse' : '▼ Expand'}
                  </span>
                </div>
              </div>
            </button>
            {isExpanded && <div>{renderTechniques(tactic, index)}</div>}
          </div>
        );
      })}
    </div>
  );
};

export default MitreTacticsGrid;

