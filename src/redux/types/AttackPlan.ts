export interface AttackPlanRequestPayload {
  profile_name: string;
  target_description: string;
}

export interface RefineAttackPlanPayload {
  profile_name: string;
  feedback: string;
}

export interface ExistingAttackPlanPayload {
  profileId: string;
  attackProfile?: 'mitre-attack' | 'mitre-atlas';
}

export interface AttackPlanResponsePayload {
  content?: string;
  markdown?: string;
  data?: string | { content?: string; markdown?: string };
  message?: string;
  [key: string]: any;
}


