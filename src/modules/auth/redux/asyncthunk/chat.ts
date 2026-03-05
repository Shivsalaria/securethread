import { createAsyncThunk } from '@reduxjs/toolkit';
import ChatAction from '../actions/Chat';
import { ChatHistoryPayload, DeleteMessagePayload, MarkReadPayload, UploadUrlPayload } from '../types/Chat';

const chatAction = new ChatAction();

export const fetchChatHistory = createAsyncThunk(
  'chat/fetchHistory',
  async (params: ChatHistoryPayload, { rejectWithValue, fulfillWithValue }) => {
    try {
      const response = await chatAction.getHistory(params);
      if (response.status === 200) {
        return fulfillWithValue({ ...response.data.data, initial: !params.cursor });
      }
      return rejectWithValue('Failed to load chat history');
    } catch (error: any) {
      return rejectWithValue(
        error?.response?.data?.error?.message || error?.message || 'Failed to load chat history'
      );
    }
  }
);

export const deleteChatMessage = createAsyncThunk(
  'chat/deleteMessage',
  async (payload: DeleteMessagePayload, { rejectWithValue, fulfillWithValue }) => {
    try {
      const response = await chatAction.deleteMessage(payload.messageId);
      if (response.status === 200 || response.status === 204) {
        return fulfillWithValue(payload.messageId);
      }
      return rejectWithValue('Failed to delete message');
    } catch (error: any) {
      return rejectWithValue(
        error?.response?.data?.error?.message || error?.message || 'Failed to delete message'
      );
    }
  }
);

export const markChatRead = createAsyncThunk(
  'chat/markRead',
  async (payload: MarkReadPayload, { rejectWithValue }) => {
    try {
      await chatAction.markRead(payload);
    } catch (error: any) {
      return rejectWithValue(
        error?.response?.data?.error?.message || error?.message || 'Failed to mark as read'
      );
    }
  }
);

/**
 * POST JSON { fileName, messageId, mimeType, sizeBytes } → get presigned uploadUrl + fileId.
 * Caller is responsible for then PUT-ing the binary to uploadUrl.
 */
export const getAttachmentUploadUrl = createAsyncThunk(
  'chat/getUploadUrl',
  async (payload: UploadUrlPayload, { rejectWithValue, fulfillWithValue }) => {
    try {
      const response = await chatAction.getUploadUrl(payload);
      if (response.status === 200 || response.status === 201) {
        return fulfillWithValue(response.data.data);
      }
      return rejectWithValue('Failed to get upload URL');
    } catch (error: any) {
      return rejectWithValue(
        error?.response?.data?.error?.message || error?.message || 'Failed to get upload URL'
      );
    }
  }
);

export const getAttachmentDownloadUrl = createAsyncThunk(
  'chat/getDownloadUrl',
  async (attachmentId: string, { rejectWithValue, fulfillWithValue }) => {
    try {
      const response = await chatAction.getDownloadUrl(attachmentId);
      if (response.status === 200) {
        return fulfillWithValue(response.data.data);
      }
      return rejectWithValue('Failed to get download URL');
    } catch (error: any) {
      return rejectWithValue(
        error?.response?.data?.error?.message || error?.message || 'Failed to get download URL'
      );
    }
  }
);
