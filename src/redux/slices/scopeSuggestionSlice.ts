import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { fetchScopeSuggestion } from '../asyncthunk/scopeSuggestion';
import { ScopeSuggestionResponsePayload } from '../types/ScopeSuggestion';

export interface ScopeSuggestionState {
  data: ScopeSuggestionResponsePayload | null;
  loading: boolean;
  error: string | null;
}

const initialState: ScopeSuggestionState = {
  data: null,
  loading: false,
  error: null,
};

const scopeSuggestionSlice = createSlice({
  name: 'scopeSuggestion',
  initialState,
  reducers: {
    clearScopeSuggestion: (state) => {
      state.data = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchScopeSuggestion.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchScopeSuggestion.fulfilled, (state, action: PayloadAction<ScopeSuggestionResponsePayload>) => {
        state.loading = false;
        state.data = action.payload;
        state.error = null;
      })
      .addCase(fetchScopeSuggestion.rejected, (state, action) => {
        state.loading = false;
        state.error =
          typeof action.payload === 'string'
            ? action.payload
            : 'Unable to fetch scope suggestion';
        state.data = null;
      });
  },
});

export const { clearScopeSuggestion } = scopeSuggestionSlice.actions;
export default scopeSuggestionSlice.reducer;

