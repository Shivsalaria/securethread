import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAppDispatch } from '@/redux/store/hooks';
import { verifyEmail as verifyEmailThunk } from '@/modules/auth/redux/asyncthunk/auth';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCircleNotch,
  faCheckCircle,
  faExclamationTriangle,
  faArrowRight,
} from '@fortawesome/free-solid-svg-icons';
import sandboxLogo from '@/assets/sandbox logo.png';

const VerifyEmail: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('verify-email');

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error' | 'no_token'>(
    token ? 'loading' : 'no_token'
  );
  const [bootSequence, setBootSequence] = useState(false);

  useEffect(() => {
    setBootSequence(true);
  }, []);

  useEffect(() => {
    if (!token) {
      setStatus('no_token');
      return;
    }

    let cancelled = false;

    const run = async () => {
      try {
        await dispatch(verifyEmailThunk(token)).unwrap();
        if (!cancelled) {
          setStatus('success');
          // Navigate to signin as soon as success (per requirement)
          navigate('/signin', { replace: true });
        }
      } catch {
        if (!cancelled) setStatus('error');
      }
    };

    run();
    return () => {
      cancelled = true;
    };
  }, [token, dispatch, navigate]);

  const handleGoToSignIn = () => {
    navigate('/signin', { replace: true });
  };

  const layout = (
    <div className="min-h-screen w-full bg-[#020617] bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.25),_transparent_60%),radial-gradient(circle_at_bottom,_rgba(147,51,234,0.18),_transparent_55%)] flex items-center justify-center px-4 sm:px-6 lg:px-8 font-sans">
      <div className="absolute inset-0">
        <img
          src="/red-team-ai-background.png"
          alt="Security Analysis Dashboard"
          className="w-full h-full object-fit object-center opacity-40"
        />
      </div>

      <div className="absolute top-6 left-6 z-50">
        <img
          src={sandboxLogo}
          alt="Sandbox Security Logo"
          className="h-16 w-auto"
        />
      </div>

      <div
        className={`relative w-full max-w-md transition-all duration-700 ${
          bootSequence ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        <div className="absolute -inset-px rounded-xl bg-gradient-to-r from-blue-500/40 via-sky-400/30 to-purple-500/40 opacity-60 blur-xl" />

        <Card className="relative bg-[#020617]/80 border border-blue-500/30 rounded-xl overflow-hidden p-8">
          {status === 'loading' && (
            <div className="text-center py-4">
              <div className="mx-auto w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mb-6">
                <FontAwesomeIcon icon={faCircleNotch} className="text-3xl text-blue-400 fa-spin" />
              </div>
              <h1 className="text-2xl font-semibold text-white mb-3">
                Verifying your email
              </h1>
              <p className="text-slate-400 text-sm">
                Please wait while we verify your email address...
              </p>
            </div>
          )}

          {status === 'success' && (
            <div className="text-center py-4">
              <div className="mx-auto w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mb-6">
                <FontAwesomeIcon icon={faCheckCircle} className="text-3xl text-emerald-400" />
              </div>
              <h1 className="text-2xl font-semibold text-white mb-3">
                Email verified
              </h1>
              <p className="text-slate-400 text-sm mb-6">
                Redirecting you to sign in...
              </p>
              <Button
                type="button"
                onClick={handleGoToSignIn}
                className="w-full bg-slate-800 hover:bg-slate-700 text-white font-medium py-3 rounded-lg"
              >
                <FontAwesomeIcon icon={faArrowRight} className="mr-2" />
                Go to sign in
              </Button>
            </div>
          )}

          {status === 'error' && (
            <div className="text-center py-4">
              <div className="mx-auto w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mb-6">
                <FontAwesomeIcon icon={faExclamationTriangle} className="text-3xl text-red-400" />
              </div>
              <h1 className="text-2xl font-semibold text-white mb-3">
                Verification failed
              </h1>
              <p className="text-slate-400 text-sm mb-6">
                The link may be invalid or expired. Please request a new verification email or try signing in.
              </p>
              <Button
                type="button"
                onClick={handleGoToSignIn}
                className="w-full bg-slate-800 hover:bg-slate-700 text-white font-medium py-3 rounded-lg"
              >
                <FontAwesomeIcon icon={faArrowRight} className="mr-2" />
                Go to sign in
              </Button>
            </div>
          )}

          {status === 'no_token' && (
            <div className="text-center py-4">
              <div className="mx-auto w-16 h-16 bg-amber-500/10 rounded-full flex items-center justify-center mb-6">
                <FontAwesomeIcon icon={faExclamationTriangle} className="text-3xl text-amber-400" />
              </div>
              <h1 className="text-2xl font-semibold text-white mb-3">
                Invalid verification link
              </h1>
              <p className="text-slate-400 text-sm mb-6">
                This page should be opened from the verification link sent to your email. If you already verified your account, you can sign in below.
              </p>
              <Button
                type="button"
                onClick={handleGoToSignIn}
                className="w-full bg-slate-800 hover:bg-slate-700 text-white font-medium py-3 rounded-lg"
              >
                <FontAwesomeIcon icon={faArrowRight} className="mr-2" />
                Go to sign in
              </Button>
            </div>
          )}
        </Card>
      </div>
    </div>
  );

  return layout;
};

export default VerifyEmail;
