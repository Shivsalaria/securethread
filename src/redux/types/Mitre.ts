export type MitreStatusType = 'success' | 'error' | 'loading' | 'warning' | 'info';

export interface MitreSubTechnique {
  subtechnique_name: string;
  subtechniqueId: string;
  state: boolean;
  inScope?: boolean;
  note?: string;
}

export interface MitreTechnique {
  technique_name: string;
  techniqueId: string;
  sub_techniques: MitreSubTechnique[];
  state: boolean;
  inScope?: boolean;
  progress?: number;
  note?: string;
  scopeCompleted?: boolean;
  scopeCompletedAt?: string;
  scopeCompletedBy?: string;
}

export interface MitreTactic {
  tactic: string;
  sub_tactics: MitreTechnique[];
  state?: boolean;
  progress?: number;
}

export interface MitreVersions {
  attack?: string;
  navigator?: string;
  layer?: string;
  [key: string]: string | undefined;
}

export interface MitreDataset {
  name?: string;
  description?: string;
  domain?: string;
  filters?: Record<string, unknown>;
  hideDisabled?: boolean;
  layout?: Record<string, unknown>;
  legendItems?: unknown[];
  metadata?: unknown[];
  selectTechniquesAcrossTactics?: boolean;
  showTacticRowBackground?: boolean;
  tacticRowBackground?: string;
  sorting?: number;
  versions?: MitreVersions;
  [key: string]: unknown;
  techniques: MitreTactic[];
}

export interface MitreApiResponse {
  success: boolean;
  message?: string;
  data?: MitreDataset;
}

