import axios from 'axios';
import { API_BASE_URL } from '@/redux/services/ApiPath';
import { AUTH_API_PATH } from '../../services/AuthApi';
import {
  LoginPayload,
  RegisterPayload,
  ChangePasswordPayload,
  ForgotPasswordPayload,
  ResetPasswordPayload,
} from '../types/Auth';

/**
 * Auth Action Class
 * Handles all authentication-related API calls
 */
export default class AuthAction {
  // API URIs
  private loginApiUri: string;
  private logoutApiUri: string;
  private registerApiUri: string;
  private forgotPasswordApiUri: string;
  private resetPasswordApiUri: string;
  private changePasswordApiUri: string;
  private getUserProfileApiUri: string;
  private updateUserProfileApiUri: string;
  private twoFactorSetupApiUri: string;
  private twoFactorVerifyApiUri: string;
  private twoFactorDisableApiUri: string;
  private twoFactorRegenerateBackupApiUri: string;

  constructor() {
    // Initialize API URIs from constants
    this.loginApiUri = AUTH_API_PATH.AUTH.LOGIN;
    this.logoutApiUri = AUTH_API_PATH.AUTH.LOGOUT;
    this.registerApiUri = AUTH_API_PATH.AUTH.REGISTER;
    this.forgotPasswordApiUri = AUTH_API_PATH.AUTH.FORGOT_PASSWORD;
    this.resetPasswordApiUri = AUTH_API_PATH.AUTH.RESET_PASSWORD;
    this.changePasswordApiUri = AUTH_API_PATH.AUTH.CHANGE_PASSWORD;
    this.getUserProfileApiUri = AUTH_API_PATH.USER.GET_PROFILE;
    this.updateUserProfileApiUri = AUTH_API_PATH.USER.UPDATE_PROFILE;
    this.twoFactorSetupApiUri = AUTH_API_PATH.TWO_FACTOR.SETUP;
    this.twoFactorVerifyApiUri = AUTH_API_PATH.TWO_FACTOR.VERIFY;
    this.twoFactorDisableApiUri = AUTH_API_PATH.TWO_FACTOR.DISABLE;
    this.twoFactorRegenerateBackupApiUri = AUTH_API_PATH.TWO_FACTOR.REGENERATE_BACKUP;
  }

  /**
   * Login with email and password (+ optional 2FA code)
   */
  public async login(loginData: LoginPayload) {
    try {
      const response = await axios.post(`${API_BASE_URL}${this.loginApiUri}`, loginData);
      return response;
    } catch (error) {
      const err = error as Error;
      throw err;
    }
  }

  /**
   * Logout (invalidate token on server)
   */
  public async logout() {
    try {
      const token = localStorage.getItem('rtf_token');
      const response = await axios.post(
        `${API_BASE_URL}${this.logoutApiUri}`,
        {},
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
   * Register new user
   */
  public async register(registerData: RegisterPayload, accessToken?: string) {
    try {
      const token = accessToken || localStorage.getItem('rtf_token');
      const headers: Record<string, string> = {};
      
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }
      
      const response = await axios.post(`${API_BASE_URL}${this.registerApiUri}`, registerData, {
        headers,
      });
      return response;
    } catch (error) {
      const err = error as Error;
      throw err;
    }
  }

  /**
   * Request password reset email
   */
  public async forgotPassword(forgotPasswordData: ForgotPasswordPayload) {
    try {
      const response = await axios.post(
        `${API_BASE_URL}${this.forgotPasswordApiUri}`,
        forgotPasswordData
      );
      return response;
    } catch (error) {
      const err = error as Error;
      throw err;
    }
  }

  /**
   * Reset password with token
   */
  public async resetPassword(resetPasswordData: ResetPasswordPayload) {
    try {
      const response = await axios.post(
        `${API_BASE_URL}${this.resetPasswordApiUri}`,
        resetPasswordData
      );
      return response;
    } catch (error) {
      const err = error as Error;
      throw err;
    }
  }

  /**
   * Change password (authenticated user)
   */
  public async changePassword(changePasswordData: ChangePasswordPayload) {
    try {
      const token = localStorage.getItem('rtf_token');
      const response = await axios.post(
        `${API_BASE_URL}${this.changePasswordApiUri}`,
        changePasswordData,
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
   * Get current user profile
   */
  public async getUserProfile() {
    try {
      const token = localStorage.getItem('rtf_token');
      const response = await axios.get(`${API_BASE_URL}${this.getUserProfileApiUri}`, {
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
   * Update user profile
   */
  public async updateUserProfile(updateData: { firstName?: string; lastName?: string }) {
    try {
      const token = localStorage.getItem('rtf_token');
      const response = await axios.patch(
        `${API_BASE_URL}${this.updateUserProfileApiUri}`,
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
   * Setup 2FA (get QR code and backup codes)
   */
  public async setup2FA() {
    try {
      const token = localStorage.getItem('rtf_token');
      const response = await axios.post(
        `${API_BASE_URL}${this.twoFactorSetupApiUri}`,
        {},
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
   * Verify 2FA code (complete setup)
   */
  public async verify2FA(totpCode: string) {
    try {
      const token = localStorage.getItem('rtf_token');
      const response = await axios.post(
        `${API_BASE_URL}${this.twoFactorVerifyApiUri}`,
        { totpCode },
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
   * Disable 2FA
   */
  public async disable2FA(code: string) {
    try {
      const token = localStorage.getItem('rtf_token');
      const response = await axios.post(
        `${API_BASE_URL}${this.twoFactorDisableApiUri}`,
        { code },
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
   * Regenerate backup codes
   */
  public async regenerateBackupCodes(totpCode: string) {
    try {
      const token = localStorage.getItem('rtf_token');
      const response = await axios.post(
        `${API_BASE_URL}${this.twoFactorRegenerateBackupApiUri}`,
        { totpCode },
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
}

