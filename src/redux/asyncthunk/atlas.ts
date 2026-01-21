import { createAsyncThunk } from '@reduxjs/toolkit';
import AtlasAction from '../actions/Atlas';
import { MitreDataset } from '../types/Mitre';
import { normalizeMitreDataset } from '../utils/mitre';

const atlasAction = new AtlasAction();

export const fetchAtlasMatrix = createAsyncThunk(
  'atlas/fetchAtlasMatrix',
  async ({ profileName }: { profileName: string }, { rejectWithValue }) => {
    try {
      if (!profileName) {
        throw new Error('Profile name is required');
      }
      const response = await atlasAction.fetch(profileName);
      const payload = response.data as any;

      if (!payload?.success) {
        throw new Error(payload?.message ?? 'Failed to load ATLAS data');
      }

      /**
       * Backend can return data in two ways:
       * 1) { data: { atlasData: { techniques: [...], ... }, topTimeCoverage: [...] } }
       * 2) { data: { techniques: [...], ... } }
       *
       * Previously we were only taking `data.atlasData` (or `data`) which caused
       * sibling properties like `topTimeCoverage` to be dropped.
       *
       * Here we:
       * - pick the correct ATLAS dataset source (atlasData || data)
       * - normalize it
       * - then explicitly re‑attach `topTimeCoverage` (if present on the raw data)
       */
      const rawData = payload.data as any;
      const atlasSource = (rawData?.atlasData ?? rawData ?? {
        techniques: [],
      }) as MitreDataset;

      const normalized = normalizeMitreDataset(atlasSource) as MitreDataset & {
        topTimeCoverage?: unknown;
      };

      if (rawData && typeof rawData === 'object' && 'topTimeCoverage' in rawData) {
        normalized.topTimeCoverage = rawData.topTimeCoverage;
      }

      return normalized;
    } catch (error: any) {
      const message =
        error?.response?.data?.message ??
        error.message ??
        'Failed to load ATLAS data';
      return rejectWithValue(message);
    }
  },
);

export const persistAtlasMatrix = createAsyncThunk(
  'atlas/persistAtlasMatrix',
  async (
    params: { profileName: string; dataset: MitreDataset },
    { dispatch, rejectWithValue },
  ) => {
    try {
      if (!params.profileName) {
        throw new Error('Profile name is required');
      }
      await atlasAction.save(params.profileName, params.dataset);
      await dispatch(fetchAtlasMatrix({ profileName: params.profileName }));
      return true;
    } catch (error: any) {
      const message =
        error?.response?.data?.message ??
        error.message ??
        'Failed to save ATLAS data';
      return rejectWithValue(message);
    }
  },
);

