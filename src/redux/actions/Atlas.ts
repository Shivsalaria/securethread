import axios from 'axios';
import { getApiBaseUrl } from '../services/ApiPath';
import { ATLAS_API_PATH } from '../services/AllApi';
import { MitreDataset } from '../types/Mitre';

export default class AtlasAction {
  private readonly atlasGetUri: string;
  private readonly atlasPutUri: string;

  constructor() {
    this.atlasGetUri = ATLAS_API_PATH.ATLAS.GET;
    this.atlasPutUri = ATLAS_API_PATH.ATLAS.PUT;
  }

  private interpolateProfile(template: string, profileName: string): string {
    return template.replace('{profileName}', encodeURIComponent(profileName));
  }

  public async fetch(profileName: string) {
    const endpoint = this.interpolateProfile(this.atlasGetUri, profileName);
    return axios.get(`${getApiBaseUrl()}${endpoint}`);
  }

  public async save(profileName: string, dataset: MitreDataset) {
    const endpoint = this.interpolateProfile(this.atlasPutUri, profileName);
    return axios.put(`${getApiBaseUrl()}${endpoint}`, dataset);
  }
}

