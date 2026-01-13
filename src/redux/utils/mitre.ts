import { MitreDataset, MitreTactic, MitreTechnique } from '../types/Mitre';

export const deepClone = <T,>(value: T): T =>
  JSON.parse(JSON.stringify(value));

const withTechniqueProgress = (technique: MitreTechnique): MitreTechnique => {
  const cloned = deepClone(technique);
  cloned.sub_techniques = cloned.sub_techniques ?? [];
  const totalSubs = cloned.sub_techniques.length;
  const completedSubs = cloned.sub_techniques.filter((sub) => sub.state).length;

  cloned.progress =
    totalSubs > 0
      ? Math.round((completedSubs / totalSubs) * 100)
      : cloned.state
        ? 100
        : 0;

  return cloned;
};

const withTacticProgress = (tactic: MitreTactic): MitreTactic => {
  const cloned = deepClone(tactic);
  cloned.sub_tactics = (cloned.sub_tactics ?? []).map(withTechniqueProgress);

  const totalTechniques = cloned.sub_tactics.length;
  const completedTechniques = cloned.sub_tactics.filter((tech) => tech.state).length;
  const progress =
    totalTechniques > 0
      ? Math.round((completedTechniques / totalTechniques) * 100)
      : 0;

  cloned.progress = progress;
  cloned.state = progress > 0;

  return cloned;
};

export const normalizeMitreDataset = (
  data?: MitreDataset | null,
): MitreDataset => {
  const base = data ? deepClone(data) : ({ techniques: [] } as MitreDataset);

  return {
    ...base,
    techniques: (base.techniques ?? []).map(withTacticProgress),
  };
};

export const updateTechniqueProgress = (
  technique: MitreTechnique,
): MitreTechnique => withTechniqueProgress(technique);

export const updateTacticProgress = (tactic: MitreTactic): MitreTactic =>
  withTacticProgress(tactic);

