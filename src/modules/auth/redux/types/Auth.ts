
// Login payload
export interface LoginPayload {
  email: string;
  password: string;
  totpCode?: string; // Optional 2FA code
}

// Register payload
export interface RegisterPayload {
  email: string;
  firstName: string;
  lastName: string;
  password: string;
  role?: 'MEMBER' | 'ADMIN';
  organizationId: string;
  licenseId: string;
}

// Change password payload
export interface ChangePasswordPayload {
  oldPassword: string;
  newPassword: string;
}

// Forgot password payload
export interface ForgotPasswordPayload {
  email: string;
}

// Reset password payload
export interface ResetPasswordPayload {
  token: string;
  newPassword: string;
}

// User object from backend
export interface AuthUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'MEMBER' | 'ADMIN' | 'SUPER_ADMIN';
  organizationId: string;
  licenseId: string;
  isActive: boolean;
  twoFactorEnabled: boolean;
  hostEndpoint?: string;
  createdAt?: string;
  updatedAt?: string;
  // Allow additional properties
  [key: string]: any;
}

// Auth state interface
export interface AuthState {
  isAuthenticated: boolean;
  token: string | null;
  user: AuthUser | null;
  userEmail: string | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

// Login response from API
export interface LoginResponse {
  success: boolean;
  data: {
    accessToken: string;
    user: AuthUser;
  };
  error?: {
    code: string;
    message: string;
  };
}

// User profile update payload
export interface UpdateProfilePayload {
  firstName?: string;
  lastName?: string;
  hostEndpoint?: string;
}

// 2FA Setup Response
export interface TwoFactorSetupResponse {
  qrCodeUrl: string;
  secret: string;
  backupCodes: string[];
}

// 2FA Verify Payload
export interface TwoFactorVerifyPayload {
  totpCode: string;
}

// 2FA Disable Payload
export interface TwoFactorDisablePayload {
  code: string;
}

// 2FA Regenerate Backup Codes Response
export interface TwoFactorRegenerateResponse {
  backupCodes: string[];
}

