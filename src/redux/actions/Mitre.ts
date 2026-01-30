import axios from 'axios';
import { getApiBaseUrl } from '../services/ApiPath';
import { MITRE_API_PATH } from '../services/AllApi';
import { MitreDataset } from '../types/Mitre';

export default class MitreAction {
  private readonly mitreGetUri: string;
  private readonly mitrePutUri: string;

  constructor() {
    this.mitreGetUri = MITRE_API_PATH.MITRE.GET;
    this.mitrePutUri = MITRE_API_PATH.MITRE.PUT;
  }

  private interpolateProfile(template: string, profileName: string): string {
    return template.replace('{profileName}', encodeURIComponent(profileName));
  }

  public async fetch(profileName: string) {
    const endpoint = this.interpolateProfile(this.mitreGetUri, profileName);
    return axios.get(`${getApiBaseUrl()}${endpoint}`);
  }

  public async save(profileName: string, dataset: MitreDataset) {
    const endpoint = this.interpolateProfile(this.mitrePutUri, profileName);
    return axios.put(`${getApiBaseUrl()}${endpoint}`, dataset);
  }
}

