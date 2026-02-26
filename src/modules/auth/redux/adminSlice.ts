import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { AuthUser } from './types/Auth';
import type {
  AdminState,
  AdminStats,
  AuditLog,
  Pagination,
  Organization,
  License,
  SystemLog,
} from './types/Admin';

const initialState: AdminState = {
  stats: null,
  users: [],
  auditLogs: [],
  auditLogsPagination: null,
  systemLogs: [],
  systemLogsPagination: null,
  organization: null,
  license: null,
  dockerCompose: null,
  loading: false,
  error: null,
};

const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {
    // Stats
    getStatsStart(state) {
      state.loading = true;
      state.error = null;
    },
    getStatsSuccess(state, action: PayloadAction<AdminStats>) {
      state.stats = action.payload;
      state.loading = false;
      state.error = null;
    },
    getStatsFailure(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
    },

    // Users
    getUsersStart(state) {
      state.loading = true;
      state.error = null;
    },
    getUsersSuccess(state, action: PayloadAction<AuthUser[]>) {
      state.users = action.payload;
      state.loading = false;
      state.error = null;
    },
    getUsersFailure(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
    },

    // Update User
    updateUserStart(state) {
      state.loading = true;
      state.error = null;
    },
    updateUserSuccess(state, action: PayloadAction<AuthUser>) {
      const index = state.users.findIndex(u => u.id === action.payload.id);
      if (index !== -1) {
        state.users[index] = action.payload;
      }
      state.loading = false;
      state.error = null;
    },
    updateUserFailure(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
    },

    // Delete User
    deleteUserStart(state) {
      state.loading = true;
      state.error = null;
    },
    deleteUserSuccess(state, action: PayloadAction<string>) {
      state.users = state.users.filter(u => u.id !== action.payload);
      state.loading = false;
      state.error = null;
    },
    deleteUserFailure(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
    },

    // Audit Logs
    getAuditLogsStart(state) {
      state.loading = true;
      state.error = null;
    },
    getAuditLogsSuccess(state, action: PayloadAction<{ logs: AuditLog[]; pagination: Pagination }>) {
      state.auditLogs = action.payload.logs;
      state.auditLogsPagination = action.payload.pagination;
      state.loading = false;
      state.error = null;
    },
    getAuditLogsFailure(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
    },

    // System Logs
    getSystemLogsStart(state) {
      state.loading = true;
      state.error = null;
    },
    getSystemLogsSuccess(
      state,
      action: PayloadAction<{ logs: SystemLog[]; pagination: Pagination | null }>
    ) {
      state.systemLogs = action.payload.logs;
      state.systemLogsPagination = action.payload.pagination ?? null;
      state.loading = false;
      state.error = null;
    },
    getSystemLogsFailure(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
    },

    // Organization
    getOrganizationStart(state) {
      state.loading = true;
      state.error = null;
    },
    getOrganizationSuccess(state, action: PayloadAction<Organization>) {
      state.organization = action.payload;
      state.loading = false;
      state.error = null;
    },
    getOrganizationFailure(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
    },

    // License
    getLicenseStart(state) {
      state.loading = true;
      state.error = null;
    },
    getLicenseSuccess(state, action: PayloadAction<License>) {
      state.license = action.payload;
      state.loading = false;
      state.error = null;
    },
    getLicenseFailure(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
    },


    // Reset state
    resetAdminState(state) {
      state.stats = null;
      state.users = [];
      state.auditLogs = [];
      state.auditLogsPagination = null;
      state.systemLogs = [];
      state.systemLogsPagination = null;
      state.organization = null;
      state.license = null;
      state.dockerCompose = null;
      state.loading = false;
      state.error = null;
    },
  },
});

export const {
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
  getSystemLogsStart,
  getSystemLogsSuccess,
  getSystemLogsFailure,
  getOrganizationStart,
  getOrganizationSuccess,
  getOrganizationFailure,
  getLicenseStart,
  getLicenseSuccess,
  getLicenseFailure,
  resetAdminState,
} = adminSlice.actions;

export default adminSlice.reducer;

