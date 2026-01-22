import axios from 'axios';
import { API_BASE_URL } from '@/redux/services/ApiPath';
import { AUTH_API_PATH } from '../../services/AuthApi';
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
  private getDockerComposeApiUri: string;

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
    this.getDockerComposeApiUri = AUTH_API_PATH.LICENSE.GET_DOCKER_COMPOSE;
  }

  /**
   * Get admin dashboard statistics
   */
  public async getAdminStats() {
    try {
      const token = localStorage.getItem('rtf_token');
      const response = await axios.get(`${API_BASE_URL}${this.getAdminStatsApiUri}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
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
      const token = localStorage.getItem('rtf_token');
      const response = await axios.get(
        `${API_BASE_URL}${this.getAuditLogsApiUri}?page=${page}&limit=${limit}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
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
      const token = localStorage.getItem('rtf_token');
      const response = await axios.get(
        `${API_BASE_URL}${this.getUsersApiUri}?limit=${limit}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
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
      const token = localStorage.getItem('rtf_token');
      const url = this.getUserByIdApiUri.replace('{id}', userId);
      const response = await axios.get(`${API_BASE_URL}${url}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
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
      const token = localStorage.getItem('rtf_token');
      const url = this.updateUserApiUri.replace('{id}', userId);
      const response = await axios.patch(
        `${API_BASE_URL}${url}`,
        updateData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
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
      const token = localStorage.getItem('rtf_token');
      const url = this.deleteUserApiUri.replace('{id}', userId);
      const response = await axios.delete(`${API_BASE_URL}${url}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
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
      const token = localStorage.getItem('rtf_token');
      const response = await axios.get(`${API_BASE_URL}${this.getOrganizationApiUri}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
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
      const token = localStorage.getItem('rtf_token');
      const response = await axios.get(`${API_BASE_URL}${this.getLicenseApiUri}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return response;
    } catch (error) {
      const err = error as Error;
      throw err;
    }
  }

  /**
   * Get Docker Compose configuration
   */
  public async getDockerCompose() {
    try {
      const token = localStorage.getItem('rtf_token');
      const response = await axios.get(`${API_BASE_URL}${this.getDockerComposeApiUri}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return response;
    } catch (error) {
      const err = error as Error;
      throw err;
    }
  }
}

