import { AUTH_API_PATH } from '../../services/AuthApi';
import apiClient from '../../services/apiClient';
import type { UpdateUserPayload } from '../types/Admin';

/**
 * Admin Action Class
 * Handles all admin-related API calls
 */
export default class AdminAction {
  // API URIs
  private getAdminStatsApiUri: string;
  private getAuditLogsApiUri: string;
  private getUsersApiUri: string;
  private getUserByIdApiUri: string;
  private updateUserApiUri: string;
  private deleteUserApiUri: string;
  private getOrganizationApiUri: string;
  private getLicenseApiUri: string;
  private getSystemLogsApiUri: string;
  constructor() {
    // Initialize API URIs from constants
    this.getAdminStatsApiUri = AUTH_API_PATH.ADMIN.STATS;
    this.getAuditLogsApiUri = AUTH_API_PATH.ADMIN.AUDIT_LOGS;
    this.getUsersApiUri = AUTH_API_PATH.USER.GET_USERS;
    this.getUserByIdApiUri = AUTH_API_PATH.USER.GET_USER_BY_ID;
    this.updateUserApiUri = AUTH_API_PATH.USER.UPDATE_USER;
    this.deleteUserApiUri = AUTH_API_PATH.USER.DELETE_USER;
    this.getOrganizationApiUri = AUTH_API_PATH.ORGANIZATION.GET_MY_ORG;
    this.getLicenseApiUri = AUTH_API_PATH.LICENSE.GET_MY_LICENSE;
    this.getSystemLogsApiUri = AUTH_API_PATH.SYSTEM.GET_SYSTEM_LOGS;
  }

  /**
   * Get admin dashboard statistics
   */
  public async getAdminStats() {
    try {
      const response = await apiClient.get(this.getAdminStatsApiUri);
      return response;
    } catch (error) {
      const err = error as Error;
      throw err;
    }
  }

  /**
   * Get audit logs with pagination
   */
  public async getAuditLogs(page: number = 1, limit: number = 10) {
    try {
      const response = await apiClient.get(
        `${this.getAuditLogsApiUri}?page=${page}&limit=${limit}`
      );
      return response;
    } catch (error) {
      const err = error as Error;
      throw err;
    }
  }

  /**
   * Get all users with optional limit
   */
  public async getUsers(limit: number = 100) {
    try {
      const response = await apiClient.get(`${this.getUsersApiUri}?limit=${limit}`);
      return response;
    } catch (error) {
      const err = error as Error;
      throw err;
    }
  }

  /**
   * Get user by ID
   */
  public async getUserById(userId: string) {
    try {
      const url = this.getUserByIdApiUri.replace('{id}', userId);
      const response = await apiClient.get(url);
      return response;
    } catch (error) {
      const err = error as Error;
      throw err;
    }
  }

  /**
   * Update user by ID
   */
  public async updateUser(userId: string, updateData: UpdateUserPayload) {
    try {
      const url = this.updateUserApiUri.replace('{id}', userId);
      const response = await apiClient.patch(url, updateData);
      return response;
    } catch (error) {
      const err = error as Error;
      throw err;
    }
  }

  /**
   * Delete user by ID
   */
  public async deleteUser(userId: string) {
    try {
      const url = this.deleteUserApiUri
        .replace('{id}', userId)
        .replace(':id', userId);
      const response = await apiClient.delete(url);
      return response;
    } catch (error) {
      const err = error as Error;
      throw err;
    }
  }

  /**
   * Get current user's organization information
   */
  public async getOrganization() {
    try {
      const response = await apiClient.get(this.getOrganizationApiUri);
      return response;
    } catch (error) {
      const err = error as Error;
      throw err;
    }
  }

  /**
   * Get license information
   */
  public async getLicense() {
    try {
      const response = await apiClient.get(this.getLicenseApiUri);
      return response;
    } catch (error) {
      const err = error as Error;
      throw err;
    }
  }

  /**
   * Get system logs
   */
  public async getSystemLogs() {
    try {
      const response = await apiClient.get(this.getSystemLogsApiUri);
      return response;
    } catch (error) {
      const err = error as Error;
      throw err;
    }
  }
}

