import { createAsyncThunk } from '@reduxjs/toolkit';
import RedteamingAction, {
  CreateConfigPayload,
  CreateHttpConfigPayload,
} from '../actions/Redteaming';
import {
  RedteamingConfig,
  RedteamingHttpConfig,
  RedteamingScan,
} from '../types/Redteaming';

const redteamingAction = new RedteamingAction();

export const fetchRedteamingConfigs = createAsyncThunk<
  RedteamingConfig[],
  void,
  { rejectValue: string }
>('redteaming/fetchConfigs', async (_, { rejectWithValue }) => {
  try {
    const response = await redteamingAction.fetchConfigs();
    return response.data?.data ?? [];
  } catch (error: any) {
    const message =
      error?.response?.data?.error ??
      error?.response?.data?.message ??
      error?.message ??
      'Unable to load redteaming configs';
    return rejectWithValue(message);
  }
});

export const createRedteamingConfig = createAsyncThunk<
  void,
  CreateConfigPayload,
  { rejectValue: string }
>('redteaming/createConfig', async (payload, { rejectWithValue, dispatch }) => {
  try {
    await redteamingAction.createConfig(payload);
    // refresh list
    dispatch(fetchRedteamingConfigs());
  } catch (error: any) {
    const message =
      error?.response?.data?.error ??
      error?.response?.data?.message ??
      error?.message ??
      'Unable to save redteaming config';
    return rejectWithValue(message);
  }
});

export const deleteRedteamingConfig = createAsyncThunk<
  void,
  string,
  { rejectValue: string }
>('redteaming/deleteConfig', async (name, { rejectWithValue, dispatch }) => {
  try {
    await redteamingAction.deleteConfig(name);
    dispatch(fetchRedteamingConfigs());
  } catch (error: any) {
    const message =
      error?.response?.data?.error ??
      error?.response?.data?.message ??
      error?.message ??
      'Unable to delete redteaming config';
    return rejectWithValue(message);
  }
});

export const fetchRedteamingConfigDetails = createAsyncThunk<
  RedteamingConfig,
  string,
  { rejectValue: string }
>('redteaming/fetchConfigDetails', async (name, { rejectWithValue }) => {
  try {
    const response = await redteamingAction.fetchConfigDetails(name);
    return response.data?.data;
  } catch (error: any) {
    const message =
      error?.response?.data?.error ??
      error?.response?.data?.message ??
      error?.message ??
      'Unable to load redteaming config details';
    return rejectWithValue(message);
  }
});

export const fetchRedteamingHttpConfigs = createAsyncThunk<
  RedteamingHttpConfig[],
  void,
  { rejectValue: string }
>('redteaming/fetchHttpConfigs', async (_, { rejectWithValue }) => {
  try {
    const response = await redteamingAction.fetchHttpConfigs();
    return response.data?.data ?? [];
  } catch (error: any) {
    const message =
      error?.response?.data?.error ??
      error?.response?.data?.message ??
      error?.message ??
      'Unable to load HTTP configs';
    return rejectWithValue(message);
  }
});

export const createRedteamingHttpConfig = createAsyncThunk<
  void,
  CreateHttpConfigPayload,
  { rejectValue: string }
>('redteaming/createHttpConfig', async (payload, { rejectWithValue, dispatch }) => {
  try {
    await redteamingAction.createHttpConfig(payload);
    dispatch(fetchRedteamingHttpConfigs());
  } catch (error: any) {
    const message =
      error?.response?.data?.error ??
      error?.response?.data?.message ??
      error?.message ??
      'Unable to save HTTP config';
    return rejectWithValue(message);
  }
});

export const deleteRedteamingHttpConfig = createAsyncThunk<
  void,
  string,
  { rejectValue: string }
>('redteaming/deleteHttpConfig', async (name, { rejectWithValue, dispatch }) => {
  try {
    await redteamingAction.deleteHttpConfig(name);
    dispatch(fetchRedteamingHttpConfigs());
  } catch (error: any) {
    const message =
      error?.response?.data?.error ??
      error?.response?.data?.message ??
      error?.message ??
      'Unable to delete HTTP config';
    return rejectWithValue(message);
  }
});

export interface FetchRedteamingScansArgs {
  configName?: string;
}

export const fetchRedteamingScans = createAsyncThunk<
  RedteamingScan[],
  FetchRedteamingScansArgs | void,
  { rejectValue: string }
>('redteaming/fetchScans', async (args, { rejectWithValue }) => {
  const configName = args && 'configName' in args ? args.configName : undefined;
  try {
    const response = await redteamingAction.fetchScans(configName);
    return response.data?.data ?? [];
  } catch (error: any) {
    const message =
      error?.response?.data?.error ??
      error?.response?.data?.message ??
      error?.message ??
      'Unable to load scans';
    return rejectWithValue(message);
  }
});

export interface StartRedteamingScanArgs {
  configName: string;
}

export const startRedteamingScan = createAsyncThunk<
  string | undefined,
  StartRedteamingScanArgs,
  { rejectValue: string }
>('redteaming/startScan', async ({ configName }, { rejectWithValue, dispatch }) => {
  try {
    const response = await redteamingAction.startScan(configName);
    const scanId: string | undefined = response.data?.data?.scanId;
    // refresh scans
    dispatch(fetchRedteamingScans({ configName }));
    return scanId;
  } catch (error: any) {
    const message =
      error?.response?.data?.error ??
      error?.response?.data?.message ??
      error?.message ??
      'Unable to start scan';
    return rejectWithValue(message);
  }
});

export const fetchRedteamingScanDetails = createAsyncThunk<
  RedteamingScan,
  string,
  { rejectValue: string }
>('redteaming/fetchScanDetails', async (scanId, { rejectWithValue }) => {
  try {
    const response = await redteamingAction.fetchScanDetails(scanId);
    return response.data?.data;
  } catch (error: any) {
    const message =
      error?.response?.data?.error ??
      error?.response?.data?.message ??
      error?.message ??
      'Unable to load scan details';
    return rejectWithValue(message);
  }
});

export const deleteRedteamingScan = createAsyncThunk<
  void,
  string,
  { rejectValue: string }
>('redteaming/deleteScan', async (scanId, { rejectWithValue, dispatch }) => {
  try {
    await redteamingAction.deleteScan(scanId);
    dispatch(fetchRedteamingScans());
  } catch (error: any) {
    const message =
      error?.response?.data?.error ??
      error?.response?.data?.message ??
      error?.message ??
      'Unable to delete scan';
    return rejectWithValue(message);
  }
});

