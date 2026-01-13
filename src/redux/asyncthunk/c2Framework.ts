import { createAsyncThunk } from '@reduxjs/toolkit';
import C2FrameworkAction from '../actions/C2Framework';
import {
  C2Framework,
  C2Node,
  C2Origin,
  C2Statistics,
  CreateNodePayload,
  CreateFrameworkPayload,
  InitializeFrameworksPayload,
  C2ApiResponse,
} from '../types/C2Framework';
import { toast } from '@/components/ui/use-toast';

const c2FrameworkAction = new C2FrameworkAction();

export const fetchFrameworks = createAsyncThunk(
  'c2Framework/fetchFrameworks',
  async (profileId: string, { rejectWithValue }) => {
    try {
      if (!profileId) {
        throw new Error('Profile ID is required');
      }
      const response = await c2FrameworkAction.fetchFrameworks(profileId);
      const payload = response.data as C2ApiResponse<C2Framework[]>;

      if (!payload?.success) {
        throw new Error(payload?.message ?? 'Failed to load frameworks');
      }
      return payload.data;
    } catch (error: any) {
      const message =
        error?.response?.data?.message ??
        error.message ??
        'Failed to load frameworks';
      return rejectWithValue(message);
    }
  }
);

export const initializeFrameworks = createAsyncThunk(
  'c2Framework/initializeFrameworks',
  async (payload: InitializeFrameworksPayload, { rejectWithValue }) => {
    try {
      const response = await c2FrameworkAction.initializeFrameworks(payload);
      const result = response.data as C2ApiResponse<C2Framework[]>;

      if (!result?.success) {
        throw new Error(result?.message ?? 'Failed to initialize frameworks');
      }
      return result.data;
    } catch (error: any) {
      const message =
        error?.response?.data?.message ??
        error.message ??
        'Failed to initialize frameworks';
      return rejectWithValue(message);
    }
  }
);

export const createFramework = createAsyncThunk(
  'c2Framework/createFramework',
  async (payload: CreateFrameworkPayload, { rejectWithValue, dispatch }) => {
    try {
      const response = await c2FrameworkAction.createFramework(payload);
      const result = response.data as C2ApiResponse<C2Framework>;

      if (!result?.success) {
        throw new Error(result?.message ?? 'Failed to create framework');
      }
      toast({
        title: 'Success',
        description: result.message || 'Framework created successfully',
      });
      // Refresh frameworks list after successful creation
      if (payload.profileId) {
        await dispatch(fetchFrameworks(payload.profileId));
      }
      return result.data;
    } catch (error: any) {
      const message =
        error?.response?.data?.message ??
        error.message ??
        'Failed to create framework';
      toast({
        variant: 'destructive',
        title: 'Error',
        description: message,
      });
      return rejectWithValue(message);
    }
  }
);

export const fetchNodes = createAsyncThunk(
  'c2Framework/fetchNodes',
  async (
    params: { profileId: string; frameworkId?: string; originIp?: string },
    { rejectWithValue }
  ) => {
    try {
      if (!params.profileId) {
        throw new Error('Profile ID is required');
      }
      const response = await c2FrameworkAction.fetchNodes(params);
      const payload = response.data as C2ApiResponse<C2Node[]>;

      if (!payload?.success) {
        throw new Error(payload?.message ?? 'Failed to load nodes');
      }
      return payload.data;
    } catch (error: any) {
      const message =
        error?.response?.data?.message ??
        error.message ??
        'Failed to load nodes';
      return rejectWithValue(message);
    }
  }
);

export const createNode = createAsyncThunk(
  'c2Framework/createNode',
  async (payload: CreateNodePayload, { rejectWithValue }) => {
    try {
      const response = await c2FrameworkAction.createNode(payload);
      const result = response.data as C2ApiResponse<C2Node>;

      if (!result?.success) {
        throw new Error(result?.message ?? 'Failed to create node');
      }
      return result.data;
    } catch (error: any) {
      const message =
        error?.response?.data?.message ??
        error.message ??
        'Failed to create node';
      return rejectWithValue(message);
    }
  }
);

export const fetchOrigins = createAsyncThunk(
  'c2Framework/fetchOrigins',
  async (
    params: { profileId: string; frameworkId: string },
    { rejectWithValue }
  ) => {
    try {
      if (!params.profileId || !params.frameworkId) {
        throw new Error('Profile ID and Framework ID are required');
      }
      const response = await c2FrameworkAction.fetchOrigins(params);
      const payload = response.data as C2ApiResponse<C2Origin[]>;

      if (!payload?.success) {
        throw new Error(payload?.message ?? 'Failed to load origins');
      }
      return payload.data;
    } catch (error: any) {
      const message =
        error?.response?.data?.message ??
        error.message ??
        'Failed to load origins';
      return rejectWithValue(message);
    }
  }
);

export const fetchStatistics = createAsyncThunk(
  'c2Framework/fetchStatistics',
  async (
    params: { profileId: string; frameworkId: string },
    { rejectWithValue }
  ) => {
    try {
      if (!params.profileId || !params.frameworkId) {
        throw new Error('Profile ID and Framework ID are required');
      }
      const response = await c2FrameworkAction.fetchStatistics(params);
      const payload = response.data as C2ApiResponse<C2Statistics>;

      if (!payload?.success) {
        throw new Error(payload?.message ?? 'Failed to load statistics');
      }
      return payload.data;
    } catch (error: any) {
      const message =
        error?.response?.data?.message ??
        error.message ??
        'Failed to load statistics';
      return rejectWithValue(message);
    }
  }
);

export const deleteFramework = createAsyncThunk(
  'c2Framework/deleteFramework',
  async (
    params: { frameworkId: string; profileId: string; subprofileId?: string },
    { rejectWithValue }
  ) => {
    try {
      if (!params.frameworkId) {
        throw new Error('Framework ID is required');
      }
      if (!params.profileId) {
        throw new Error('Profile ID is required');
      }
      const response = await c2FrameworkAction.deleteFramework(params);
      const result = response.data as C2ApiResponse<{ _id: string }>;

      if (!result?.success) {
        throw new Error(result?.message ?? 'Failed to delete framework');
      }
      toast({
        title: 'Success',
        description: result.message || 'Framework deleted successfully',
      });
      return params.frameworkId;
    } catch (error: any) {
      const message =
        error?.response?.data?.message ??
        error.message ??
        'Failed to delete framework';
      toast({
        variant: 'destructive',
        title: 'Error',
        description: message,
      });
      return rejectWithValue(message);
    }
  }
);

