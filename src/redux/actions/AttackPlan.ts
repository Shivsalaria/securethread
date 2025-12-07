import axios from 'axios';
import { ATTACK_PLAN_AI_API_PATH } from '../services/AiApiPath';
import { AI_API_BASE_URL, API_BASE_URL } from '../services/ApiPath';
import { ATTACK_PLAN_API_PATH } from '../services/AiApiPath';
import { AttackPlanRequestPayload, RefineAttackPlanPayload } from '../types/AttackPlan';

export default class AttackPlanAction {
  private generateAttackPlanUri: string;
  private refineAttackPlanUri: string;
  private existingAttackPlanUri: string;

  constructor() {
    this.generateAttackPlanUri = ATTACK_PLAN_AI_API_PATH.ATTACK_PLAN.GENERATE;
    this.refineAttackPlanUri = ATTACK_PLAN_AI_API_PATH.ATTACK_PLAN.REFINE;
    this.existingAttackPlanUri = ATTACK_PLAN_API_PATH.ATTACK_PLAN.BASE;
  }

  public async fetchAttackPlan(payload: AttackPlanRequestPayload) {
    const endpoint = `${AI_API_BASE_URL}${this.generateAttackPlanUri}`;
    const response = await axios.post(endpoint, payload);
    return response;
  }

  public async fetchExistingAttackPlan(profileId: string) {
    const endpoint = `${API_BASE_URL}/${this.existingAttackPlanUri}/${profileId}`;
    const response = await axios.get(endpoint);
    return response;
  }

  public async refineAttackPlan(payload: RefineAttackPlanPayload) {
    const endpoint = `${AI_API_BASE_URL}${this.refineAttackPlanUri}`;
    const response = await axios.post(endpoint, payload);
    return response;
  }
}


