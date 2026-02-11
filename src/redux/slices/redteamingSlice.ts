import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import {
  RedteamingConfig,
  RedteamingHttpConfig,
  RedteamingScan,
} from '../types/Redteaming';
import {
  createRedteamingConfig,
  createRedteamingHttpConfig,
  deleteRedteamingConfig,
  deleteRedteamingHttpConfig,
  deleteRedteamingScan,
  fetchRedteamingConfigDetails,
  fetchRedteamingConfigs,
  fetchRedteamingHttpConfigs,
  fetchRedteamingScanDetails,
  fetchRedteamingScans,
  startRedteamingScan,
} from '../asyncthunk/Redteaming';

export interface RedteamingState {
  configs: RedteamingConfig[];
  httpConfigs: RedteamingHttpConfig[];
  scans: RedteamingScan[];
  selectedConfigDetails: RedteamingConfig | null;
  selectedScanDetails: RedteamingScan | null;
  loadingConfigs: boolean;
  loadingHttpConfigs: boolean;
  loadingScans: boolean;
  loadingConfigDetails: boolean;
  loadingScanDetails: boolean;
  startingScan: boolean;
  error: string | null;
}

const initialState: RedteamingState = {
  configs: [],
  httpConfigs: [],
  scans: [],
  selectedConfigDetails: null,
  selectedScanDetails: null,
  loadingConfigs: false,
  loadingHttpConfigs: false,
  loadingScans: false,
  loadingConfigDetails: false,
  loadingScanDetails: false,
  startingScan: false,
  error: null,
};

const redteamingSlice = createSlice({
  name: 'redteaming',
  initialState,
  reducers: {
    clearRedteamingError(state) {
      state.error = null;
    },
    setRedteamingError(state, action: PayloadAction<string | null>) {
      state.error = action.payload ?? null;
    },
    clearRedteamingSelection(state) {
      state.selectedConfigDetails = null;
      state.selectedScanDetails = null;
    },
  },
  extraReducers: (builder) => {
    // Configs
    builder
      .addCase(fetchRedteamingConfigs.pending, (state) => {
        state.loadingConfigs = true;
        state.error = null;
      })
      .addCase(fetchRedteamingConfigs.fulfilled, (state, action) => {
        state.loadingConfigs = false;
        state.configs = action.payload;
      })
      .addCase(fetchRedteamingConfigs.rejected, (state, action) => {
        state.loadingConfigs = false;
        state.error = action.payload ?? 'Unable to load redteaming configs';
      })
      .addCase(createRedteamingConfig.pending, (state) => {
        state.error = null;
      })
      .addCase(createRedteamingConfig.rejected, (state, action) => {
        state.error = action.payload ?? 'Unable to save redteaming config';
      })
      .addCase(deleteRedteamingConfig.pending, (state) => {
        state.error = null;
      })
      .addCase(deleteRedteamingConfig.rejected, (state, action) => {
        state.error = action.payload ?? 'Unable to delete redteaming config';
      })
      .addCase(fetchRedteamingConfigDetails.pending, (state) => {
        state.loadingConfigDetails = true;
        state.error = null;
      })
      .addCase(fetchRedteamingConfigDetails.fulfilled, (state, action) => {
        state.loadingConfigDetails = false;
        state.selectedConfigDetails = action.payload;
      })
      .addCase(fetchRedteamingConfigDetails.rejected, (state, action) => {
        state.loadingConfigDetails = false;
        state.error = action.payload ?? 'Unable to load redteaming config details';
      });

    // HTTP Configs
    builder
      .addCase(fetchRedteamingHttpConfigs.pending, (state) => {
        state.loadingHttpConfigs = true;
        state.error = null;
      })
      .addCase(fetchRedteamingHttpConfigs.fulfilled, (state, action) => {
        state.loadingHttpConfigs = false;
        state.httpConfigs = action.payload;
      })
      .addCase(fetchRedteamingHttpConfigs.rejected, (state, action) => {
        state.loadingHttpConfigs = false;
        state.error = action.payload ?? 'Unable to load HTTP configs';
      })
      .addCase(createRedteamingHttpConfig.pending, (state) => {
        state.error = null;
      })
      .addCase(createRedteamingHttpConfig.rejected, (state, action) => {
        state.error = action.payload ?? 'Unable to save HTTP config';
      })
      .addCase(deleteRedteamingHttpConfig.pending, (state) => {
        state.error = null;
      })
      .addCase(deleteRedteamingHttpConfig.rejected, (state, action) => {
        state.error = action.payload ?? 'Unable to delete HTTP config';
      });

    // Scans
    builder
      .addCase(fetchRedteamingScans.pending, (state) => {
        state.loadingScans = true;
        state.error = null;
      })
      .addCase(fetchRedteamingScans.fulfilled, (state, action) => {
        state.loadingScans = false;
        state.scans = action.payload;
      })
      .addCase(fetchRedteamingScans.rejected, (state, action) => {
        state.loadingScans = false;
        state.error = action.payload ?? 'Unable to load scans';
      })
      .addCase(startRedteamingScan.pending, (state) => {
        state.startingScan = true;
        state.error = null;
      })
      .addCase(startRedteamingScan.fulfilled, (state) => {
        state.startingScan = false;
      })
      .addCase(startRedteamingScan.rejected, (state, action) => {
        state.startingScan = false;
        state.error = action.payload ?? 'Unable to start scan';
      })
      .addCase(fetchRedteamingScanDetails.pending, (state) => {
        state.loadingScanDetails = true;
        state.error = null;
      })
      .addCase(fetchRedteamingScanDetails.fulfilled, (state, action) => {
        state.loadingScanDetails = false;
        state.selectedScanDetails = action.payload;
      })
      .addCase(fetchRedteamingScanDetails.rejected, (state, action) => {
        state.loadingScanDetails = false;
        state.error = action.payload ?? 'Unable to load scan details';
      })
      .addCase(deleteRedteamingScan.pending, (state) => {
        state.error = null;
      })
      .addCase(deleteRedteamingScan.rejected, (state, action) => {
        state.error = action.payload ?? 'Unable to delete scan';
      });
  },
});

export const {
  clearRedteamingError,
  setRedteamingError,
  clearRedteamingSelection,
} = redteamingSlice.actions;

export default redteamingSlice.reducer;

