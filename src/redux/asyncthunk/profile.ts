import { createAsyncThunk } from '@reduxjs/toolkit';
import ProfileAction from '../actions/Profile.ts';
import { toast } from '@/components/ui/use-toast';
import { ProfileCreatePayload, SubProfileCreatePayload } from '../types/Profile';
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
} from '../slices/profileSlice';

const profileAction = new ProfileAction();

export const createProfile = createAsyncThunk(
  'profile/createProfile',
  async (profileData: ProfileCreatePayload, { rejectWithValue, fulfillWithValue, dispatch }) => {
    try {
      dispatch(createProfileStart());
      const response = await profileAction.createProfile(profileData);
      dispatch(setProfiles(response.data.data));
      toast({ title: 'Success', description: response.data.message || 'Profile created successfully' });
      return fulfillWithValue(response.data.data);
    } catch (error: any) {
      const errorMessage = error?.message || 'Failed to create profile';
      dispatch(createProfileFailure(errorMessage));
      toast({ variant: 'destructive', title: 'Error', description: errorMessage });
      return rejectWithValue(error.response?.data || '');
    }
  }
);

export const createSubProfile = createAsyncThunk(
  'profile/createSubProfile',
  async (profileData: SubProfileCreatePayload, { rejectWithValue, fulfillWithValue, dispatch }) => {
    try {
      dispatch(createSubProfileStart());
      const response = await profileAction.createSubProfile(profileData);
      dispatch(createSubProfileSuccess(response.data.data));
      await dispatch(fetchProfiles());
      await dispatch(fetchSubProfiles(profileData.parentName));
      toast({ title: 'Success', description: response.data.message || 'Sub profile created successfully' });
      return fulfillWithValue(response.data.data);
    } catch (error: any) {
      const errorMessage = error?.message || 'Failed to create sub profile';
      dispatch(createSubProfileFailure(errorMessage));
      toast({ variant: 'destructive', title: 'Error', description: errorMessage });
      return rejectWithValue(error.response?.data || '');
    }
  }
);

export const fetchProfiles = createAsyncThunk(
  'profile/fetchProfiles',
  async (_, { rejectWithValue, fulfillWithValue, dispatch }) => {
    try {
      dispatch(fetchProfilesStart());
      const response = await profileAction.fetchProfiles();
      return fulfillWithValue(response.data);
    } catch (error: any) {
      const errorMessage = error?.message || 'Failed to fetch profiles';
      dispatch(fetchProfilesFailure(errorMessage));
      return rejectWithValue(error.response?.data || '');
    }
  }
);

export const fetchSubProfiles = createAsyncThunk(
  'profile/fetchSubProfiles',
  async (profileName: string, { rejectWithValue, fulfillWithValue, dispatch }) => {
    try {
      dispatch(fetchSubProfilesStart());
      const response = await profileAction.fetchSubProfiles(profileName);
      const subProfilesData = response.data.data || [];
      dispatch(fetchSubProfilesSuccess(subProfilesData));
      return fulfillWithValue(response.data);
    } catch (error: any) {
      const errorMessage = error?.message || 'Failed to fetch sub profiles';
      dispatch(fetchSubProfilesFailure(errorMessage));
      return rejectWithValue(error.response?.data || '');
    }
  }
);

export const fetchProfileHistory = createAsyncThunk(
  'profile/fetchProfileHistory',
  async (activeProfile: string, { rejectWithValue, fulfillWithValue, dispatch }) => {
    try {
      dispatch(fetchProfileHistoryStart());
      const response = await profileAction.fetchProfileHistory(activeProfile);
      dispatch(fetchProfileHistorySuccess({ profileId: activeProfile, history: response.data.data }));
      return fulfillWithValue(response.data.data);
    } catch (error: any) {
      const errorMessage = error?.message || 'Failed to fetch profile history';
      dispatch(fetchProfileHistoryFailure(errorMessage));
      return rejectWithValue(error.response?.data || '');
    }
  }
);

export const deleteProfile = createAsyncThunk(
  'profile/deleteProfile',
  async (profileName: string, { rejectWithValue, fulfillWithValue, dispatch }) => {
    try {
      dispatch(deleteProfileStart());
      const response = await profileAction.deleteProfile(profileName);
      const profilesResponse: any = await dispatch(fetchProfiles());
      toast({ title: 'Success', description: response.data.message || 'Profile deleted successfully' });
      return fulfillWithValue(profilesResponse.payload);
    } catch (error: any) {
      const errorMessage = error?.message || 'Failed to delete profile';
      dispatch(deleteProfileFailure(errorMessage));
      toast({ variant: 'destructive', title: 'Error', description: errorMessage });
      return rejectWithValue(error.response?.data || '');
    }
  }
);

export const deleteSubProfile = createAsyncThunk(
  'profile/deleteSubProfile',
  async ({ profileName, subProfileName }: { profileName: string; subProfileName: string }, { rejectWithValue, fulfillWithValue, dispatch }) => {
    try {
      dispatch(deleteSubProfileStart());
      const response = await profileAction.deleteSubProfile(profileName, subProfileName);
      dispatch(deleteSubProfileSuccess({ profileName, subProfileName }));
      const profilesResponse: any = await dispatch(fetchProfiles());
      toast({ title: 'Success', description: response.data.message || 'Sub profile deleted successfully' });
      return fulfillWithValue(profilesResponse.payload);
    } catch (error: any) {
      const errorMessage = error?.message || 'Failed to delete sub profile';
      dispatch(deleteSubProfileFailure(errorMessage));
      toast({ variant: 'destructive', title: 'Error', description: errorMessage });
      return rejectWithValue(error.response?.data || '');
    }
  }
);


