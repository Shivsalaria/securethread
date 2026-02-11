import axios from 'axios';
import { getApiBaseUrl } from '../services/ApiPath';
import { PROFILE_API_PATH, SUB_PROFILE_API_PATH } from '../services/AllApi';
import { ProfileCreatePayload, SubProfileCreatePayload } from '../types/Profile';

export default class ProfileAction {
  private profileCreateApiUri: string;
  private subProfileCreateApiUri: string;
  private profileGetApiUri: string;
  private subProfileGetApiUri: string;
  private profileDeleteApiUri: string;
  private subProfileDeleteApiUri: string;

  constructor() {
    this.profileCreateApiUri = PROFILE_API_PATH.PROFILE.CREATE;
    this.subProfileCreateApiUri = SUB_PROFILE_API_PATH.SUB_PROFILE.CREATE;
    this.profileGetApiUri = PROFILE_API_PATH.PROFILE.GET;
    this.subProfileGetApiUri = SUB_PROFILE_API_PATH.SUB_PROFILE.GET;
    this.profileDeleteApiUri = PROFILE_API_PATH.PROFILE.DELETE;
    this.subProfileDeleteApiUri = SUB_PROFILE_API_PATH.SUB_PROFILE.DELETE;
  }

  public async createProfile(profileData: ProfileCreatePayload) {
    try {
      const response = await axios.post(`${getApiBaseUrl()}${this.profileCreateApiUri}`, profileData);
      return response;
    } catch (error) {
      const err = error as Error;
      throw err;
    }
  }

  public async createSubProfile(profileData: SubProfileCreatePayload) {
    try {
      const response = await axios.post(
        `${getApiBaseUrl()}${this.subProfileCreateApiUri}`,
        profileData,
      );
      return response;
    } catch (error) {
      const err = error as Error;
      throw err;
    }
  }

  public async fetchProfiles(page = 1, limit = 10) {
    try {
      const response = await axios.get(`${getApiBaseUrl()}${this.profileGetApiUri}`, {
        params: { page, limit },
      });
      return response;
    } catch (error) {
      const err = error as Error;
      throw err;
    }
  }

  public async fetchSubProfiles(profileId: string, page = 1, limit = 10) {
    if (!profileId) {
      throw new Error('profileId is required to fetch sub-profiles');
    }
    try {
      const response = await axios.get(
        `${getApiBaseUrl()}${this.subProfileGetApiUri}/${encodeURIComponent(profileId)}`,
        {
        params: { page, limit },
        },
      );
      return response;
    } catch (error) {
      const err = error as Error;
      throw err;
    }
  }

  public async deleteProfile(profileName: string) {
    try {
      const response = await axios.delete(
        `${getApiBaseUrl()}${this.profileDeleteApiUri}/${encodeURIComponent(profileName)}`,
      );
      return response;
    } catch (error) {
      const err = error as Error;
      throw err;
    }
  }

  public async deleteSubProfile(subProfileName: string) {
    try {
      const response = await axios.delete(
        `${getApiBaseUrl()}${this.subProfileDeleteApiUri}/${encodeURIComponent(subProfileName)}`,
      );
      return response;
    } catch (error) {
      const err = error as Error;
      throw err;
    }
  }
}
