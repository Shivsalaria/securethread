import axios from 'axios';
import { API_BASE_URL, PROFILE_API_PATH } from '../services/apiPath';
import { ProfileCreatePayload, SubProfileCreatePayload } from '../types/Profile';

export default class ProfileAction {
    private profileCreateApiuri: string;
    private profileCreateSubProfileApiuri: string;
    private profileGetApiuri: string;
    private profileGetSubProfileApiuri: string;
    private profileGetProfileHistoryApiuri: string;
    private profileDeleteApiuri: string;
    private profileDeleteSubProfileApiuri: string;
    
    constructor() {
        this.profileCreateApiuri = PROFILE_API_PATH.PROFILE.CREATE;
        this.profileCreateSubProfileApiuri = PROFILE_API_PATH.PROFILE.CREATE_SUB_PROFILE;
        this.profileGetApiuri = PROFILE_API_PATH.PROFILE.GET;
        this.profileGetSubProfileApiuri = PROFILE_API_PATH.PROFILE.GET_SUB_PROFILE;
        this.profileGetProfileHistoryApiuri = PROFILE_API_PATH.PROFILE.HISTORY;
        this.profileDeleteApiuri = PROFILE_API_PATH.PROFILE.DELETE;
        this.profileDeleteSubProfileApiuri = PROFILE_API_PATH.PROFILE.DELETE_SUB_PROFILE;
    }

    public async createProfile(profileData: ProfileCreatePayload) {
        try {
            const response = await axios.post(`${API_BASE_URL}${this.profileCreateApiuri}`, profileData);
            return response;
        } catch (error) {
            const err = error as Error;
            throw err;
        }
    }

    public async createSubProfile(profileData: SubProfileCreatePayload) {
        try {
            const response = await axios.post(`${API_BASE_URL}${this.profileCreateSubProfileApiuri}/${profileData.parentName}`, profileData);
            return response;
        } catch (error) {
            const err = error as Error;
            throw err;
        }
    }

    public async fetchProfiles() {
        try {
            const response = await axios.get(`${API_BASE_URL}${this.profileGetApiuri}`);
            return response;
        } catch (error) {
            const err = error as Error;
            throw err;
        }
    }

    public async fetchSubProfiles(profileName: string) {
        try {
            const response = await axios.get(`${API_BASE_URL}${this.profileGetSubProfileApiuri}/${profileName}`);
            return response;
        } catch (error) {
            const err = error as Error;
            throw err;
        }
    }

    public async fetchProfileHistory(activeProfile: string) {
        try {
            const response = await axios.get(`${API_BASE_URL}${this.profileGetProfileHistoryApiuri}/${activeProfile}`);
            return response;
        } catch (error) {
            const err = error as Error;
            throw err;
        }
    }

    public async deleteProfile(profileName: string) {
        try {
            const response = await axios.delete(`${API_BASE_URL}${this.profileDeleteApiuri}/${profileName}`);
            return response;
        } catch (error) {
            const err = error as Error;
            throw err;
        }
    }

    public async deleteSubProfile(profileName: string, subProfileName: string) {
        try {
            const response = await axios.delete(`${API_BASE_URL}${this.profileDeleteSubProfileApiuri}/${profileName}/${subProfileName}`);
            return response;
        } catch (error) {
            const err = error as Error;
            throw err;
        }
    }
}


