import { createAsyncThunk } from '@reduxjs/toolkit';
import AdminAction from '../actions/Admin';
import { toast } from '@/components/ui/use-toast';
import type { UpdateUserPayload } from '../types/Admin';
import {
  getStatsStart,
  getStatsSuccess,
  getStatsFailure,
  getUsersStart,
  getUsersSuccess,
  getUsersFailure,
  updateUserStart,
  updateUserSuccess,
  updateUserFailure,
  deleteUserStart,
  deleteUserSuccess,
  deleteUserFailure,
  getAuditLogsStart,
  getAuditLogsSuccess,
  getAuditLogsFailure,
  getOrganizationStart,
  getOrganizationSuccess,
  getOrganizationFailure,
  getLicenseStart,
  getLicenseSuccess,
  getLicenseFailure,
  getSystemLogsStart,
  getSystemLogsSuccess,
  getSystemLogsFailure
} from '../adminSlice';

const adminAction = new AdminAction();

// Fetch admin stats
export const fetchAdminStats = createAsyncThunk(
  'admin/getStats',
  async (_, { rejectWithValue, fulfillWithValue, dispatch }) => {
    try {
      dispatch(getStatsStart());
      const response = await adminAction.getAdminStats();
      const stats = response.data?.data;

      if (!stats) {
        throw new Error('Failed to fetch admin stats');
      }

      dispatch(getStatsSuccess(stats));
      return fulfillWithValue(stats);
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.error?.message ||
        error?.message ||
        'Failed to fetch admin stats';

      dispatch(getStatsFailure(errorMessage));
      return rejectWithValue(errorMessage);
    }
  }
);

// Fetch all users
export const fetchUsers = createAsyncThunk(
  'admin/getUsers',
  async (limit: number = 100, { rejectWithValue, fulfillWithValue, dispatch }) => {
    try {
      dispatch(getUsersStart());
      const response = await adminAction.getUsers(limit);
      const users = response.data?.data?.users || [];

      dispatch(getUsersSuccess(users));
      return fulfillWithValue(users);
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.error?.message ||
        error?.message ||
        'Failed to fetch users';

      dispatch(getUsersFailure(errorMessage));
      
      toast({
        variant: 'destructive',
        title: 'Failed to Load Users',
        description: errorMessage,
      });

      return rejectWithValue(errorMessage);
    }
  }
);

// Update user
export const updateUser = createAsyncThunk(
  'admin/updateUser',
  async (
    { userId, updateData }: { userId: string; updateData: UpdateUserPayload },
    { rejectWithValue, fulfillWithValue, dispatch }
  ) => {
    try {
      dispatch(updateUserStart());
      const response = await adminAction.updateUser(userId, updateData);
      const user = response.data?.data;

      if (!user) {
        throw new Error('Failed to update user');
      }

      dispatch(updateUserSuccess(user));

      toast({
        title: 'Success',
        description: 'User updated successfully',
      });

      return fulfillWithValue(user);
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.error?.message ||
        error?.message ||
        'Failed to update user';

      dispatch(updateUserFailure(errorMessage));

      toast({
        variant: 'destructive',
        title: 'Update Failed',
        description: errorMessage,
      });

      return rejectWithValue(errorMessage);
    }
  }
);

// Delete user
export const deleteUser = createAsyncThunk(
  'admin/deleteUser',
  async (userId: string, { rejectWithValue, fulfillWithValue, dispatch }) => {
    try {
      dispatch(deleteUserStart());
      await adminAction.deleteUser(userId);

      dispatch(deleteUserSuccess(userId));

      toast({
        title: 'Success',
        description: 'User deleted successfully',
      });

      return fulfillWithValue(userId);
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.error?.message ||
        error?.message ||
        'Failed to delete user';

      dispatch(deleteUserFailure(errorMessage));

      toast({
        variant: 'destructive',
        title: 'Delete Failed',
        description: errorMessage,
      });

      return rejectWithValue(errorMessage);
    }
  }
);

// Fetch audit logs
export const fetchAuditLogs = createAsyncThunk(
  'admin/getAuditLogs',
  async ({ page = 1, limit = 10 }: { page?: number; limit?: number }, { rejectWithValue, fulfillWithValue, dispatch }) => {
    try {
      dispatch(getAuditLogsStart());
      const response = await adminAction.getAuditLogs(page, limit);
      const logs = response.data?.data?.logs || [];
      const pagination = response.data?.data?.pagination;

      dispatch(getAuditLogsSuccess({ logs, pagination }));
      return fulfillWithValue({ logs, pagination });
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.error?.message ||
        error?.message ||
        'Failed to fetch audit logs';

      dispatch(getAuditLogsFailure(errorMessage));

      toast({
        variant: 'destructive',
        title: 'Failed to Load Audit Logs',
        description: errorMessage,
      });

      return rejectWithValue(errorMessage);
    }
  }
);

// Fetch organization
export const fetchOrganization = createAsyncThunk(
  'admin/getOrganization',
  async (_, { rejectWithValue, fulfillWithValue, dispatch }) => {
    try {
      dispatch(getOrganizationStart());
      const response = await adminAction.getOrganization();
      const org = response.data?.data;

      if (!org) {
        throw new Error('Failed to fetch organization');
      }

      dispatch(getOrganizationSuccess(org));
      return fulfillWithValue(org);
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.error?.message ||
        error?.message ||
        'Failed to fetch organization';

      dispatch(getOrganizationFailure(errorMessage));
      return rejectWithValue(errorMessage);
    }
  }
);

// Fetch license
export const fetchLicense = createAsyncThunk(
  'admin/getLicense',
  async (_, { rejectWithValue, fulfillWithValue, dispatch }) => {
    try {
      dispatch(getLicenseStart());
      const response = await adminAction.getLicense();
      const license = response.data?.data;

      if (!license) {
        throw new Error('Failed to fetch license');
      }

      dispatch(getLicenseSuccess(license));
      return fulfillWithValue(license);
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.error?.message ||
        error?.message ||
        'Failed to fetch license';

      dispatch(getLicenseFailure(errorMessage));
      return rejectWithValue(errorMessage);
    }
  }
);

// Fetch system logs
export const fetchSystemLogs = createAsyncThunk(
  'admin/getSystemLogs',
  async (_, { rejectWithValue, fulfillWithValue, dispatch }) => {
    try {
      dispatch(getSystemLogsStart());
      const response = await adminAction.getSystemLogs();
      const logs = response.data?.data?.logs || [];
      const pagination = response.data?.data?.pagination;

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