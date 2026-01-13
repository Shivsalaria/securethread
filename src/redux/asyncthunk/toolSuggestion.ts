import { createAsyncThunk } from '@reduxjs/toolkit';
import ToolSuggestionAction from '../actions/ToolSuggestion';
import {
  ToolSuggestionHistoryEntry,
  ToolSuggestionHistoryRequestPayload,
  ToolSuggestionRequestPayload,
  ToolSuggestionResponse,
} from '../types/ToolSuggestion';

const toolSuggestionAction = new ToolSuggestionAction();

interface ToolSuggestionErrorPayload {
  message: string;
  pathKey: string;
}

export const fetchToolSuggestion = createAsyncThunk<
  ToolSuggestionResponse & { pathKey: string },
  ToolSuggestionRequestPayload,
  { rejectValue: ToolSuggestionErrorPayload }
>('toolSuggestion/fetch', async (payload, { rejectWithValue }) => {
  try {
    const response = await toolSuggestionAction.fetchSuggestions(payload);
    const data = response?.data?.data ?? response?.data ?? {};
    const normalized: ToolSuggestionResponse & { pathKey: string } = {
      cached: data.cached ?? false,
      path: data.path ?? payload.path,
      success: data.success ?? true,
      suggestions: data.suggestions ?? '',
      technique: data.technique ?? data.technique_name ?? payload.technique_name ?? '',
      technique_id: data.technique_id ?? payload.technique_id ?? '',
      technique_name: data.technique_name ?? payload.technique_name ?? '',
      tokens_used: data.tokens_used,
      pathKey: payload.path
    };
    return normalized;
  } catch (error: any) {
    const message = error?.response?.data?.message ?? error.message ?? 'Failed to fetch tool suggestions';
    return rejectWithValue({ message, pathKey: payload.path });
  }
});

export const fetchToolSuggestionHistory = createAsyncThunk<
  { pathKey: string; items: ToolSuggestionHistoryEntry[] },
  ToolSuggestionHistoryRequestPayload,
  { rejectValue: ToolSuggestionErrorPayload }
>('toolSuggestion/history', async (payload, { rejectWithValue }) => {
  try {
    const response = await toolSuggestionAction.fetchSuggestionHistory(payload);
    const records = response?.data?._res ?? response?.data?.data ?? [];

    const items: ToolSuggestionHistoryEntry[] = Array.isArray(records)
      ? records.map((entry: any) => {
          const normalizeRefinements = Array.isArray(entry?.refinementHistory)
            ? entry.refinementHistory.map((ref: any) => ({
                _id: ref?._id ?? ref?.id,
                feedback: ref?.feedback ?? ref?.feedback_text,
                refinedContent: ref?.refinedContent ?? ref?.refined_content ?? '',
                refinedAt: ref?.refinedAt ?? ref?.refined_at,
                tokensUsed: ref?.tokensUsed ?? ref?.tokens_used,
              }))
            : [];

          return {
            _id: entry?._id ?? entry?.id,
            profileId: entry?.profileId ?? payload.profileId,
            path: entry?.path ?? payload.path,
            content: entry?.content ?? entry?.refinedContent ?? '',
            technique: entry?.technique ?? entry?.technique_name,
            modelName: entry?.modelName ?? entry?.model,
            model: entry?.model,
            version: entry?.version,
            targetDescription: entry?.targetDescription ?? entry?.target_description,
            tokensUsed: entry?.tokensUsed ?? entry?.tokens_used,
            refinementHistory: normalizeRefinements,
            createdAt: entry?.createdAt,
            updatedAt: entry?.updatedAt,
            generatedAt: entry?.generatedAt,
            lastRefinedAt: entry?.lastRefinedAt,
            status: entry?.status,
          };
        })
      : [];

    return { pathKey: payload.path, items };
  } catch (error: any) {
    const message =
      error?.response?.data?.message ?? error.message ?? 'Failed to load tool suggestion history';
    return rejectWithValue({ message, pathKey: payload.path });
  }
});

