import { ProfileAction } from './types';
import axios from 'axios';
import {
  createProfileStart,
  createProfileFailure,
  createSubProfileStart,
  createSubProfileSuccess,
  createSubProfileFailure,
  fetchProfilesStart,
  fetchProfilesFailure,
  fetchSubProfilesStart,
  fetchSubProfilesFailure,
  fetchSubProfilesSuccess,
  fetchProfileHistoryStart,
  fetchProfileHistorySuccess,
  fetchProfileHistoryFailure,
  deleteProfileStart,
  deleteProfileFailure,
  setProfiles,
  deleteSubProfileStart,
  deleteSubProfileSuccess,
  deleteSubProfileFailure
} from '../store/slices/profileSlice';


import { API_BASE_URL, PROFILE_API_PATH } from '../services/apiPath';
import { toast } from '@/components/ui/use-toast';

export const createProfile = (profileData: ProfileAction['payload']) => {
  return async (dispatch: any) => {
    try {
      dispatch(createProfileStart());
      const response = await axios.post(`${API_BASE_URL}${PROFILE_API_PATH.PROFILE.CREATE}`, profileData);
      dispatch(setProfiles(response.data.data));
      console.log(response.data.data);
      toast({
        title: "Success",
        description: response.data.message || "Profile created successfully",
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to create profile';
      dispatch(createProfileFailure(errorMessage));
      toast({
        variant: "destructive",
        title: "Error",
        description: errorMessage,
      });
      throw error;
    }
  };
};

export const createSubProfile = (profileData: ProfileAction['payload'] & { parentName: string }) => {
  return async (dispatch: any) => {
    try {
      dispatch(createSubProfileStart());
      const response = await axios.post(`${API_BASE_URL}${PROFILE_API_PATH.PROFILE.CREATE_SUB_PROFILE}/${profileData.parentName}`, profileData);
      dispatch(createSubProfileSuccess(response.data.data));
      dispatch(fetchProfiles());
      dispatch(fetchSubProfiles(profileData.parentName));
      toast({
        title: "Success",
        description: response.data.message || "Sub profile created successfully",
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to create sub profile';
      dispatch(createSubProfileFailure(errorMessage));
      toast({
        variant: "destructive",
        title: "Error",
        description: errorMessage,
      });
      throw error;
    }
  };
};



export const fetchProfiles = () => {
  return async (dispatch: any) => {
    try {
      dispatch(fetchProfilesStart());
      const response = await axios.get(`${API_BASE_URL}${PROFILE_API_PATH.PROFILE.GET}`);
      return response.data;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch profiles';
      dispatch(fetchProfilesFailure(errorMessage));
      
      throw error;
    }
  };
};

export const fetchSubProfiles = (profileName: string) => {
  return async (dispatch: any) => {
    try {
      dispatch(fetchSubProfilesStart());
      const response = await axios.get(`${API_BASE_URL}${PROFILE_API_PATH.PROFILE.GET_SUB_PROFILE}/${profileName}`);
      const subProfilesData = response.data.data || [];
      dispatch(fetchSubProfilesSuccess(subProfilesData));
      return response.data;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch sub profiles';
      dispatch(fetchSubProfilesFailure(errorMessage));
      throw error;
    }
  };
};




export const fetchProfileHistory = (activeProfile: string) => {
  return async (dispatch: any) => {
    try {
      dispatch(fetchProfileHistoryStart());
      const response = await axios.get(`${API_BASE_URL}${PROFILE_API_PATH.PROFILE.HISTORY}/${activeProfile}`);
      dispatch(fetchProfileHistorySuccess({
        profileId: activeProfile,
        history: response.data.data
      }));
      return response.data.data;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch profile history';
      dispatch(fetchProfileHistoryFailure(errorMessage));
      throw error;
    }
  };
};

export const deleteProfile = (profileName: string) => {
  return async (dispatch: any) => {
    try {
      dispatch(deleteProfileStart());
      const response = await axios.delete(`${API_BASE_URL}${PROFILE_API_PATH.PROFILE.DELETE}/${profileName}`);
      const profilesResponse = await dispatch(fetchProfiles());
      toast({
        title: "Success",
        description: response.data.message || "Profile deleted successfully",
      });
      return profilesResponse;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to delete profile';
      dispatch(deleteProfileFailure(errorMessage));
      toast({
        variant: "destructive",
        title: "Error",
        description: errorMessage,
      });
      throw error;
    }
  };
};


export const deleteSubProfile = (profileName: string, subProfileName: string) => {
  return async (dispatch: any) => {
    try {
      dispatch(deleteSubProfileStart());
      const response = await axios.delete(`${API_BASE_URL}${PROFILE_API_PATH.PROFILE.DELETE_SUB_PROFILE}/${profileName}/${subProfileName}`);
      dispatch(deleteSubProfileSuccess({ profileName, subProfileName }));
            const profilesResponse = await dispatch(fetchProfiles());
      
      toast({
        title: "Success",
        description: response.data.message || "Sub profile deleted successfully",
      });

      return profilesResponse;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to delete sub profile';
      dispatch(deleteSubProfileFailure(errorMessage));
      toast({
        variant: "destructive",
        title: "Error",
        description: errorMessage,
      });
      throw error;
    }
  }
}
    
