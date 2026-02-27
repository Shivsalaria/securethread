import { createAsyncThunk } from '@reduxjs/toolkit';
import SystemLogsAction from '../actions/SystemLogs';
import {
  getSystemLogsStart,
  getSystemLogsSuccess,
  getSystemLogsFailure,
} from '@/modules/auth/redux/adminSlice';

const systemLogsAction = new SystemLogsAction();

// Fetch system logs
export const fetchSystemLogs = createAsyncThunk(
  'admin/getSystemLogs',
  async (
    { page = 1, limit = 10 }: { page?: number; limit?: number } = {},
    { rejectWithValue, fulfillWithValue, dispatch }
  ) => {
    try {
      dispatch(getSystemLogsStart());
      const response = await systemLogsAction.getSystemLogs(page, limit);
      const logs = response.data?.data?.logs || [];
      const pagination = response.data?.data?.pagination ?? null;

      dispatch(getSystemLogsSuccess({ logs, pagination }));
      return fulfillWithValue({ logs, pagination });
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.error?.message ||
        error?.message ||
        'Failed to fetch system logs';

      dispatch(getSystemLogsFailure(errorMessage));
      return rejectWithValue(errorMessage);
    }
  }
);