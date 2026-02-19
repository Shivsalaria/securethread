export interface Mitigation {
  id: string;
  name: string;
  description: string;
}

export interface Detection {
  strategy_id: string;
  strategy_name: string;
  analytic_id: string;
  analytic_name: string;
  analytic_description: string;
}

export interface SubTechnique {
  subtechnique_name: string;
  mitigation: Mitigation[];
  detection: Detection[];
}

export interface Technique {
  technique_name: string;
  mitigation: Mitigation[];
  detection: Detection[];
  sub_techniques: SubTechnique[];
}

export interface MitreAttackDetail {
  tactic: string;
  sub_tactics: Technique[];
}
