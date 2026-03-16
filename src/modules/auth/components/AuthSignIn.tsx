import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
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
  faShieldAlt,
  faNetworkWired,
  faBug,
} from '@fortawesome/free-solid-svg-icons';
import sandboxLogo from '@/assets/sandbox logo.png';

interface AuthSignInProps {
  onSuccess?: () => void;
}

const AuthSignIn: React.FC<AuthSignInProps> = ({ onSuccess }) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const auth = useAppSelector((state) => state.auth);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [totpCode, setTotpCode] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [bootSequence, setBootSequence] = useState(false);
  const [awaitingTotpCode, setAwaitingTotpCode] = useState(false);
  const [show2FAMessage, setShow2FAMessage] = useState(false);
  const [emailError, setEmailError] = useState("");


  useEffect(() => {
    setBootSequence(true);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isValidEmail(email)) {
      setEmailError("Invalid email");
      return;
    }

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

        const isValidEmail = (email: string) => {
          return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        };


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
      <Link to="/">
      <div className="absolute top-6 left-6 z-50">
        <img
          src={sandboxLogo}
          alt="Sandbox Security Logo"
          className="h-16 w-auto"
        />
      </div>
      </Link>

      <div
        className={`relative w-full max-w-6xl  transition-all duration-700 ${bootSequence ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
      >
        <div className="absolute -inset-px rounded-xl bg-gradient-to-r from-blue-500/40 via-sky-400/30 to-purple-500/40 opacity-60 blur-xl" />

        <Card className="relative bg-[#020617]/80  border border-blue-500/30 rounded-xl overflow-hidden p-8">
          <div className="grid md:grid-cols-2">
            {/* Left: Hero / Info Panel */}
            <div className="relative hidden md:block bg-gradient-to-b from-slate-950/90 via-slate-950/60 to-slate-950/90">
              <div className="absolute inset-0">
                <img
                  src="/red-team-ai-background.png"
                  alt="AI Red Team Security visualization"
                  className="w-full h-full object-cover opacity-40 blur-[1.5px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent" />
              </div>

              <div className="relative h-full flex flex-col justify-between p-8 lg:p-10">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/70 border border-blue-500/40 text-[11px] font-medium text-sky-200 mb-6">
                    <span className="inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Red Teaming AI Systems
                  </div>

                  <h2 className="text-3xl lg:text-4xl font-semibold tracking-tight text-white mb-2">
                  Welcome to{' '}
                    <span className="bg-gradient-to-r from-sky-400 to-blue-300 bg-clip-text text-transparent">
                      Satlas
                    </span>{' '}
                    Framework
                  </h2>
                  <p className="text-slate-300/90 text-sm lg:text-base max-w-md">
                    Purpose-built for offensive security teams targeting LLMs, AI agents, and
                    autonomous pipelines. Break AI models in controlled environments before
                    real attackers exploit them in production.
                  </p>
                </div>

                <div className="mt-8 space-y-5">
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/15 border border-sky-400/40 text-sky-300">
                        <FontAwesomeIcon icon={faShieldAlt} className="text-sm" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-50">
                          LLM & Agent Attack Simulation
                        </p>
                        <p className="text-xs text-slate-300/80">
                          Execute prompt injection, jailbreaks, and adversarial inputs against
                          AI models, LLM pipelines, and autonomous agents.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/15 border border-sky-400/40 text-sky-300">
                        <FontAwesomeIcon icon={faNetworkWired} className="text-sm" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-50">
                          AI Attack Surface Mapping
                        </p>
                        <p className="text-xs text-slate-300/80">
                          Discover exposed model endpoints, data pipelines, and AI infrastructure
                          across your entire environment.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/15 border border-sky-400/40 text-sky-300">
                        <FontAwesomeIcon icon={faBug} className="text-sm" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-50">
                          Automated AI Exploit Chains
                        </p>
                        <p className="text-xs text-slate-300/80">
                          Chain adversarial techniques against LLMs, vision models, and AI agents
                          with structured Att&ck and ATLAS-aligned attack playbooks.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      type="button"
                      className="inline-flex items-center px-3.5 py-2 rounded-full text-[11px] font-medium bg-sky-500/90 text-slate-950 shadow-lg shadow-sky-500/40"
                    >
                      AI Red Teaming
                    </button>
                    <button
                      type="button"
                      className="inline-flex items-center px-3.5 py-2 rounded-full text-[11px] font-medium border border-sky-400/50 text-sky-200 bg-slate-950/40"
                    >
                      LLM Security
                    </button>
                    <button
                      type="button"
                      className="inline-flex items-center px-3.5 py-2 rounded-full text-[11px] font-medium border border-sky-400/50 text-sky-200 bg-slate-950/40"
                    >
                      Att&ck and ATLAS
                    </button>
                  </div>
                </div>

                <p className="mt-6 text-[11px] text-slate-400">
                  Built for red teams that target AI systems — test LLMs, agents, and ML
                  pipelines using structured attack frameworks before adversaries exploit them.
                </p>
              </div>
            </div>

            {/* Right: Login Form */}
            <div className="relative flex items-center justify-center p-6 lg:p-10">
              <div className="w-full max-w-md">
                {/* Heading */}
                <h1 className="text-2xl lg:text-3xl font-semibold text-white mb-2 text-center md:text-left">
                  {awaitingTotpCode ? 'Verify your identity' : 'Sign in to your account'}
                </h1>
                <p className="text-slate-400 mb-6 lg:mb-8 text-center md:text-left">
                  {awaitingTotpCode
                    ? 'Enter the 6-digit code from your authenticator app to continue.'
                    : 'Please enter your credentials to continue.'}
                </p>

                {/* Status / Error */}
                {status && (
                  <div
                    className={`mb-4 lg:mb-6 px-4 py-3 rounded-lg text-sm text-center ${statusType === 'fail'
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
                            onBlur={() => {
                              if (!isValidEmail(email)) {
                                setEmailError("Please enter a valid email address");
                              } else {
                                setEmailError("");
                              }
                            }}
                            disabled={awaitingTotpCode}
                            className="w-full pl-12 pr-4 py-3 bg-slate-900/70 border border-slate-700 focus:ring-2 focus:ring-blue-400/60 focus:border-blue-400/60 text-white text-sm placeholder-slate-500 rounded-lg"
                          />

                      {emailError && (
                        <p className="absolute top-11 right-0 text-sm text-red-400 mt-0">{emailError}</p>
                      )}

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
                          className="w-full pl-12 pr-12 py-3 bg-slate-900/70 border border-slate-700 focus:ring-2 focus:ring-blue-400/60 focus:border-blue-400/60 text-white text-sm placeholder-slate-500 rounded-lg"
                          onKeyDown={(e) =>
                            e.key === 'Enter' &&
                            (e.currentTarget.form as HTMLFormElement)?.requestSubmit()
                          }
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((v) => !v)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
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
                        className="w-full text-center tracking-[0.5em] font-mono text-lg py-3 bg-slate-900/70 border border-blue-500/60 focus:ring-2 focus:ring-blue-400/80 text-white placeholder-slate-500 rounded-lg"
                      />
                    </div>
                  )}

                  {/* Primary Button */}
                  <Button
                    type="submit"
                    disabled={busy || (awaitingTotpCode && !totpCode.trim())}
                    className="relative w-full bg-slate-800 text-white font-medium mt-4 py-3.5 lg:py-4 px-4 rounded-lg cursor-pointer "
                  >
                    {!busy && (
                      <span className="inline-flex items-center justify-center">
                        {awaitingTotpCode ? 'Verify 2FA code' : 'Sign in to your account'}
                        {!awaitingTotpCode && (
                          <FontAwesomeIcon icon={faArrowRight} className="ml-2" /> 
                        )}
                      </span>
                    )}
                    {busy && (
                      <span className="absolute inset-0 flex items-center justify-center">
                       <span className="animate-pulse">Authenticating... </span> <FontAwesomeIcon icon={faCircleNotch} className="fa-spin text-white" />
                      </span>
                    )}
                  </Button>

                  {/* Back Button in 2FA step */}
                  {awaitingTotpCode && (
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full h-10 bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white transition-all duration-200"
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
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default AuthSignIn;


// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useAppDispatch, useAppSelector } from '@/redux/store/hooks';
// import { loginUser } from '@/modules/auth/redux/asyncthunk/auth';
// import { Card } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';

// interface AuthSignInProps {
//   onSuccess?: () => void;
// }

// const AuthSignIn: React.FC<AuthSignInProps> = ({ onSuccess }) => {
//   const navigate = useNavigate();
//   const dispatch = useAppDispatch();
//   const auth = useAppSelector((state) => state.auth);

//   const [email, setEmail] = useState('admin@acme.com');
//   const [password, setPassword] = useState('Admin@123');
//   const [totpCode, setTotpCode] = useState('');
//   const [showPassword, setShowPassword] = useState(false);
//   const [bootSequence, setBootSequence] = useState(false);
//   const [awaitingTotpCode, setAwaitingTotpCode] = useState(false);
//   const [show2FAMessage, setShow2FAMessage] = useState(false);

//   useEffect(() => {
//     setBootSequence(true);
//   }, []);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     if (!email.trim() || !password.trim()) {
//       return;
//     }

//     // If we're awaiting TOTP code and it's not provided yet, don't submit
//     if (awaitingTotpCode && !totpCode.trim()) {
//       return;
//     }

//     try {
//       const payload: { email: string; password: string; totpCode?: string } = {
//         email,
//         password,
//       };
      
//       if (totpCode.trim()) {
//         payload.totpCode = totpCode;
//       }

//       // Dispatch async thunk (handles everything: API call, localStorage, Redux state)
//       const result = await dispatch(loginUser(payload)).unwrap();

//       // Check if 2FA is enabled and we haven't provided TOTP code yet
//       if (result.user?.twoFactorEnabled && !totpCode.trim()) {
//         setAwaitingTotpCode(true);
//         setShow2FAMessage(true);
//         return;
//       }

//       // Success - navigate to dashboard
//       if (onSuccess) onSuccess();
//       navigate('/dashboard/dashboard', { replace: true });
//     } catch (error: any) {
//       // Check if error indicates 2FA is required
//       const errorObj = error?.message ? error : { message: error, requires2FA: false };
//       const errorMessage = typeof error === 'string' ? error : errorObj.message;
      
//       // Check if it's an invalid 2FA code error
//       const isInvalid2FA = errorMessage && 
//         errorMessage.toLowerCase().includes('invalid') &&
//         (errorMessage.toLowerCase().includes('2fa') || 
//          errorMessage.toLowerCase().includes('totp') ||
//          errorMessage.toLowerCase().includes('code'));
      
//       // If invalid 2FA code, clear the input and stay on 2FA screen
//       if (isInvalid2FA) {
//         setTotpCode('');
//         return;
//       }
      
//       // If 2FA is required as next step, show 2FA input
//       if (errorObj.requires2FA || (errorMessage && errorMessage.toLowerCase().includes('2fa'))) {
//         setAwaitingTotpCode(true);
//         setShow2FAMessage(true);
//         return;
//       }
      
//       // Other errors are already handled by async thunk (shows toast)
//       // console.error('Login failed:', error);
//     }
//   };

//   const busy = auth.status === 'loading';
  
//   // Don't show error status if we're in 2FA mode
//   const status = awaitingTotpCode
//     ? ''
//     : auth.error
//     ? auth.error
//     : auth.status === 'succeeded'
//     ? `✅ ACCESS GRANTED — Welcome, ${auth.user?.firstName || auth.userEmail?.split('@')[0]}`
//     : '';
  
//   const statusType: 'ok' | 'fail' | 'info' | '' = awaitingTotpCode
//     ? ''
//     : auth.error
//     ? 'fail'
//     : auth.status === 'succeeded'
//     ? 'ok'
//     : '';

//   return (
//     <div className="min-h-screen flex bg-[#2c2b37] font-sans">
//       {/* Left Side - Illustration */}
//       <div className="hidden lg:flex lg:w-[60%] relative overflow-hidden">
//         <div className="flex items-center justify-center h-full w-full p-8">
//           <img
//             src="/signin.svg"
//             alt="Sign In Illustration"
//             className="w-full h-full object-contain max-w-xl"
//           />
//         </div>
//       </div>

//       {/* Right Side - Login Form */}
//       <div className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8">
//         <div
//           className={`w-full max-w-[26rem] transition-all duration-1000 ${
//             bootSequence ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
//           }`}
//         >
//           <Card className="w-full p-8 md:p-10 bg-[#1e1e1e]/95 backdrop-blur-xl border border-gray-800/50 rounded-xl shadow-2xl">
//             {/* Logo and Header */}
//             <div className="mb-8 text-center">
//               <div className="flex justify-center mb-6" />
//               <h1 className="text-xl font-bold text-white mb-2">
//                 Welcome to Red Team Frameworkx
//               </h1>
//               <p className="text-gray-400 text-sm">
//                 Sign in to access your secure dashboard.
//               </p>
//             </div>

//             <form autoComplete="off" noValidate onSubmit={handleSubmit} className="space-y-6">
//               {/* Email Input */}
//               <div className="space-y-2">
//                 <Label htmlFor="email" className="text-sm font-medium text-gray-300">
//                   Email Address
//                 </Label>
//                 <Input
//                   id="email"
//                   type="email"
//                   placeholder="info@example.com"
//                   autoComplete="email"
//                   required
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   disabled={awaitingTotpCode}
//                   className="h-10 bg-[#0F0F23]/50 border-gray-700 focus:border-blue-500 focus:ring-blue-500/20 text-white placeholder:text-gray-500 rounded-sm transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
//                 />
//               </div>

//               {/* Password Input */}
//               <div className="space-y-2">
//                 <Label htmlFor="password" className="text-sm font-medium text-gray-300">
//                   Password
//                 </Label>
//                 <div className="relative">
//                   <Input
//                     id="password"
//                     type={showPassword ? 'text' : 'password'}
//                     placeholder="••••••••••••"
//                     autoComplete="current-password"
//                     required
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                     disabled={awaitingTotpCode}
//                     className="h-10 pr-12 bg-[#0F0F23]/50 border-gray-700 focus:border-blue-500 focus:ring-blue-500/20 text-white placeholder:text-gray-500 rounded-sm transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
//                     onKeyDown={(e) =>
//                       e.key === 'Enter' &&
//                       (e.currentTarget.form as HTMLFormElement)?.requestSubmit()
//                     }
//                   />
//                   <button
//                     type="button"
//                     aria-label={showPassword ? 'Hide password' : 'Show password'}
//                     className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-gray-300 transition-colors focus:outline-none"
//                     onClick={() => setShowPassword((v) => !v)}
//                   >
//                     {showPassword ? (
//                       <svg
//                         className="w-5 h-5"
//                         fill="none"
//                         stroke="currentColor"
//                         viewBox="0 0 24 24"
//                       >
//                         <path
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                           strokeWidth={2}
//                           d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
//                         />
//                       </svg>
//                     ) : (
//                       <svg
//                         className="w-5 h-5"
//                         fill="none"
//                         stroke="currentColor"
//                         viewBox="0 0 24 24"
//                       >
//                         <path
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                           strokeWidth={2}
//                           d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
//                         />
//                         <path
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                           strokeWidth={2}
//                           d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
//                         />
//                       </svg>
//                     )}
//                   </button>
//                 </div>
//               </div>

//               {/* 2FA Information Message */}
//               {awaitingTotpCode && show2FAMessage && (
//                 <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 animate-in fade-in slide-in-from-top-2 duration-300">
//                   <div className="flex items-start gap-3">
//                     <svg
//                       className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0"
//                       fill="none"
//                       stroke="currentColor"
//                       viewBox="0 0 24 24"
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         strokeWidth={2}
//                         d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
//                       />
//                     </svg>
//                     <div className="flex-1">
//                       <h4 className="text-sm font-medium text-blue-300 mb-1">
//                         Two-Factor Authentication Enabled
//                       </h4>
//                       <p className="text-xs text-blue-200/80">
//                         Your account is protected with 2FA. Please enter the 6-digit verification code from your authenticator app to continue.
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               )}

//               {/* 2FA Code Input (Conditional) */}
//               {awaitingTotpCode && (
//                 <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
//                   <Label htmlFor="totpCode" className="text-sm font-medium text-gray-300">
//                     Verification Code
//                   </Label>
//                   <Input
//                     id="totpCode"
//                     type="text"
//                     placeholder="000000"
//                     autoComplete="one-time-code"
//                     maxLength={6}
//                     value={totpCode}
//                     onChange={(e) => setTotpCode(e.target.value.replace(/\D/g, ''))}
//                     autoFocus
//                     className="h-12 bg-[#0F0F23]/50 border-gray-700 focus:border-blue-500 focus:ring-blue-500/20 text-white placeholder:text-gray-500 rounded-sm transition-all duration-200 text-center tracking-widest font-mono text-lg"
//                   />
//                 </div>
//               )}

//               {/* Status Message */}
//               {status && (
//                 <div
//                   className={`text-sm text-center py-2 rounded-lg ${
//                     statusType === 'fail'
//                       ? 'text-red-400 bg-red-400/10'
//                       : statusType === 'ok'
//                       ? 'text-green-400 bg-green-400/10'
//                       : 'text-gray-400'
//                   }`}
//                 >
//                   {status}
//                 </div>
//               )}

//               {/* Login Button */}
//               <Button
//                 type="submit"
//                 className="w-full h-12 bg-gradient-to-r from-blue-600 via-blue-500 to-purple-600 hover:from-blue-500 hover:via-blue-400 hover:to-purple-500 text-white font-semibold rounded-lg shadow-lg shadow-blue-500/25 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
//                 disabled={busy || (awaitingTotpCode && !totpCode.trim())}
//               >
//                 {busy ? (
//                   <span className="flex items-center justify-center gap-2">
//                     <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
//                       <circle
//                         className="opacity-25"
//                         cx="12"
//                         cy="12"
//                         r="10"
//                         stroke="currentColor"
//                         strokeWidth="4"
//                       />
//                       <path
//                         className="opacity-75"
//                         fill="currentColor"
//                         d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
//                       />
//                     </svg>
//                     {awaitingTotpCode ? 'Verifying 2FA...' : 'Processing...'}
//                   </span>
//                 ) : (
//                   awaitingTotpCode ? 'Verify 2FA Code' : 'Login'
//                 )}
//               </Button>

//               {/* Back Button (for 2FA step) */}
//               {awaitingTotpCode && (
//                 <Button
//                   type="button"
//                   variant="outline"
//                   className="w-full h-10 border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white transition-all duration-200"
//                   onClick={() => {
//                     setAwaitingTotpCode(false);
//                     setShow2FAMessage(false);
//                     setTotpCode('');
//                   }}
//                 >
//                   ← Go Back
//                 </Button>
//               )}
//             </form>
//           </Card>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AuthSignIn;


