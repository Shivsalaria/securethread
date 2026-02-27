import axios from 'axios';
import { getApiBaseUrl } from '../services/ApiPath';
import { SYSTEM_API_PATH } from '../services/AllApi';

export default class SystemLogsAction {
  private readonly getSystemLogsApiUri: string;

  constructor() {
    this.getSystemLogsApiUri = SYSTEM_API_PATH.SYSTEM.GET_SYSTEM_LOGS;
  }

  public async getSystemLogs(page?: number, limit?: number) {
    const baseUrl = `${getApiBaseUrl()}${this.getSystemLogsApiUri}`;
    const params: string[] = [];

    if (page !== undefined) {
      params.push(`page=${page}`);
    }

    if (limit !== undefined) {
      params.push(`limit=${limit}`);
    }

    const url = params.length ? `${baseUrl}?${params.join('&')}` : baseUrl;
    return axios.get(url);
  }
}
