import { configureStore } from '@reduxjs/toolkit';
import profileReducer from '../store/slices/profileSlice';
import notesReducer from '../store/slices/notesSlice';
import mdReducer from '../store/slices/mdSlice';
export const store = configureStore({
  reducer: {
    profile: profileReducer,
    notes: notesReducer,
    md: mdReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch; 