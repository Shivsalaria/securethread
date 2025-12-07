import axios from 'axios';
import { ATTACK_PLAN_AI_API_PATH, ATTACK_PLAN_API_PATH } from '../services/AiApiPath';
import { AI_API_BASE_URL, API_BASE_URL } from '../services/ApiPath';
import {
  ToolSuggestionHistoryRequestPayload,
  ToolSuggestionRequestPayload,
} from '../types/ToolSuggestion';

export default class ToolSuggestionAction {
  private toolSuggestionUri: string;
  private toolSuggestionHistoryUri: string;

  constructor() {
    this.toolSuggestionUri = ATTACK_PLAN_AI_API_PATH.ATTACK_PLAN.TOOL_SUGGESTION;
    this.toolSuggestionHistoryUri = ATTACK_PLAN_API_PATH.ATTACK_PLAN.TOOL_SUGGESTION_HISTORY;
  }

  public async fetchSuggestions(payload: ToolSuggestionRequestPayload) {
    const endpoint = `${AI_API_BASE_URL}${this.toolSuggestionUri}`;
    const { displayPath, ...body } = payload;
    const response = await axios.post(endpoint, body);
    return response;
  }

  public async fetchSuggestionHistory(payload: ToolSuggestionHistoryRequestPayload) {
    const { profileId, path, page = 1, limit = 5 } = payload;
    const basePath = this.toolSuggestionHistoryUri
      .replace('{profileId}', profileId)
      .replace('page=1', `page=${page}`)
      .replace('limit=5', `limit=${limit}`);
    const url = `${API_BASE_URL}${basePath}`.replace(
      '{path_name}',
      encodeURIComponent(path ?? '')
    );
    return axios.get(url);
  }
}

