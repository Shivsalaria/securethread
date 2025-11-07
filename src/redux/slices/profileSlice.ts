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
  subProfiles: SubProfile[];
  activeProfile: string | null;
  loading: boolean;
  error: string | null;
  profileHistory: { [key: string]: any[] };
}

const initialState: ProfileState = {
  profiles: [],
  subProfiles: [],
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

    // Create Sub Profile
    createSubProfileStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    createSubProfileSuccess: (state, action: any) => {
      state.subProfiles = action.payload;
      state.loading = false;
      state.error = null;
    },
    createSubProfileFailure: (state, action: PayloadAction<string>) => {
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

    // Fetch Sub Profiles
    fetchSubProfilesStart: (state) => {
      state.loading = true;
      state.error = null;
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

    // Delete Sub Profile
    deleteSubProfileStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    deleteSubProfileSuccess: (state, action: PayloadAction<{profileName: string, subProfileName: string}>) => {
      const profile = state.profiles.find(p => p.name === action.payload.profileName);
      if (profile) {
        profile.sub_profiles = profile.sub_profiles.filter(sp => sp.name !== action.payload.subProfileName);
      }
      state.loading = false;
      state.error = null;
    },
    deleteSubProfileFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    }
  },
});

export const {
  createProfileStart,
  createProfileSuccess,
  createProfileFailure,
  createSubProfileStart,
  createSubProfileSuccess,
  createSubProfileFailure,
  fetchProfilesStart,
  fetchProfilesSuccess,
  fetchProfilesFailure,
  fetchSubProfilesStart,
  fetchSubProfilesSuccess,
  fetchSubProfilesFailure,
  fetchProfileHistoryStart,
  fetchProfileHistorySuccess,
  fetchProfileHistoryFailure,
  setActiveProfile,
  setLoading,
  setError,
  setProfiles,
  deleteProfileStart,
  deleteProfileSuccess,
  deleteProfileFailure,
  deleteSubProfileStart,
  deleteSubProfileSuccess,
  deleteSubProfileFailure
} = profileSlice.actions;

export default profileSlice.reducer;

