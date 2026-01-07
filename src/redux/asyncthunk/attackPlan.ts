import { createAsyncThunk } from '@reduxjs/toolkit';
import AttackPlanAction from '../actions/AttackPlan';
import {
  AttackPlanRequestPayload,
  ExistingAttackPlanPayload,
  RefineAttackPlanPayload,
} from '../types/AttackPlan';

const attackPlanAction = new AttackPlanAction();

export const fetchAttackPlan = createAsyncThunk(
  'attackPlan/fetch',
  async (payload: AttackPlanRequestPayload, { rejectWithValue, fulfillWithValue }) => {
    try {
      const response = await attackPlanAction.fetchAttackPlan(payload);
      return fulfillWithValue(response.data);
    } catch (error: any) {
      const fallbackMessage = error?.response?.data?.message || 'Failed to fetch ATT&CK plan';
      return rejectWithValue(error?.response?.data || fallbackMessage);
    }
  }
);

export const fetchExistingAttackPlan = createAsyncThunk(
  'attackPlan/fetchExisting',
  async ({ profileId, attackProfile = 'mitre-attack' }: ExistingAttackPlanPayload, { rejectWithValue, fulfillWithValue }) => {
    try {
      const response = await attackPlanAction.fetchExistingAttackPlan(profileId, attackProfile);
      return fulfillWithValue(response.data);
    } catch (error: any) {
      const fallbackMessage = error?.response?.data?.message || 'Failed to load ATT&CK plan';
      return rejectWithValue(error?.response?.data || fallbackMessage);
    }
  }
);

export const refineAttackPlan = createAsyncThunk(
  'attackPlan/refine',
  async (payload: RefineAttackPlanPayload, { rejectWithValue, fulfillWithValue }) => {
    try {
      const response = await attackPlanAction.refineAttackPlan(payload);
      return fulfillWithValue(response.data);
    } catch (error: any) {
      const fallbackMessage = error?.response?.data?.message || 'Failed to refine ATT&CK plan';
      return rejectWithValue(error?.response?.data || fallbackMessage);
    }
  }
);


