import { AuthUser } from './Auth';

// Admin Stats
export interface AdminStats {
  totalUsers: number;
  activeUsers: number;
  totalLicenses: number;
  activeLicenses: number;
  twoFactorStats?: {
    enabled: number;
    disabled: number;
  };
}

// Audit Log
export interface AuditLog {
  id: string;
  action: string;
  userId?: string;
  success: boolean;
  ipAddress?: string;
  createdAt: string;
  metadata?: Record<string, any>;
}

// Pagination
export interface Pagination {
  page: number;
  limit: number;
  totalPages: number;
  totalItems: number;
}

// Audit Logs Response
export interface AuditLogsResponse {
  logs: AuditLog[];
  pagination: Pagination;
}

// Organization
export interface Organization {
  id: string;
  name: string;
  contactEmail: string;
  address?: string;
  createdAt?: string;
  updatedAt?: string;
}

// License
export interface License {
  id: string;
  licenseKey: string;
  organizationId: string;
  isActive: boolean;
  maxSeats: number;
  currentSeats?: number;
  usedSeats?: number;
  validUntil: string;
  features?: Record<string, any>;
  createdAt?: string;
  updatedAt?: string;
}

// User list response
export interface UsersListResponse {
  users: AuthUser[];
  pagination: Pagination;
}

// Admin state
export interface AdminState {
  stats: AdminStats | null;
  users: AuthUser[];
  auditLogs: AuditLog[];
  auditLogsPagination: Pagination | null;
  organization: Organization | null;
  license: License | null;
  dockerCompose: string | null;
  loading: boolean;
  error: string | null;
}

// Update user payload
export interface UpdateUserPayload {
  firstName?: string;
  lastName?: string;
  role?: string;
}

