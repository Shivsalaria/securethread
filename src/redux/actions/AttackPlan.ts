import axios from 'axios';
import { ATTACK_PLAN_AI_API_PATH } from '../services/AiApiPath';
import { getApiBaseUrl } from '../services/ApiPath';
import { ATTACK_PLAN_API_PATH } from '../services/AiApiPath';
import { AttackPlanRequestPayload, RefineAttackPlanPayload } from '../types/AttackPlan';

export default class AttackPlanAction {
  private generateAttackPlanUri: string;
  private refineAttackPlanUri: string;
  private existingAttackPlanUri: string;

  constructor() {
    this.generateAttackPlanUri = ATTACK_PLAN_AI_API_PATH.ATTACK_PLAN.MITRE_GENERATE;
    this.refineAttackPlanUri = ATTACK_PLAN_AI_API_PATH.ATTACK_PLAN.MITRE_REFINE;
    this.existingAttackPlanUri = ATTACK_PLAN_API_PATH.ATTACK_PLAN.BASE;
  }

  public async fetchAttackPlan(payload: AttackPlanRequestPayload) {
    const endpoint = `${getApiBaseUrl()}${this.generateAttackPlanUri}`;
    const response = await axios.post(endpoint, payload);
    return response;
  }

  public async fetchExistingAttackPlan(profileId: string, attackProfile: 'mitre-attack' | 'mitre-atlas' = 'mitre-attack') {
    const endpoint = `${getApiBaseUrl()}${this.existingAttackPlanUri}/${profileId}?attackProfile=${attackProfile}`;
    const response = await axios.get(endpoint);
    return response;
  }

  public async refineAttackPlan(payload: RefineAttackPlanPayload) {
    const endpoint = `${getApiBaseUrl()}${this.refineAttackPlanUri}`;
    const response = await axios.post(endpoint, payload);
    return response;
  }
}


