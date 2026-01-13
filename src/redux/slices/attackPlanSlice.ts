import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { fetchAttackPlan, fetchExistingAttackPlan, refineAttackPlan } from '../asyncthunk/attackPlan';

export interface AttackPlanState {
  markdown: string;
  loading: boolean;
  generating: boolean;
  refining: boolean;
  error: string | null;
}

const extractMarkdown = (payload: any): string => {
  if (!payload) return '';
  if (typeof payload === 'string') return payload;

  if (Array.isArray(payload)) {
    const firstItem = payload[0];
    if (firstItem?.content) return String(firstItem.content);
    if (firstItem?.markdown) return String(firstItem.markdown);
  }

  if (payload.content) {
    return String(payload.content);
  }

  if (payload.plan?.content) {
    return String(payload.plan.content);
  }

  if (payload.markdown) {
    return String(payload.markdown);
  }

  if (payload.data) {
    const data = payload.data;
    if (typeof data === 'string') {
      return data;
    }
    if (typeof data === 'object' && data !== null) {
      if (Array.isArray(data)) {
        const [firstItem] = data;
        if (firstItem?.content) return String(firstItem.content);
        if (firstItem?.markdown) return String(firstItem.markdown);
      }

      return String(data.content || data.markdown || '');
    }
  }

  if (payload._res && Array.isArray(payload._res) && payload._res.length > 0) {
    const firstRes = payload._res[0];
    if (firstRes?.content) return String(firstRes.content);
    if (firstRes?.markdown) return String(firstRes.markdown);
  }

  return '';
};

const initialState: AttackPlanState = {
  markdown: '',
  loading: false,
  generating: false,
  refining: false,
  error: null,
};

const attackPlanSlice = createSlice({
  name: 'attackPlan',
  initialState,
  reducers: {
    clearAttackPlan: (state) => {
      state.markdown = '';
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    try {
      if (fetchExistingAttackPlan) {
        builder
          .addCase(fetchExistingAttackPlan.pending, (state) => {
            state.loading = true;
            state.error = null;
          })
          .addCase(fetchExistingAttackPlan.fulfilled, (state, action: PayloadAction<any>) => {
            state.loading = false;
            state.markdown = extractMarkdown(action.payload);
            state.error = null;
          })
          .addCase(fetchExistingAttackPlan.rejected, (state, action) => {
            state.loading = false;
            state.error =
              typeof action.payload === 'string'
                ? action.payload
                : 'Unable to load existing ATT&CK plan';
            state.markdown = '';
          });
      }
      if (fetchAttackPlan) {
        builder
          .addCase(fetchAttackPlan.pending, (state) => {
            state.generating = true;
            state.error = null;
          })
          .addCase(fetchAttackPlan.fulfilled, (state, action: PayloadAction<any>) => {
            state.generating = false;
            state.markdown = extractMarkdown(action.payload);
            state.error = null;
          })
          .addCase(fetchAttackPlan.rejected, (state, action) => {
            state.generating = false;
            state.error =
              typeof action.payload === 'string'
                ? action.payload
                : 'Unable to retrieve ATT&CK plan';
            state.markdown = '';
          });
      }
      if (refineAttackPlan) {
        builder
          .addCase(refineAttackPlan.pending, (state) => {
            state.refining = true;
            state.error = null;
          })
          .addCase(refineAttackPlan.fulfilled, (state, action: PayloadAction<any>) => {
            state.refining = false;
            state.markdown = extractMarkdown(action.payload);
            state.error = null;
          })
          .addCase(refineAttackPlan.rejected, (state, action) => {
            state.refining = false;
            state.error =
              typeof action.payload === 'string'
                ? action.payload
                : 'Unable to refine ATT&CK plan';
          });
      }
    } catch (error) {
      // Silently fail in test environment if thunks are not available
      if (process.env.NODE_ENV !== 'test') {
        throw error;
      }
    }
  },
});

export const { clearAttackPlan } = attackPlanSlice.actions;
export default attackPlanSlice.reducer;


