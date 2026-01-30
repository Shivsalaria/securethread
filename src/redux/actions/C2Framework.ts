import axios from 'axios';
import { getApiBaseUrl } from '../services/ApiPath';
import { C2_FRAMEWORK_API_PATH } from '../services/AllApi';
import {
  CreateNodePayload,
  CreateFrameworkPayload,
  InitializeFrameworksPayload,
} from '../types/C2Framework';

export default class C2FrameworkAction {
  private frameworksGetUri: string;
  private frameworksInitializeUri: string;
  private frameworksCreateUri: string;
  private frameworksDeleteUri: string;
  private nodesGetUri: string;
  private nodesPostUri: string;
  private originsGetUri: string;
  private statisticsGetUri: string;

  constructor() {
    this.frameworksGetUri = C2_FRAMEWORK_API_PATH.C2_FRAMEWORK.GET;
    this.frameworksInitializeUri = C2_FRAMEWORK_API_PATH.C2_FRAMEWORK.POST;
    this.frameworksCreateUri = C2_FRAMEWORK_API_PATH.C2_FRAMEWORK.CREATE;
    this.frameworksDeleteUri = C2_FRAMEWORK_API_PATH.C2_FRAMEWORK.DELETE;
    this.nodesGetUri = C2_FRAMEWORK_API_PATH.C2_NODES.GET;
    this.nodesPostUri = C2_FRAMEWORK_API_PATH.C2_NODES.POST;
    this.originsGetUri = C2_FRAMEWORK_API_PATH.C2_ORIGINS.GET;
    this.statisticsGetUri = C2_FRAMEWORK_API_PATH.C2_STATISTICS.GET;
  }

  public async fetchFrameworks(profileId: string) {
    const queryParams = new URLSearchParams();
    queryParams.append('profileId', profileId);
    const basePath = this.frameworksGetUri.split('?')[0];
    return axios.get(`${getApiBaseUrl()}${basePath}?${queryParams.toString()}`);
  }

  public async initializeFrameworks(payload: InitializeFrameworksPayload) {
    return axios.post(`${getApiBaseUrl()}${this.frameworksInitializeUri}`, payload);
  }

  public async createFramework(payload: CreateFrameworkPayload) {
    return axios.post(`${getApiBaseUrl()}${this.frameworksCreateUri}`, payload);
  }

  public async fetchNodes(params: {
    profileId: string;
    frameworkId?: string;
    originIp?: string;
  }) {
    // Build query string manually for better control
    const queryParams = new URLSearchParams();
    queryParams.append('profileId', params.profileId);
    if (params.frameworkId) queryParams.append('frameworkId', params.frameworkId);
    if (params.originIp) queryParams.append('originIp', params.originIp);
    
    const basePath = this.nodesGetUri.split('?')[0];
    return axios.get(`${getApiBaseUrl()}${basePath}?${queryParams.toString()}`);
  }

  public async createNode(payload: CreateNodePayload) {
    return axios.post(`${getApiBaseUrl()}${this.nodesPostUri}`, payload);
  }

  public async fetchOrigins(params: {
    profileId: string;
    frameworkId: string;
  }) {
    const queryParams = new URLSearchParams();
    queryParams.append('profileId', params.profileId);
    queryParams.append('frameworkId', params.frameworkId);
    
    const basePath = this.originsGetUri.split('?')[0];
    return axios.get(`${getApiBaseUrl()}${basePath}?${queryParams.toString()}`);
  }

  public async fetchStatistics(params: {
    profileId: string;
    frameworkId: string;
  }) {
    const queryParams = new URLSearchParams();
    queryParams.append('profileId', params.profileId);
    queryParams.append('frameworkId', params.frameworkId);
    
    const basePath = this.statisticsGetUri.split('?')[0];
    return axios.get(`${getApiBaseUrl()}${basePath}?${queryParams.toString()}`);
  }

  public async deleteFramework(params: {
    frameworkId: string;
    profileId: string;
    subprofileId?: string;
  }) {
    let uri = this.frameworksDeleteUri.replace('{frameworkId}', params.frameworkId);
    uri = uri.replace('{profileId}', params.profileId);
    
    // Handle optional subprofileId - if provided, include it; otherwise remove the parameter
    if (params.subprofileId) {
      uri = uri.replace('{subprofileId}', params.subprofileId);
    } else {
      uri = uri.replace('&subprofileId={subprofileId}', '');
    }
    
    return axios.delete(`${getApiBaseUrl()}${uri}`, {
      data: { frameworkId: params.frameworkId }
    });
  }
}

