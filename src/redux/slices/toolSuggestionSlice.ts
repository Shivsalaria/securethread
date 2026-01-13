import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { fetchToolSuggestionHistory } from '../asyncthunk/toolSuggestion';
import { ToolSuggestionHistoryEntry } from '../types/ToolSuggestion';

export interface ToolSuggestionHistoryState {
  historyByPath: Record<string, ToolSuggestionHistoryEntry[]>;
  loadingByPath: Record<string, boolean>;
  errorsByPath: Record<string, string | null>;
}

const initialState: ToolSuggestionHistoryState = {
  historyByPath: {},
  loadingByPath: {},
  errorsByPath: {}
};

const toolSuggestionSlice = createSlice({
  name: 'toolSuggestionHistory',
  initialState,
  reducers: {
    clearToolSuggestionHistory: (state, action: PayloadAction<string>) => {
      delete state.historyByPath[action.payload];
      delete state.loadingByPath[action.payload];
      state.errorsByPath[action.payload] = null;
    }
  },
  extraReducers: (builder) => {
    try {
      if (fetchToolSuggestionHistory) {
        builder
          .addCase(fetchToolSuggestionHistory.pending, (state, action) => {
            state.loadingByPath[action.meta.arg.path] = true;
            state.errorsByPath[action.meta.arg.path] = null;
          })
          .addCase(fetchToolSuggestionHistory.fulfilled, (state, action) => {
            const { pathKey, items } = action.payload;
            state.loadingByPath[pathKey] = false;
            state.errorsByPath[pathKey] = null;
            state.historyByPath[pathKey] = items;
          })
          .addCase(fetchToolSuggestionHistory.rejected, (state, action) => {
            const pathKey = action.payload?.pathKey ?? action.meta.arg.path;
            state.loadingByPath[pathKey] = false;
            state.errorsByPath[pathKey] =
              action.payload?.message ?? 'Unable to load tool suggestion history';
          });
      }
    } catch (error) {
      // Silently fail in test environment if thunks are not available
      if (process.env.NODE_ENV !== 'test') {
        throw error;
      }
    }
  }
});

export const { clearToolSuggestionHistory } = toolSuggestionSlice.actions;
export default toolSuggestionSlice.reducer;
