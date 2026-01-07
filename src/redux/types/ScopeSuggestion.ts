export interface ScopeSuggestionRequestPayload {
  profile_name: string;
  attack_profile: 'mitre-attack' | 'mitre-atlas';
  target_description: string;
  target_type: string;
  engagement_goals: string[];
  constraints: string;
  auto_apply: boolean;
}

export interface SubTechnique {
  subtechniqueId: string;
  subtechniqueName: string;
  priority: 'low' | 'medium' | 'high';
  reasoning: string;
}

export interface SuggestedTechnique {
  techniqueId: string;
  techniqueName: string;
  tactic: string;
  priority: 'low' | 'medium' | 'high';
  reasoning: string;
  subTechniques: SubTechnique[];
}

export interface ScopeSuggestionResponsePayload {
  success: boolean;
  profileName: string;
  attackProfile: 'mitre-attack' | 'mitre-atlas';
  suggestedTechniques: SuggestedTechnique[];
  summary: string;
  autoApplied: boolean;
  message: string;
}

