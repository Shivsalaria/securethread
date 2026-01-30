import axios from 'axios';
import { SCOPE_SUGGESTION_API_PATH } from '../services/AiApiPath';
import { getApiBaseUrl } from '../services/ApiPath';
import { ScopeSuggestionRequestPayload } from '../types/ScopeSuggestion';

export default class ScopeSuggestionAction {
  private scopeSuggestionUri: string;

  constructor() {
    this.scopeSuggestionUri = SCOPE_SUGGESTION_API_PATH.SCOPE_SUGGESTION.BASE;
  }

  public async fetchScopeSuggestion(payload: ScopeSuggestionRequestPayload) {
    const endpoint = `${getApiBaseUrl()}${this.scopeSuggestionUri}`;
    const response = await axios.post(endpoint, payload);
    return response;
  }
}

