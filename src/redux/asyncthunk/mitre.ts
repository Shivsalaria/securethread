import { createAsyncThunk } from '@reduxjs/toolkit';
import MitreAction from '../actions/Mitre';
import { MitreDataset } from '../types/Mitre';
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
      const payload = response.data as any;

      if (!payload?.success) {
        throw new Error(payload?.message ?? 'Failed to load MITRE data');
      }

      /**
       * Backend can return data in two ways:
       * 1) { data: { mitreData: { techniques: [...], ... }, topTimeCoverage: [...] } }
       * 2) { data: { techniques: [...], ... } }
       *
       * Previously we were only taking `data.mitreData` (or `data`) which caused
       * sibling properties like `topTimeCoverage` to be dropped.
       *
       * Here we:
       * - pick the correct MITRE dataset source (mitreData || data)
       * - normalize it
       * - then explicitly re‑attach `topTimeCoverage` (if present on the raw data)
       */
      const rawData = payload.data as any;
      const mitreSource = (rawData?.mitreData ?? rawData ?? {
        techniques: [],
      }) as MitreDataset;

      const normalized = normalizeMitreDataset(mitreSource) as MitreDataset & {
        topTimeCoverage?: unknown;
      };

      if (rawData && typeof rawData === 'object' && 'topTimeCoverage' in rawData) {
        normalized.topTimeCoverage = rawData.topTimeCoverage;
      }

      if (rawData && typeof rawData === 'object' && 'timeline' in rawData) {
        normalized.timeline = rawData.timeline;
      }  

      return normalized;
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

