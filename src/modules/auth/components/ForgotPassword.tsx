import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch } from '@/redux/store/hooks';
import { forgotPassword } from '@/modules/auth/redux/asyncthunk/auth';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faEnvelope,
  faArrowLeft,
  faCircleNotch,
  faCheckCircle,
  faShieldAlt,
} from '@fortawesome/free-solid-svg-icons';
import sandboxLogo from '@/assets/sandbox logo.png';

const ForgotPassword: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [emailError, setEmailError] = useState('');

  const isValidEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isValidEmail(email)) {
      setEmailError('Please enter a valid email address');
      return;
    }

    setIsLoading(true);
    setEmailError('');

    try {
      await dispatch(forgotPassword({ email })).unwrap();
      setEmailSent(true);
    } catch (error) {
      // Error is handled by async thunk with toast
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToLogin = () => {
    navigate('/signin');
  };

  if (emailSent) {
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
                Check your email
              </h1>
              <p className="text-slate-400 mb-6">
                We've sent password reset instructions to
                <span className="block font-medium text-blue-400 mt-2">{email}</span>
              </p>

              <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 mb-6 text-left">
                <div className="flex items-start gap-3">
                  <FontAwesomeIcon icon={faShieldAlt} className="text-blue-400 mt-1" />
                  <div className="text-sm text-blue-200/90">
                    <p className="font-medium mb-1">Security reminder</p>
                    <p className="text-xs text-blue-200/70">
                      The password reset link will expire in 1 hour. If you didn't request this, please ignore this email.
                    </p>
                  </div>
                </div>
              </div>

              <Button
                type="button"
                onClick={handleBackToLogin}
                className="w-full bg-slate-800 hover:bg-slate-700 text-white font-medium py-3 rounded-lg"
              >
                <FontAwesomeIcon icon={faArrowLeft} className="mr-2" />
                Back to sign in
              </Button>

              <p className="text-xs text-slate-500 mt-4">
                Didn't receive the email?{' '}
                <button
                  type="button"
                  onClick={() => setEmailSent(false)}
                  className="text-blue-400 hover:text-blue-300"
                >
                  Try again
                </button>
              </p>
            </div>
          </Card>
        </div>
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
              Reset your password
            </h1>
            <p className="text-slate-400 text-sm">
              Enter your email address and we'll send you instructions to reset your password.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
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
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setEmailError('');
                  }}
                  onBlur={() => {
                    if (email && !isValidEmail(email)) {
                      setEmailError('Please enter a valid email address');
                    }
                  }}
                  className="w-full pl-12 pr-4 py-3 bg-slate-900/70 border border-slate-700 focus:ring-2 focus:ring-blue-400/60 focus:border-blue-400/60 text-white text-sm placeholder-slate-500 rounded-lg"
                />
              </div>
              {emailError && (
                <p className="text-sm text-red-400 mt-2">{emailError}</p>
              )}
            </div>

            <Button
              type="submit"
              disabled={isLoading || !email.trim()}
              className="w-full bg-slate-800 hover:bg-slate-700 text-white font-medium py-3 rounded-lg"
            >
              {isLoading ? (
                <span className="inline-flex items-center justify-center">
                  <span className="animate-pulse mr-2">Sending...</span>
                  <FontAwesomeIcon icon={faCircleNotch} className="fa-spin" />
                </span>
              ) : (
                'Send reset instructions'
              )}
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={handleBackToLogin}
              className="w-full bg-transparent border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white"
            >
              <FontAwesomeIcon icon={faArrowLeft} className="mr-2" />
              Back to sign in
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default ForgotPassword;
