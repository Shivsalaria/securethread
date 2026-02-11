import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/redux/store/hooks';
import { loginUser } from '@/modules/auth/redux/asyncthunk/auth';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faEnvelope,
  faLock,
  faEye,
  faEyeSlash,
  faArrowRight,
  faCircleNotch,
} from '@fortawesome/free-solid-svg-icons';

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
    <div className="min-h-screen flex bg-[#020617] font-sans">
      {/* Left Side - Illustration */}
      <div className="hidden lg:flex lg:w-[55%] relative overflow-hidden">
        <div className="flex items-center justify-center h-full w-full p-8">
          <img
            src="/signin.svg"
            alt="Sign In Illustration"
            className="w-full h-full object-contain max-w-xl"
          />
        </div>
      </div>

      {/* Right Side - Login Form (Sandbox-style) */}
      <div className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <div
          className={`w-full max-w-md transition-all duration-700 ${
            bootSequence ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <Card className="w-full p-6 lg:p-8 bg-[#020617]/90 backdrop-blur-xl border border-blue-500/20 rounded-2xl shadow-2xl shadow-blue-500/20">
            <div className="fade-in">
              {/* Logo + Title */}
              <div className="flex items-center gap-3 mb-6 lg:mb-8 justify-center lg:justify-start">
                <div className="w-12 h-12 rounded-xl bg-white shadow-lg shadow-blue-500/30 flex items-center justify-center transform hover:scale-105 transition-transform duration-300">
                  <img
                    src="https://asmuser.Sandbox security.io/assets/Sandbox security-logo-DPE_CCLW.png"
                    alt="Sandbox security Logo"
                    className="w-8 h-8 object-contain"
                  />
                </div>
                <div className="text-center lg:text-left">
                  <h2 className="text-white text-lg font-semibold">Sandbox security</h2>
                  <p className="text-slate-400 text-sm">AI Security Framework</p>
                </div>
              </div>

              {/* Heading */}
              <h1 className="text-2xl lg:text-3xl font-bold text-white mb-2 text-center lg:text-left">
                {awaitingTotpCode ? 'Verify your identity' : 'Sign in to your account'}
              </h1>
              <p className="text-slate-400 mb-6 lg:mb-8 text-center lg:text-left">
                {awaitingTotpCode
                  ? 'Enter the 6-digit code from your authenticator app to continue.'
                  : 'Please enter your credentials to continue.'}
              </p>

              {/* Status / Error */}
              {status && (
                <div
                  className={`mb-4 lg:mb-6 px-4 py-3 rounded-lg text-sm text-center ${
                    statusType === 'fail'
                      ? 'bg-red-500/10 text-red-400 border border-red-500/20'
                      : statusType === 'ok'
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      : 'bg-blue-500/10 text-blue-300 border border-blue-500/20'
                  }`}
                >
                  {status}
                </div>
              )}

              {/* 2FA Info Message */}
              {awaitingTotpCode && show2FAMessage && (
                <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 mb-4 lg:mb-6">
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
                        Your account is protected with 2FA. Please enter the 6-digit verification
                        code from your authenticator app to continue.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Form */}
              <form
                autoComplete="off"
                noValidate
                onSubmit={handleSubmit}
                className="space-y-4 lg:space-y-6"
              >
                {/* Email */}
                {!awaitingTotpCode && (
                  <div>
                    <Label
                      htmlFor="email"
                      className="block text-sm font-medium text-slate-300 mb-2"
                    >
                      Email address
                    </Label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
                        <FontAwesomeIcon icon={faEnvelope} />
                      </span>
                      <Input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        disabled={awaitingTotpCode}
                        className="w-full pl-12 pr-4 py-3 bg-[#020617]/60 border border-blue-500/20 focus:ring-2 focus:ring-blue-200 focus:shadow-lg transition-all duration-300 text-white text-sm placeholder-slate-400 shadow-lg shadow-blue-500/10 disabled:opacity-50 disabled:cursor-not-allowed"
                      />
                    </div>
                  </div>
                )}

                {/* Password OR 2FA Code */}
                {!awaitingTotpCode ? (
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <Label
                        htmlFor="password"
                        className="block text-sm font-medium text-slate-300"
                      >
                        Password
                      </Label>
                      <Link
                        to="/forgot-password"
                        className="text-sm text-blue-400 hover:text-blue-300 transition-colors cursor-pointer"
                      >
                        Forgot password?
                      </Link>
                    </div>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
                        <FontAwesomeIcon icon={faLock} />
                      </span>
                      <Input
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Enter your password"
                        autoComplete="current-password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        disabled={awaitingTotpCode}
                        className="w-full pl-12 pr-12 py-3 bg-slate-800/50 border border-slate-700 focus:ring-2 focus:ring-blue-200 focus:shadow-lg transition-colors text-white text-sm placeholder-slate-500 disabled:opacity-50 disabled:cursor-not-allowed"
                        onKeyDown={(e) =>
                          e.key === 'Enter' &&
                          (e.currentTarget.form as HTMLFormElement)?.requestSubmit()
                        }
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-300 transition-colors cursor-pointer"
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                      >
                        <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} className="text-sm" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Label
                      htmlFor="totpCode"
                      className="block text-sm font-medium text-slate-300"
                    >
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
                      className="w-full text-center tracking-[0.5em] font-mono text-lg py-3 bg-slate-800/50 border border-blue-500/40 focus:ring-2 focus:ring-blue-200 text-white placeholder-slate-500"
                    />
                  </div>
                )}

                {/* Primary Button */}
                <Button
                  type="submit"
                  disabled={busy || (awaitingTotpCode && !totpCode.trim())}
                  className="relative w-full bg-gradient-to-r from-[#3B82F6] to-[#1E40AF] hover:from-[#2563EB] hover:to-[#1E3A8A] text-white font-medium py-3.5 lg:py-4 px-4 rounded-lg transition-all duration-300 cursor-pointer overflow-hidden shadow-xl shadow-blue-500/20 hover:shadow-blue-500/40 transform hover:-translate-y-0.5 whitespace-nowrap disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {!busy && (
                    <span className="inline-flex items-center justify-center">
                      {awaitingTotpCode ? 'Verify 2FA Code' : 'Sign in to your account'}
                      {!awaitingTotpCode && (
                        <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
                      )}
                    </span>
                  )}
                  {busy && (
                    <span className="absolute inset-0 flex items-center justify-center">
                      <FontAwesomeIcon icon={faCircleNotch} className="fa-spin text-white" />
                    </span>
                  )}
                </Button>

                {/* Back Button in 2FA step */}
                {awaitingTotpCode && (
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full h-10 border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white transition-all duration-200"
                    onClick={() => {
                      setAwaitingTotpCode(false);
                      setShow2FAMessage(false);
                      setTotpCode('');
                    }}
                  >
                    ← Go back to password
                  </Button>
                )}
              </form>

              {/* Footer */}
              {!awaitingTotpCode && (
                <>
                  <div className="mt-4 lg:mt-6 text-center">
                    <p className="text-slate-400 text-sm">
                      Don&apos;t have an account?{' '}
                      <Link
                        to="/signup"
                        className="text-blue-400 hover:text-blue-300 font-medium transition-colors cursor-pointer"
                      >
                        Create account
                      </Link>
                    </p>
                  </div>

                  <div className="mt-8 lg:mt-10 pt-4 lg:pt-6 border-t border-blue-500/10 text-center">
                    <p className="text-xs text-slate-500">
                      © 2025 Sandbox security. All rights reserved.
                    </p>
                  </div>
                </>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AuthSignIn;


