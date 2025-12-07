export const ATTACK_PLAN_AI_API_PATH = {
  ATTACK_PLAN: {
    GENERATE: 'attack-plan',
    REFINE: 'attack-plan/refine',
    TOOL_SUGGESTION: 'tool-suggestions',
  },
};


export const ATTACK_PLAN_API_PATH = {
  ATTACK_PLAN: {
    BASE: 'ai/attack-plan',
    TOOL_SUGGESTION_HISTORY: '/ai/attack-plan/{profileId}?path={path_name}&page=1&limit=5',
  },
};
