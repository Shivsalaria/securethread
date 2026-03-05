import { configureStore } from '@reduxjs/toolkit';
import profileReducer from '../slices/profileSlice';
import subprofileReducer from '../slices/Subprofile';
import notesReducer from '../slices/notesSlice';
import mdReducer from '../slices/mdSlice';
import mitreReducer from '../slices/MitreSlice';
import atlasReducer from '../slices/AtlasSlice';
import attackPlanReducer from '../slices/attackPlanSlice';
import toolSuggestionReducer from '../slices/toolSuggestionSlice';
import analyticsReducer from '../slices/analyticsSlice';
import redteamingReducer from '../slices/redteamingSlice';
import scopeSuggestionReducer from '../slices/scopeSuggestionSlice';
import c2FrameworkReducer from '../slices/c2FrameworkSlice';
import authReducer from '@/modules/auth/redux/authSlice';
import adminReducer from '@/modules/auth/redux/adminSlice';
import chatReducer from '@/modules/auth/redux/chatSlice';

export const store = configureStore({
  reducer: {
    profile: profileReducer,
    subprofile: subprofileReducer,
    notes: notesReducer,
    md: mdReducer,
    mitre: mitreReducer,
    atlas: atlasReducer,
    attackPlan: attackPlanReducer,
    toolSuggestion: toolSuggestionReducer,
    analytics: analyticsReducer,
    redteaming: redteamingReducer,
    scopeSuggestion: scopeSuggestionReducer,
    c2Framework: c2FrameworkReducer,
    auth: authReducer,
    admin: adminReducer,
    chat: chatReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

