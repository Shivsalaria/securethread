import { createAsyncThunk } from '@reduxjs/toolkit';
import MitreAction from '../actions/Mitre';
import { MitreDataset, MitreApiResponse } from '../types/Mitre';
import { normalizeMitreDataset } from '../utils/mitre';

const mitreAction = new MitreAction();

export const fetchMitreMatrix = createAsyncThunk(
  'mitre/fetchMitreMatrix',
  async ({ profileName }: { profileName: string }, { rejectWithValue }) => {
    try {
      if (!profileName) {
        throw new Error('Profile name is required');
      }
      const response = await mitreAction.fetch(profileName);
      const payload = response.data as MitreApiResponse;

      if (!payload?.success) {
        throw new Error(payload?.message ?? 'Failed to load MITRE data');
      }
      const dataset = payload.data ?? { techniques: [] };
      return normalizeMitreDataset(dataset);
    } catch (error: any) {
      const message =
        error?.response?.data?.message ??
        error.message ??
        'Failed to load MITRE data';
      return rejectWithValue(message);
    }
  },
);

export const persistMitreMatrix = createAsyncThunk(
  'mitre/persistMitreMatrix',
  async (
    params: { profileName: string; dataset: MitreDataset },
    { dispatch, rejectWithValue },
  ) => {
    try {
      if (!params.profileName) {
        throw new Error('Profile name is required');
      }
      await mitreAction.save(params.profileName, params.dataset);
      await dispatch(fetchMitreMatrix({ profileName: params.profileName }));
      return true;
    } catch (error: any) {
      const message =
        error?.response?.data?.message ??
        error.message ??
        'Failed to save MITRE data';
      return rejectWithValue(message);
    }
  },
);

