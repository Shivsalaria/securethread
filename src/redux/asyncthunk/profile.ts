import { createAsyncThunk } from '@reduxjs/toolkit';
import ProfileAction from '../actions/Profile';
import { toast } from '@/components/ui/use-toast';
import { ProfileCreatePayload, SubProfileCreatePayload } from '../types/Profile';
import { RootState } from '../store/store';
import {
  createProfileStart,
  createProfileSuccess,
  createProfileFailure,
  fetchProfilesStart,
  fetchProfilesSuccess,
  fetchProfilesFailure,
  deleteProfileStart,
  deleteProfileFailure,
} from '../slices/profileSlice';
import {
  createSubProfileStart,
  createSubProfileSuccess,
  createSubProfileFailure,
  fetchSubProfilesStart,
  fetchSubProfilesFailure,
  fetchSubProfilesSuccess,
  deleteSubProfileStart,
  deleteSubProfileSuccess,
  deleteSubProfileFailure,
} from '../slices/Subprofile';

const profileAction = new ProfileAction();

export const createProfile = createAsyncThunk(
  'profile/createProfile',
  async (profileData: ProfileCreatePayload, { rejectWithValue, fulfillWithValue, dispatch }) => {
    try {
      dispatch(createProfileStart());
      const response = await profileAction.createProfile(profileData);
      const profilesData = response.data?.data ?? [];
      dispatch(createProfileSuccess(profilesData));
      toast({ title: 'Success', description: response.data.message || 'Profile created successfully' });
      return fulfillWithValue(profilesData);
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
      await dispatch(fetchProfiles({}));
      await dispatch(fetchSubProfiles({ profileId: profileData.profile }));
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
  async ({ page = 1, limit = 10 }: { page?: number; limit?: number } = {}, { rejectWithValue, fulfillWithValue, dispatch }) => {
    try {
      dispatch(fetchProfilesStart());
      const response = await profileAction.fetchProfiles(page, limit);
      const rawData = response?.data;
      const profilesData =
        (Array.isArray(rawData?.profiles) && rawData?.profiles) ??
        (Array.isArray(rawData?.data) && rawData?.data) ??
        (Array.isArray(rawData) ? rawData : []);
      const normalizedProfiles = Array.isArray(profilesData) ? profilesData : [];
      dispatch(fetchProfilesSuccess(normalizedProfiles));
      return fulfillWithValue(normalizedProfiles);
    } catch (error: any) {
      const errorMessage = error?.message || 'Failed to fetch profiles';
      dispatch(fetchProfilesFailure(errorMessage));
      return rejectWithValue(error.response?.data || '');
    }
  }
);

interface FetchSubProfilesArgs {
  profileId: string;
  page?: number;
  limit?: number;
}

export const fetchSubProfiles = createAsyncThunk(
  'profile/fetchSubProfiles',
  async ({ profileId, page = 1, limit = 10 }: FetchSubProfilesArgs, { rejectWithValue, fulfillWithValue, dispatch }) => {
    try {
      dispatch(fetchSubProfilesStart(profileId));
      const response = await profileAction.fetchSubProfiles(profileId, page, limit);
      const payload = response?.data ?? {};
      const subProfilesData =
        (Array.isArray(payload?.subprofiles) && payload.subprofiles) ??
        (Array.isArray(payload?.data) && payload.data) ??
        [];
      dispatch(fetchSubProfilesSuccess(subProfilesData));
      return fulfillWithValue(subProfilesData);
    } catch (error: any) {
      const errorMessage = error?.message || 'Failed to fetch sub profiles';
      dispatch(fetchSubProfilesFailure(errorMessage));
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
      const profilesResponse: any = await dispatch(fetchProfiles({}));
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

interface DeleteSubProfileArgs {
  profileName?: string;
  subProfileName: string;
  subProfileId?: string;
}

export const deleteSubProfile = createAsyncThunk(
  'profile/deleteSubProfile',
  async (
    { profileName, subProfileName, subProfileId }: DeleteSubProfileArgs,
    { rejectWithValue, fulfillWithValue, dispatch, getState }
  ) => {
    try {
      dispatch(deleteSubProfileStart());
      const response = await profileAction.deleteSubProfile(subProfileName);
      dispatch(deleteSubProfileSuccess({ id: subProfileId, name: subProfileName }));
      const profilesResponse: any = await dispatch(fetchProfiles({}));
      const state = getState() as RootState;
      const targetProfileName = profileName ?? state.profile.activeProfile ?? '';
      const profileList = Array.isArray(state.profile.profiles) ? state.profile.profiles : [];
      const profileId = profileList.find((profile) => profile.name === targetProfileName)?._id;
      if (profileId) {
        await dispatch(fetchSubProfiles({ profileId }));
      }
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


