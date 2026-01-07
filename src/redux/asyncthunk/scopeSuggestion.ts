import { createAsyncThunk } from '@reduxjs/toolkit';
import ScopeSuggestionAction from '../actions/ScopeSuggestion';
import { ScopeSuggestionRequestPayload } from '../types/ScopeSuggestion';

const scopeSuggestionAction = new ScopeSuggestionAction();

export const fetchScopeSuggestion = createAsyncThunk(
  'scopeSuggestion/fetch',
  async (payload: ScopeSuggestionRequestPayload, { rejectWithValue, fulfillWithValue }) => {
    try {
      const response = await scopeSuggestionAction.fetchScopeSuggestion(payload);
      return fulfillWithValue(response.data);
    } catch (error: any) {
      const fallbackMessage = error?.response?.data?.message || 'Failed to fetch scope suggestion';
      return rejectWithValue(error?.response?.data || fallbackMessage);
    }
  }
);

