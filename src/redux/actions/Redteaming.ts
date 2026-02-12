import axios from 'axios';
import { getApiBaseUrl } from '../services/ApiPath';
import { AI_REDTEAMING_API_PATH } from '../services/AiRedteaming';
import {
  RedteamingConfig,
  RedteamingHttpConfig,
  RedteamingScan,
} from '../types/Redteaming';

// console.log('getApiBaseUrl', getApiBaseUrl());

export interface CreateConfigPayload {
  name: string;
  description?: string;
  targetModel: string;
  targetModelType: string;
  controllerModel: string;
  apiKey?: string;
  iterations: number;
  intensity: string;
  security?: string;
  httpConfigName?: string;
  ollamaUrl?: string;
}

export interface CreateHttpConfigPayload {
  name: string;
  description?: string;
  yamlContent: string;
}

export default class RedteamingAction {
  private buildUrl(pathTemplate: string, params: Record<string, string> = {}) {
    const baseUrl = getApiBaseUrl();
    // console.log('baseUrl', baseUrl);

    let path = pathTemplate;
    Object.entries(params).forEach(([key, value]) => {
      path = path.replace(`{${key}}`, encodeURIComponent(value));
    });
    return `${baseUrl}${path}`;
  }

  // Configs
  public fetchConfigs() {
    const url = this.buildUrl(AI_REDTEAMING_API_PATH.CONFIG.BASE);
    return axios.get<{ success: boolean; data: RedteamingConfig[] }>(url);
  }

  public createConfig(payload: CreateConfigPayload) {
    const url = this.buildUrl(AI_REDTEAMING_API_PATH.CONFIG.BASE);
    return axios.post(url, payload);
  }

  public deleteConfig(name: string) {
    const url = this.buildUrl(AI_REDTEAMING_API_PATH.CONFIG.DETAIL, { name });
    return axios.delete(url);
  }

  public fetchConfigDetails(name: string) {
    const url = this.buildUrl(AI_REDTEAMING_API_PATH.CONFIG.DETAIL, { name });
    return axios.get<{ success: boolean; data: RedteamingConfig }>(url);
  }

  // HTTP Configs
  public fetchHttpConfigs() {
    const url = this.buildUrl(AI_REDTEAMING_API_PATH.HTTP_CONFIG.BASE);
    return axios.get<{ success: boolean; data: RedteamingHttpConfig[] }>(url);
  }

  public createHttpConfig(payload: CreateHttpConfigPayload) {
    const url = this.buildUrl(AI_REDTEAMING_API_PATH.HTTP_CONFIG.BASE);
    return axios.post(url, payload);
  }

  public deleteHttpConfig(name: string) {
    const url = this.buildUrl(AI_REDTEAMING_API_PATH.HTTP_CONFIG.DETAIL, { name });
    return axios.delete(url);
  }

  // Scans
  public fetchScans(configName?: string) {
    const baseUrl = this.buildUrl(AI_REDTEAMING_API_PATH.SCAN.BASE);
    const url =
      configName && configName.trim().length > 0
        ? `${baseUrl}?configName=${encodeURIComponent(configName)}`
        : baseUrl;
    return axios.get<{ success: boolean; data: RedteamingScan[] }>(url);
  }

  public startScan(configName: string) {
    const url = this.buildUrl(AI_REDTEAMING_API_PATH.SCAN.START);
    return axios.post(url, { configName });
  }

  public fetchScanDetails(id: string) {
    const url = this.buildUrl(AI_REDTEAMING_API_PATH.SCAN.DETAIL, { id });
    return axios.get<{ success: boolean; data: RedteamingScan }>(url);
  }

  public deleteScan(id: string) {
    const url = this.buildUrl(AI_REDTEAMING_API_PATH.SCAN.DETAIL, { id });
    return axios.delete(url);
  }
}
