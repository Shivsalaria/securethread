import { createAsyncThunk } from '@reduxjs/toolkit';
import AuthAction from '../actions/Auth';
import { toast } from '@/components/ui/use-toast';
import { setApiBaseUrl } from '@/redux/services/ApiPath';
import {
  LoginPayload,
  RegisterPayload,
  ChangePasswordPayload,
  ForgotPasswordPayload,
  ResetPasswordPayload,
  UpdateProfilePayload,
} from '../types/Auth';
import {
  loginStart,
  loginSuccess,
  loginFailure,
  logoutStart,
  logoutSuccess,
  logoutFailure,
  getUserProfileStart,
  getUserProfileSuccess,
  getUserProfileFailure,
  updateUserProfileStart,
  updateUserProfileSuccess,
  updateUserProfileFailure,
} from '../authSlice';

// Create instance of AuthAction
const authAction = new AuthAction();


export const healthCheck = createAsyncThunk(
  'auth/healthCheck',
  async (healthUrl: string, { rejectWithValue, fulfillWithValue }) => {
    try {
      const response = await authAction.healthCheck(healthUrl);
      if (response.status === 200) {
        return fulfillWithValue(response);
      }
      throw new Error('Health check failed');
    } catch (error: any) {
      const errorMessage = 'Cannot reach server. Check URL and ensure server is running';
      toast({
        variant: 'destructive',
        title: 'Health Check Failed',
        description: errorMessage,
        duration: Infinity,
      });
      return rejectWithValue(errorMessage);
    }
  }
);

export const loginUser = createAsyncThunk(
  'auth/login',
  async (loginData: LoginPayload, { rejectWithValue, fulfillWithValue, dispatch }) => {
    try {
      dispatch(loginStart());

      const response = await authAction.login(loginData);
      const { accessToken, user, refreshToken } = response.data?.data ?? {};

      if (!accessToken || !user) {
        throw new Error('Invalid response from server');
      }

      // Store in localStorage
      localStorage.setItem('rtf_token', accessToken);
      localStorage.setItem('rtf_user', JSON.stringify(user));

      // Update API base URL from user data (no localStorage needed)
      setApiBaseUrl(user.hostEndpoint);

      // Store refresh token if provided in response (if not in httpOnly cookie)
      if (refreshToken) {
        localStorage.setItem('rtf_refresh_token', refreshToken);
      }

      // Dispatch success action
      dispatch(loginSuccess({ user, token: accessToken }));
  

      // Fetch user profile after successful login
      dispatch(fetchUserProfile());


      toast({
        title: 'Success',
        description: `Welcome back, ${user.firstName}!`,
      });

      return fulfillWithValue({ user, token: accessToken });
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.error?.message ||
        error?.message ||
        'Failed to login. Please check your credentials.';

      // Check if error is related to 2FA requirement (but not invalid 2FA code)
      const is2FARequired =
        (errorMessage.toLowerCase().includes('2fa') ||
          errorMessage.toLowerCase().includes('two-factor') ||
          errorMessage.toLowerCase().includes('totp')) &&
        !errorMessage.toLowerCase().includes('invalid') &&
        !errorMessage.toLowerCase().includes('incorrect') &&
        !errorMessage.toLowerCase().includes('wrong');

      // Check if it's an invalid 2FA code error
      const isInvalid2FA =
        errorMessage.toLowerCase().includes('invalid') &&
        (errorMessage.toLowerCase().includes('2fa') ||
          errorMessage.toLowerCase().includes('totp') ||
          errorMessage.toLowerCase().includes('code'));

      dispatch(loginFailure(errorMessage));

      // Show error toast for actual errors (invalid credentials, invalid 2FA code)
      // Don't show toast only when 2FA is simply required as next step
      if (!is2FARequired || isInvalid2FA) {
        toast({
          variant: 'destructive',
          title: isInvalid2FA ? 'Invalid 2FA Code' : 'Login Failed',
          description: isInvalid2FA
            ? 'The verification code you entered is incorrect. Please try again.'
            : errorMessage,
        });
      }

      return rejectWithValue({ message: errorMessage, requires2FA: is2FARequired });
    }
  }
);

export const logoutUser = createAsyncThunk(
  'auth/logout',
  async (_, { rejectWithValue, fulfillWithValue, dispatch }) => {
    try {
      dispatch(logoutStart());

      // Call logout API - must return 2xx (200/204 OK) before clearing session
      const response = await authAction.logout();
      if (!response || response.status < 200 || response.status >= 300) {
        throw new Error('Logout failed. Server did not respond with success.');
      }

      // Clear localStorage only after API returns 200
      localStorage.clear();

      // Dispatch success action
      dispatch(logoutSuccess());

      toast({
        title: 'Logged Out',
        description: 'You have been successfully logged out.',
      });

      return fulfillWithValue(null);
    } catch (error: any) {
      const errorMessage = error?.message || 'Failed to logout';
      dispatch(logoutFailure(errorMessage));

      // Still clear local storage even on error
      localStorage.removeItem('rtf_token');
      localStorage.removeItem('rtf_user');

      return rejectWithValue(errorMessage);
    }
  }
);

export const fetchUserProfile = createAsyncThunk(
  'auth/getUserProfile',
  async (_, { rejectWithValue, fulfillWithValue, dispatch }) => {
    try {
      dispatch(getUserProfileStart());

      const response = await authAction.getUserProfile();
      const user = response.data?.data;

      if (!user) {
        throw new Error('Failed to fetch user profile');
      }

      // Update localStorage
      localStorage.setItem('rtf_user', JSON.stringify(user));

      // Update API base URL from user data (no localStorage needed)
      setApiBaseUrl(user.hostEndpoint);

      dispatch(getUserProfileSuccess(user));

      // Run health check after successful profile fetch (200)
      if (user?.hostEndpoint) {
        const healthUrl = user.hostEndpoint.trim().replace(/\/+$/, '') + '/health';
        dispatch(healthCheck(healthUrl));
      }

      return fulfillWithValue(user);
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.error?.message ||
        error?.message ||
        'Failed to fetch user profile';

      dispatch(getUserProfileFailure(errorMessage));

      return rejectWithValue(errorMessage);
    }
  }
);

export const updateUserProfile = createAsyncThunk(
  'auth/updateUserProfile',
  async (updateData: UpdateProfilePayload, { rejectWithValue, fulfillWithValue, dispatch }) => {
    try {
      dispatch(updateUserProfileStart());

      const response = await authAction.updateUserProfile(updateData);
      const user = response.data?.data;

      if (!user) {
        throw new Error('Failed to update user profile');
      }

      // Update localStorage
      localStorage.setItem('rtf_user', JSON.stringify(user));

      // Update API base URL from user data (no localStorage needed)
      setApiBaseUrl(user.hostEndpoint);

      dispatch(updateUserProfileSuccess(user));
      dispatch(fetchUserProfile())

      toast({
        title: 'Success',
        description: 'Profile updated successfully',
      });

      return fulfillWithValue(user);
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.error?.message ||
        error?.message ||
        'Failed to update profile';

      dispatch(updateUserProfileFailure(errorMessage));

      toast({
        variant: 'destructive',
        title: 'Update Failed',
        description: errorMessage,
      });

      return rejectWithValue(errorMessage);
    }
  }
);

export const registerUser = createAsyncThunk(
  'auth/register',
  async (registerData: RegisterPayload, { rejectWithValue, fulfillWithValue }) => {
    try {
      // apiClient automatically handles token refresh
      const response = await authAction.register(registerData);
      const data = response.data?.data;

      toast({
        title: 'Success',
        description: response.data?.message || 'User registered successfully',
      });

      return fulfillWithValue(data);
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.error?.message ||
        error?.message ||
        'Failed to register user';

      toast({
        variant: 'destructive',
        title: 'Registration Failed',
        description: errorMessage,
      });

      return rejectWithValue(errorMessage);
    }
  }
);

export const changePassword = createAsyncThunk(
  'auth/changePassword',
  async (changePasswordData: ChangePasswordPayload, { rejectWithValue, fulfillWithValue }) => {
    try {
      const response = await authAction.changePassword(changePasswordData);

      toast({
        title: 'Success',
        description: 'Password changed successfully',
      });

      return fulfillWithValue(response.data);
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.error?.message ||
        error?.message ||
        'Failed to change password';

      toast({
        variant: 'destructive',
        title: 'Change Password Failed',
        description: errorMessage,
      });

      return rejectWithValue(errorMessage);
    }
  }
);


export const forgotPassword = createAsyncThunk(
  'auth/forgotPassword',
  async (forgotPasswordData: ForgotPasswordPayload, { rejectWithValue, fulfillWithValue }) => {
    try {
      const response = await authAction.forgotPassword(forgotPasswordData);

      toast({
        title: 'Success',
        description: 'Password reset email sent. Please check your inbox.',
      });

      return fulfillWithValue(response.data);
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.error?.message ||
        error?.message ||
        'Failed to send password reset email';

      toast({
        variant: 'destructive',
        title: 'Request Failed',
        description: errorMessage,
      });

      return rejectWithValue(errorMessage);
    }
  }
);


export const resetPassword = createAsyncThunk(
  'auth/resetPassword',
  async (resetPasswordData: ResetPasswordPayload, { rejectWithValue, fulfillWithValue }) => {
    try {
      const response = await authAction.resetPassword(resetPasswordData);

      toast({
        title: 'Success',
        description: 'Password reset successfully. You can now login with your new password.',
      });

      return fulfillWithValue(response.data);
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.error?.message ||
        error?.message ||
        'Failed to reset password';

      toast({
        variant: 'destructive',
        title: 'Reset Failed',
        description: errorMessage,
      });

      return rejectWithValue(errorMessage);
    }
  }
);

export const verifyEmail = createAsyncThunk(
  'auth/verifyEmail',
  async (token: string, { rejectWithValue, fulfillWithValue }) => {
    try {
      const response = await authAction.verifyEmail(token);
      const data = response.data;

      if (data?.success) {
        toast({
          title: 'Email verified',
          description: data?.message ?? 'Email verified successfully. You can now sign in.',
        });
        return fulfillWithValue(data);
      }

      throw new Error(data?.message ?? 'Verification failed');
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.error?.message ||
        error?.response?.data?.message ||
        error?.message ||
        'Failed to verify email';

      toast({
        variant: 'destructive',
        title: 'Verification Failed',
        description: errorMessage,
      });

      return rejectWithValue(errorMessage);
    }
  }
);

// ============== 2FA ASYNC THUNKS ==============

export const setup2FA = createAsyncThunk(
  'auth/setup2FA',
  async (_, { rejectWithValue, fulfillWithValue }) => {
    try {
      const response = await authAction.setup2FA();
      const data = response.data?.data;

      if (!data) {
        throw new Error('Failed to setup 2FA');
      }

      return fulfillWithValue(data);
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.error?.message ||
        error?.message ||
        'Failed to setup 2FA';

      toast({
        variant: 'destructive',
        title: '2FA Setup Failed',
        description: errorMessage,
      });

      return rejectWithValue(errorMessage);
    }
  }
);

export const verify2FA = createAsyncThunk(
  'auth/verify2FA',
  async (totpCode: string, { rejectWithValue, fulfillWithValue, dispatch }) => {
    try {
      const response = await authAction.verify2FA(totpCode);

      // Update user's twoFactorEnabled status
      dispatch(fetchUserProfile());

      toast({
        title: 'Success',
        description: '2FA enabled successfully!',
      });

      return fulfillWithValue(response.data);
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.error?.message ||
        error?.message ||
        'Invalid verification code';

      toast({
        variant: 'destructive',
        title: 'Verification Failed',
        description: errorMessage,
      });

      return rejectWithValue(errorMessage);
    }
  }
);

export const disable2FA = createAsyncThunk(
  'auth/disable2FA',
  async (code: string, { rejectWithValue, fulfillWithValue, dispatch }) => {
    try {
      const response = await authAction.disable2FA(code);

      // Update user's twoFactorEnabled status
      dispatch(fetchUserProfile());

      toast({
        title: 'Success',
        description: '2FA disabled successfully',
      });

      return fulfillWithValue(response.data);
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.error?.message ||
        error?.message ||
        'Failed to disable 2FA';

      toast({
        variant: 'destructive',
        title: 'Disable 2FA Failed',
        description: errorMessage,
      });

      return rejectWithValue(errorMessage);
    }
  }
);

export const regenerateBackupCodes = createAsyncThunk(
  'auth/regenerateBackupCodes',
  async (totpCode: string, { rejectWithValue, fulfillWithValue }) => {
    try {
      const response = await authAction.regenerateBackupCodes(totpCode);
      const data = response.data?.data;

      if (!data) {
        throw new Error('Failed to regenerate backup codes');
      }

      toast({
        title: 'Success',
        description: 'Backup codes regenerated successfully',
      });

      return fulfillWithValue(data);
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.error?.message ||
        error?.message ||
        'Failed to regenerate backup codes';

      toast({
        variant: 'destructive',
        title: 'Regeneration Failed',
        description: errorMessage,
      });

      return rejectWithValue(errorMessage);
    }
  }
);

