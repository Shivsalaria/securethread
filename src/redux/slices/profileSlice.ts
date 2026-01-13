import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface SubProfile {
  _id: string;
  name: string;
  target: string;
  description: string;
  profile: string;
  __v: number;
  notes?: string[];
}

interface Profile {
  _id: string;
  name: string;
  target: string;
  description: string;
  notes: string[];
  mds: string[];
  sub_profiles: SubProfile[];
  __v: number;
  history: string[];
}

interface ProfileHistory {
  profileId: string;
  history: any[];
}

export interface ProfileState {
  profiles: Profile[];
  activeProfile: string | null;
  loading: boolean;
  error: string | null;
  profileHistory: { [key: string]: any[] };
}

const initialState: ProfileState = {
  profiles: [],
  activeProfile: localStorage.getItem('selectedProfile') || 'default',
  loading: false,
  error: null,
  profileHistory: {}
};

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    // Create Profile
    createProfileStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    createProfileSuccess: (state,action:any) => {
      state.profiles= action.payload;
      state.loading = false;
      state.error = null;
    },
    createProfileFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Fetch Profiles
    fetchProfilesStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchProfilesSuccess: (state, action: PayloadAction<Profile[]>) => {
      state.profiles = action.payload;
      state.loading = false;
      state.error = null;
    },
    fetchProfilesFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Fetch Profile History
    fetchProfileHistoryStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchProfileHistorySuccess: (state, action: PayloadAction<ProfileHistory>) => {
      state.profileHistory[action.payload.profileId] = action.payload.history;
      state.loading = false;
      state.error = null;
    },
    fetchProfileHistoryFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Other existing reducers
    setActiveProfile: (state, action: PayloadAction<string | null>) => {
      state.activeProfile = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setProfiles: (state, action: any) => {
      state.profiles = action.payload;
    },

    // Delete Profile
    deleteProfileStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    deleteProfileSuccess: (state, action: PayloadAction<string>) => {
      state.profiles = state.profiles.filter(profile => profile._id !== action.payload);
      state.loading = false;
      state.error = null;
      if (state.activeProfile === action.payload) {
        state.activeProfile = null;
        localStorage.removeItem('selectedProfile');
      }
    },
    deleteProfileFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const {
  createProfileStart,
  createProfileSuccess,
  createProfileFailure,
  fetchProfilesStart,
  fetchProfilesSuccess,
  fetchProfilesFailure,
  fetchProfileHistoryStart,
  fetchProfileHistorySuccess,
  fetchProfileHistoryFailure,
  setActiveProfile,
  setLoading,
  setError,
  setProfiles,
  deleteProfileStart,
  deleteProfileSuccess,
  deleteProfileFailure
} = profileSlice.actions;

export default profileSlice.reducer;

