import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, useParams } from 'react-router-dom';
import { useAppDispatch } from '@/redux/store/hooks';
import { resetPassword } from '@/modules/auth/redux/asyncthunk/auth';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faLock,
  faEye,
  faEyeSlash,
  faArrowRight,
  faCircleNotch,
  faCheckCircle,
  faExclamationTriangle,
} from '@fortawesome/free-solid-svg-icons';
import sandboxLogo from '@/assets/sandbox logo.png';

const ResetPassword: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [searchParams] = useSearchParams();
  const { token: tokenFromPath } = useParams<{ token: string }>();

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [resetSuccess, setResetSuccess] = useState(false);
  const [errors, setErrors] = useState({
    newPassword: '',
    confirmPassword: '',
  });

  // Token from URL path (/reset-password/:token) or query (?token=...)
  const token = tokenFromPath ?? searchParams.get('token');

  useEffect(() => {
    if (!token) {
      navigate('/signin');
    }
  }, [token, navigate]);

  const validatePassword = (password: string): string => {
    if (password.length < 8) {
      return 'Password must be at least 8 characters long';
    }
    if (!/(?=.*[a-z])/.test(password)) {
      return 'Password must contain at least one lowercase letter';
    }
    if (!/(?=.*[A-Z])/.test(password)) {
      return 'Password must contain at least one uppercase letter';
    }
    if (!/(?=.*\d)/.test(password)) {
      return 'Password must contain at least one number';
    }
    if (!/(?=.*[@$!%*?&#])/.test(password)) {
      return 'Password must contain at least one special character (@$!%*?&#)';
    }
    return '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate passwords
    const newPasswordError = validatePassword(newPassword);
    if (newPasswordError) {
      setErrors({ ...errors, newPassword: newPasswordError });
      return;
    }

    if (newPassword !== confirmPassword) {
      setErrors({ ...errors, confirmPassword: 'Passwords do not match' });
      return;
    }

    if (!token) {
      return;
    }

    setIsLoading(true);
    setErrors({ newPassword: '', confirmPassword: '' });

    try {
      await dispatch(resetPassword({ token, newPassword })).unwrap();
      setResetSuccess(true);
      
      // Redirect to signin after 3 seconds
      setTimeout(() => {
        navigate('/signin');
      }, 3000);
    } catch (error) {
      // Error is handled by async thunk with toast
    } finally {
      setIsLoading(false);
    }
  };

  if (resetSuccess) {
    return (
      <div className="min-h-screen w-full bg-[#020617] bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.25),_transparent_60%),radial-gradient(circle_at_bottom,_rgba(147,51,234,0.18),_transparent_55%)] flex items-center justify-center px-4 sm:px-6 lg:px-8 font-sans">
        <div className="absolute inset-0">
          <img
            src="/red-team-ai-background.png"
            alt="Security Analysis Dashboard"
            className="w-full h-full object-fit object-center opacity-40"
          />
        </div>

        {/* Logo in Top Left Corner */}
        <div className="absolute top-6 left-6 z-50">
          <img
            src={sandboxLogo}
            alt="Sandbox Security Logo"
            className="h-16 w-auto"
          />
        </div>

        <div className="relative w-full max-w-md">
          <div className="absolute -inset-px rounded-xl bg-gradient-to-r from-blue-500/40 via-sky-400/30 to-purple-500/40 opacity-60 blur-xl" />

          <Card className="relative bg-[#020617]/80 border border-blue-500/30 rounded-xl overflow-hidden p-8">
            <div className="text-center">
              <div className="mx-auto w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mb-6">
                <FontAwesomeIcon icon={faCheckCircle} className="text-3xl text-emerald-400" />
              </div>

              <h1 className="text-2xl font-semibold text-white mb-3">
                Password reset successful!
              </h1>
              <p className="text-slate-400 mb-6">
                Your password has been changed successfully. You can now sign in with your new password.
              </p>

              <Button
                type="button"
                onClick={() => navigate('/signin')}
                className="w-full bg-slate-800 hover:bg-slate-700 text-white font-medium py-3 rounded-lg"
              >
                Continue to sign in
                <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
              </Button>

              <p className="text-xs text-slate-500 mt-4">
                Redirecting automatically in 3 seconds...
              </p>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  if (!token) {
    return (
      <div className="min-h-screen w-full bg-[#020617] flex items-center justify-center px-4">
        <Card className="bg-[#020617]/80 border border-red-500/30 rounded-xl p-8 max-w-md">
          <div className="text-center">
            <FontAwesomeIcon icon={faExclamationTriangle} className="text-4xl text-red-400 mb-4" />
            <h1 className="text-xl font-semibold text-white mb-2">Invalid Reset Link</h1>
            <p className="text-slate-400 text-sm mb-6">
              This password reset link is invalid or has expired. Please request a new one.
            </p>
            <Button
              onClick={() => navigate('/forgot-password')}
              className="w-full bg-slate-800 hover:bg-slate-700 text-white"
            >
              Request new link
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-[#020617] bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.25),_transparent_60%),radial-gradient(circle_at_bottom,_rgba(147,51,234,0.18),_transparent_55%)] flex items-center justify-center px-4 sm:px-6 lg:px-8 font-sans">
      <div className="absolute inset-0">
        <img
          src="/red-team-ai-background.png"
          alt="Security Analysis Dashboard"
          className="w-full h-full object-fit object-center opacity-40"
        />
      </div>

      {/* Logo in Top Left Corner */}
      <div className="absolute top-6 left-6 z-50">
        <img
          src={sandboxLogo}
          alt="Sandbox Security Logo"
          className="h-16 w-auto"
        />
      </div>

      <div className="relative w-full max-w-md">
        <div className="absolute -inset-px rounded-xl bg-gradient-to-r from-blue-500/40 via-sky-400/30 to-purple-500/40 opacity-60 blur-xl" />

        <Card className="relative bg-[#020617]/80 border border-blue-500/30 rounded-xl overflow-hidden p-8">
          <div className="mb-6">
            <h1 className="text-2xl font-semibold text-white mb-2">
              Create new password
            </h1>
            <p className="text-slate-400 text-sm">
              Enter your new password below. Make sure it's strong and secure.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* New Password */}
            <div>
              <Label htmlFor="newPassword" className="block text-sm font-medium text-slate-300 mb-2">
                New Password
              </Label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
                  <FontAwesomeIcon icon={faLock} />
                </span>
                <Input
                  id="newPassword"
                  type={showNewPassword ? 'text' : 'password'}
                  placeholder="Enter new password"
                  required
                  value={newPassword}
                  onChange={(e) => {
                    setNewPassword(e.target.value);
                    setErrors({ ...errors, newPassword: '' });
                  }}
                  className="w-full pl-12 pr-12 py-3 bg-slate-900/70 border border-slate-700 focus:ring-2 focus:ring-blue-400/60 focus:border-blue-400/60 text-white text-sm placeholder-slate-500 rounded-lg"
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                >
                  <FontAwesomeIcon icon={showNewPassword ? faEyeSlash : faEye} />
                </button>
              </div>
              {errors.newPassword && (
                <p className="text-sm text-red-400 mt-2">{errors.newPassword}</p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <Label htmlFor="confirmPassword" className="block text-sm font-medium text-slate-300 mb-2">
                Confirm Password
              </Label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
                  <FontAwesomeIcon icon={faLock} />
                </span>
                <Input
                  id="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="Confirm new password"
                  required
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    setErrors({ ...errors, confirmPassword: '' });
                  }}
                  className="w-full pl-12 pr-12 py-3 bg-slate-900/70 border border-slate-700 focus:ring-2 focus:ring-blue-400/60 focus:border-blue-400/60 text-white text-sm placeholder-slate-500 rounded-lg"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                >
                  <FontAwesomeIcon icon={showConfirmPassword ? faEyeSlash : faEye} />
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="text-sm text-red-400 mt-2">{errors.confirmPassword}</p>
              )}
            </div>

            {/* Password Requirements */}
            <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
              <p className="text-xs font-medium text-blue-300 mb-2">Password must contain:</p>
              <ul className="text-xs text-blue-200/80 space-y-1">
                <li className="flex items-center gap-2">
                  <span className={newPassword.length >= 8 ? 'text-emerald-400' : 'text-slate-500'}>
                    {newPassword.length >= 8 ? '✓' : '○'}
                  </span>
                  At least 8 characters
                </li>
                <li className="flex items-center gap-2">
                  <span className={/(?=.*[a-z])/.test(newPassword) ? 'text-emerald-400' : 'text-slate-500'}>
                    {/(?=.*[a-z])/.test(newPassword) ? '✓' : '○'}
                  </span>
                  One lowercase letter
                </li>
                <li className="flex items-center gap-2">
                  <span className={/(?=.*[A-Z])/.test(newPassword) ? 'text-emerald-400' : 'text-slate-500'}>
                    {/(?=.*[A-Z])/.test(newPassword) ? '✓' : '○'}
                  </span>
                  One uppercase letter
                </li>
                <li className="flex items-center gap-2">
                  <span className={/(?=.*\d)/.test(newPassword) ? 'text-emerald-400' : 'text-slate-500'}>
                    {/(?=.*\d)/.test(newPassword) ? '✓' : '○'}
                  </span>
                  One number
                </li>
                <li className="flex items-center gap-2">
                  <span className={/(?=.*[@$!%*?&#])/.test(newPassword) ? 'text-emerald-400' : 'text-slate-500'}>
                    {/(?=.*[@$!%*?&#])/.test(newPassword) ? '✓' : '○'}
                  </span>
                  One special character (@$!%*?&#)
                </li>
              </ul>
            </div>

            <Button
              type="submit"
              disabled={isLoading || !newPassword.trim() || !confirmPassword.trim()}
              className="w-full bg-slate-800 hover:bg-slate-700 text-white font-medium py-3 rounded-lg"
            >
              {isLoading ? (
                <span className="inline-flex items-center justify-center">
                  <span className="animate-pulse mr-2">Resetting password...</span>
                  <FontAwesomeIcon icon={faCircleNotch} className="fa-spin" />
                </span>
              ) : (
                <>
                  Reset password
                  <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
                </>
              )}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default ResetPassword;
