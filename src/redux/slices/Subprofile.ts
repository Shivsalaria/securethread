import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface SubProfile {
  _id: string;
  name: string;
  target: string;
  description: string;
  profile: string;
  __v?: number;
  notes?: string[];
}

export interface SubprofileState {
  subProfiles: SubProfile[];
  loading: boolean;
  error: string | null;
  parentProfile: string | null;
}

const initialState: SubprofileState = {
  subProfiles: [],
  loading: false,
  error: null,
  parentProfile: null,
};

const subprofileSlice = createSlice({
  name: 'subprofile',
  initialState,
  reducers: {
    createSubProfileStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    createSubProfileSuccess: (state, action: PayloadAction<SubProfile>) => {
      const existingIndex = state.subProfiles.findIndex((subProfile) => subProfile._id === action.payload._id);
      if (existingIndex !== -1) {
        state.subProfiles[existingIndex] = action.payload;
      } else {
        state.subProfiles.push(action.payload);
      }
      state.loading = false;
      state.error = null;
    },
    createSubProfileFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },

    fetchSubProfilesStart: (state, action: PayloadAction<string | undefined>) => {
      state.loading = true;
      state.error = null;
      state.parentProfile = action.payload ?? null;
      state.subProfiles = [];
    },
    fetchSubProfilesSuccess: (state, action: PayloadAction<SubProfile[]>) => {
      state.subProfiles = action.payload;
      state.loading = false;
      state.error = null;
    },
    fetchSubProfilesFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },

    deleteSubProfileStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    deleteSubProfileSuccess: (state, action: PayloadAction<{ id?: string; name?: string }>) => {
      state.subProfiles = state.subProfiles.filter((subProfile) => {
        if (action.payload.id) {
          return subProfile._id !== action.payload.id;
        }
        if (action.payload.name) {
          return subProfile.name !== action.payload.name;
        }
        return true;
      });
      state.loading = false;
      state.error = null;
    },
    deleteSubProfileFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },

    resetSubProfiles: (state) => {
      state.subProfiles = [];
      state.parentProfile = null;
      state.loading = false;
      state.error = null;
    },
  },
});

export const {
  createSubProfileStart,
  createSubProfileSuccess,
  createSubProfileFailure,
  fetchSubProfilesStart,
  fetchSubProfilesSuccess,
  fetchSubProfilesFailure,
  deleteSubProfileStart,
  deleteSubProfileSuccess,
  deleteSubProfileFailure,
  resetSubProfiles,
} = subprofileSlice.actions;

export default subprofileSlice.reducer;

