export const ATTACK_PLAN_AI_API_PATH = {
  ATTACK_PLAN: {
    MITRE_GENERATE:'/ai/attack-plan/mitre-attack',
    MITRE_REFINE:'/ai/attack-plan/mitre-attack/refine',
    ATLAS_GENERATE:'/ai/attack-plan/mitre-atlas',
    ATLAS_REFINE: '/ai/attack-plan/mitre-atlas/refine',
    GET_ATTACKPLAN:'/ai/attack-plan/${profileId}?attackProfile=mitre-attack/mitre-atlas',
    TOOL_SUGGESTION: '/ai/tool-suggestion',
    SCOPE_SUGGESTION: '/ai/suggest-scope',
  },
};


export const ATTACK_PLAN_API_PATH = {
  ATTACK_PLAN: {
    BASE: '/ai/attack-plan',
    TOOL_SUGGESTION_HISTORY: '/ai/attack-plan/{profileId}?path={path_name}&page=1&limit=5',
  },
};

export const SCOPE_SUGGESTION_API_PATH = {
  SCOPE_SUGGESTION: {
    BASE: '/ai/suggest-scope',
  },
};
