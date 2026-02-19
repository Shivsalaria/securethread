import axios from 'axios';
import { API_BASE_URL_AUTH } from '@/redux/services/ApiPath';
import { AUTH_API_PATH } from '../../services/AuthApi';
import apiClient from '../../services/apiClient';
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
  private verifyEmailApiUri: string;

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
    this.verifyEmailApiUri = AUTH_API_PATH.AUTH.VERIFY_EMAIL;
  }

  /**
   * Verify email with token (from email link)
   * POST /api/v1/auth/verify-email/:token - Public, no auth required
   */
  public async verifyEmail(token: string) {
    try {
      const response = await axios.post(
        `${API_BASE_URL_AUTH}${this.verifyEmailApiUri}/${token}`,
        {},
        { withCredentials: true }
      );
      return response;
    } catch (error) {
      const err = error as Error;
      throw err;
    }
  }

  /**
   * Login with email and password (+ optional 2FA code)
   * Note: Login doesn't use apiClient as it doesn't require authentication
   * withCredentials: true is needed to receive httpOnly refresh token cookie
   */
  public async login(loginData: LoginPayload) {
    try {
      const response = await axios.post(`${API_BASE_URL_AUTH}${this.loginApiUri}`, loginData, {
        withCredentials: true, // Required to receive httpOnly refresh token cookie
      });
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
      const response = await apiClient.post(this.logoutApiUri, {});
      return response;
    } catch (error) {
      const err = error as Error;
      throw err;
    }
  }

  /**
   * Register new user
   */
  public async register(registerData: RegisterPayload) {
    try {
      // Use apiClient which automatically handles token refresh
      const response = await apiClient.post(this.registerApiUri, registerData);
      return response;
    } catch (error) {
      const err = error as Error;
      throw err;
    }
  }

  /**
   * Request password reset email
   * Note: Doesn't require authentication, so using axios directly
   */
  public async forgotPassword(forgotPasswordData: ForgotPasswordPayload) {
    try {
      const response = await axios.post(
        `${API_BASE_URL_AUTH}${this.forgotPasswordApiUri}`,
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
      const { token, newPassword } = resetPasswordData;
      const response = await axios.post(
        `${API_BASE_URL_AUTH}${this.resetPasswordApiUri}/${token}`,
        { newPassword }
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
      const response = await apiClient.post(this.changePasswordApiUri, changePasswordData);
      return response;
    } catch (error) {
      const err = error as Error;
      throw err;
    }
  }

  /**
   * Health check - hit {baseUrl}/health via axios (no auth needed)
   */
  public async healthCheck(healthUrl: string) {
    try {
      const response = await axios.get(healthUrl, {
        timeout: 5000,
        validateStatus: (status) => status === 200,
      });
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
      const response = await apiClient.get(this.getUserProfileApiUri);
      return response;
    } catch (error) {
      const err = error as Error;
      throw err;
    }
  }

  /**
   * Update user profile
   */
  public async updateUserProfile(updateData: { firstName?: string; lastName?: string; hostEndpoint?: string }) {
    try {
      const response = await apiClient.patch(this.updateUserProfileApiUri, updateData);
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
      const response = await apiClient.post(this.twoFactorSetupApiUri, {});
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
      const response = await apiClient.post(this.twoFactorVerifyApiUri, { totpCode });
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
      const response = await apiClient.post(this.twoFactorDisableApiUri, { code });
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
      const response = await apiClient.post(this.twoFactorRegenerateBackupApiUri, { totpCode });
      return response;
    } catch (error) {
      const err = error as Error;
      throw err;
    }
  }
}

