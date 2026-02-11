import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/redux/store/hooks';
import { loginUser } from '@/modules/auth/redux/asyncthunk/auth';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface AuthSignInProps {
  onSuccess?: () => void;
}

const AuthSignIn: React.FC<AuthSignInProps> = ({ onSuccess }) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const auth = useAppSelector((state) => state.auth);

  const [email, setEmail] = useState('admin@acme.com');
  const [password, setPassword] = useState('Admin@123');
  const [totpCode, setTotpCode] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [bootSequence, setBootSequence] = useState(false);
  const [awaitingTotpCode, setAwaitingTotpCode] = useState(false);
  const [show2FAMessage, setShow2FAMessage] = useState(false);

  useEffect(() => {
    setBootSequence(true);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      return;
    }

    // If we're awaiting TOTP code and it's not provided yet, don't submit
    if (awaitingTotpCode && !totpCode.trim()) {
      return;
    }

    try {
      const payload: { email: string; password: string; totpCode?: string } = {
        email,
        password,
      };
      
      if (totpCode.trim()) {
        payload.totpCode = totpCode;
      }

      // Dispatch async thunk (handles everything: API call, localStorage, Redux state)
      const result = await dispatch(loginUser(payload)).unwrap();

      // Check if 2FA is enabled and we haven't provided TOTP code yet
      if (result.user?.twoFactorEnabled && !totpCode.trim()) {
        setAwaitingTotpCode(true);
        setShow2FAMessage(true);
        return;
      }

      // Success - navigate to dashboard
      if (onSuccess) onSuccess();
      navigate('/dashboard/dashboard', { replace: true });
    } catch (error: any) {
      // Check if error indicates 2FA is required
      const errorObj = error?.message ? error : { message: error, requires2FA: false };
      const errorMessage = typeof error === 'string' ? error : errorObj.message;
      
      // Check if it's an invalid 2FA code error
      const isInvalid2FA = errorMessage && 
        errorMessage.toLowerCase().includes('invalid') &&
        (errorMessage.toLowerCase().includes('2fa') || 
         errorMessage.toLowerCase().includes('totp') ||
         errorMessage.toLowerCase().includes('code'));
      
      // If invalid 2FA code, clear the input and stay on 2FA screen
      if (isInvalid2FA) {
        setTotpCode('');
        return;
      }
      
      // If 2FA is required as next step, show 2FA input
      if (errorObj.requires2FA || (errorMessage && errorMessage.toLowerCase().includes('2fa'))) {
        setAwaitingTotpCode(true);
        setShow2FAMessage(true);
        return;
      }
      
      // Other errors are already handled by async thunk (shows toast)
      // console.error('Login failed:', error);
    }
  };

  const busy = auth.status === 'loading';
  
  // Don't show error status if we're in 2FA mode
  const status = awaitingTotpCode
    ? ''
    : auth.error
    ? auth.error
    : auth.status === 'succeeded'
    ? `✅ ACCESS GRANTED — Welcome, ${auth.user?.firstName || auth.userEmail?.split('@')[0]}`
    : '';
  
  const statusType: 'ok' | 'fail' | 'info' | '' = awaitingTotpCode
    ? ''
    : auth.error
    ? 'fail'
    : auth.status === 'succeeded'
    ? 'ok'
    : '';

  return (
    <div className="min-h-screen flex bg-[#2c2b37] font-sans">
      {/* Left Side - Illustration */}
      <div className="hidden lg:flex lg:w-[60%] relative overflow-hidden">
        <div className="flex items-center justify-center h-full w-full p-8">
          <img
            src="/signin.svg"
            alt="Sign In Illustration"
            className="w-full h-full object-contain max-w-xl"
          />
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <div
          className={`w-full max-w-[26rem] transition-all duration-1000 ${
            bootSequence ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <Card className="w-full p-8 md:p-10 bg-[#1e1e1e]/95 backdrop-blur-xl border border-gray-800/50 rounded-xl shadow-2xl">
            {/* Logo and Header */}
            <div className="mb-8 text-center">
              <div className="flex justify-center mb-6" />
              <h1 className="text-xl font-bold text-white mb-2">
                Welcome to Red Team Frameworkx
              </h1>
              <p className="text-gray-400 text-sm">
                Sign in to access your secure dashboard.
              </p>
            </div>

            <form autoComplete="off" noValidate onSubmit={handleSubmit} className="space-y-6">
              {/* Email Input */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium text-gray-300">
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="info@example.com"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={awaitingTotpCode}
                  className="h-10 bg-[#0F0F23]/50 border-gray-700 focus:border-blue-500 focus:ring-blue-500/20 text-white placeholder:text-gray-500 rounded-sm transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>

              {/* Password Input */}
              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium text-gray-300">
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••••••"
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={awaitingTotpCode}
                    className="h-10 pr-12 bg-[#0F0F23]/50 border-gray-700 focus:border-blue-500 focus:ring-blue-500/20 text-white placeholder:text-gray-500 rounded-sm transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                    onKeyDown={(e) =>
                      e.key === 'Enter' &&
                      (e.currentTarget.form as HTMLFormElement)?.requestSubmit()
                    }
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-gray-300 transition-colors focus:outline-none"
                    onClick={() => setShowPassword((v) => !v)}
                  >
                    {showPassword ? (
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                        />
                      </svg>
                    ) : (
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {/* 2FA Information Message */}
              {awaitingTotpCode && show2FAMessage && (
                <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 animate-in fade-in slide-in-from-top-2 duration-300">
                  <div className="flex items-start gap-3">
                    <svg
                      className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                      />
                    </svg>
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-blue-300 mb-1">
                        Two-Factor Authentication Enabled
                      </h4>
                      <p className="text-xs text-blue-200/80">
                        Your account is protected with 2FA. Please enter the 6-digit verification code from your authenticator app to continue.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* 2FA Code Input (Conditional) */}
              {awaitingTotpCode && (
                <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
                  <Label htmlFor="totpCode" className="text-sm font-medium text-gray-300">
                    Verification Code
                  </Label>
                  <Input
                    id="totpCode"
                    type="text"
                    placeholder="000000"
                    autoComplete="one-time-code"
                    maxLength={6}
                    value={totpCode}
                    onChange={(e) => setTotpCode(e.target.value.replace(/\D/g, ''))}
                    autoFocus
                    className="h-12 bg-[#0F0F23]/50 border-gray-700 focus:border-blue-500 focus:ring-blue-500/20 text-white placeholder:text-gray-500 rounded-sm transition-all duration-200 text-center tracking-widest font-mono text-lg"
                  />
                </div>
              )}

              {/* Status Message */}
              {status && (
                <div
                  className={`text-sm text-center py-2 rounded-lg ${
                    statusType === 'fail'
                      ? 'text-red-400 bg-red-400/10'
                      : statusType === 'ok'
                      ? 'text-green-400 bg-green-400/10'
                      : 'text-gray-400'
                  }`}
                >
                  {status}
                </div>
              )}

              {/* Login Button */}
              <Button
                type="submit"
                className="w-full h-12 bg-gradient-to-r from-blue-600 via-blue-500 to-purple-600 hover:from-blue-500 hover:via-blue-400 hover:to-purple-500 text-white font-semibold rounded-lg shadow-lg shadow-blue-500/25 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                disabled={busy || (awaitingTotpCode && !totpCode.trim())}
              >
                {busy ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    {awaitingTotpCode ? 'Verifying 2FA...' : 'Processing...'}
                  </span>
                ) : (
                  awaitingTotpCode ? 'Verify 2FA Code' : 'Login'
                )}
              </Button>

              {/* Back Button (for 2FA step) */}
              {awaitingTotpCode && (
                <Button
                  type="button"
                  variant="outline"
                  className="w-full h-10 border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white transition-all duration-200"
                  onClick={() => {
                    setAwaitingTotpCode(false);
                    setShow2FAMessage(false);
                    setTotpCode('');
                  }}
                >
                  ← Go Back
                </Button>
              )}
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AuthSignIn;


