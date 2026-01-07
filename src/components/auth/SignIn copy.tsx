import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import logo from '../../assets/Sandbox-logo-2.png';

const SignIn: React.FC<{ onSuccess?: () => void }> = ({ onSuccess }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [status, setStatus] = useState<string>("");
  const [statusType, setStatusType] = useState<"ok"|"fail"|"">("");
  const [busy, setBusy] = useState(false);
  const [bootSequence, setBootSequence] = useState(false);

  useEffect(() => {
    setBootSequence(true);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("");
    setStatusType("");
    setBusy(true);
    if (!email.trim() || !password.trim()) {
      setTimeout(() => {
        setStatus("❌ ACCESS DENIED — Invalid credentials");
        setStatusType("fail");
        setBusy(false);
      }, 320);
      return;
    }
    setStatusType("ok");
    setStatus("🔐 Authenticating...");
    setTimeout(() => {
      setStatus(`✅ ACCESS GRANTED — Welcome, ${email.split('@')[0]}`);
      setStatusType("ok");
      setBusy(false);
      if(onSuccess) onSuccess();
      navigate('/dashboard', { replace: true });
    }, 700);
  };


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
        <div className={`w-full max-w-[26rem] transition-all duration-1000 ${bootSequence ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <Card className="w-full p-8 md:p-10 bg-[#1e1e1e]/95 backdrop-blur-xl border border-gray-800/50 rounded-xl shadow-2xl">
            {/* Logo and Header */}
            <div className="mb-8 text-center">
              <div className="flex justify-center mb-6">
                {/* <div className="w-16 h-16 flex items-center justify-center shadow-lg">
                  <img src={logo} alt=" Red Team Framework Logo " className="w-full h-full object-contain p-2" />
                </div> */}
              </div>
              <h1 className="text-xl font-bold text-white mb-2">Welcome to Red Team Framework</h1>
              <p className="text-gray-400 text-sm">Sign in to access your secure dashboard.</p>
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
                  onChange={e => setEmail(e.target.value)} 
                  className="h-10 bg-[#0F0F23]/50 border-gray-700 focus:border-blue-500 focus:ring-blue-500/20 text-white placeholder:text-gray-500 rounded-sm transition-all duration-200" 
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
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••••••"
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className="h-10 pr-12 bg-[#0F0F23]/50 border-gray-700 focus:border-blue-500 focus:ring-blue-500/20 text-white placeholder:text-gray-500 rounded-sm transition-all duration-200"
                    onKeyDown={e => e.key === 'Enter' && (e.currentTarget.form as HTMLFormElement)?.requestSubmit()}
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-gray-300 transition-colors focus:outline-none"
                    onClick={() => setShowPassword(v => !v)}
                  >
                    {showPassword ? (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {/* Status Message */}
              {status && (
                <div className={`text-sm text-center py-2 rounded-lg ${statusType === 'fail' ? 'text-red-400 bg-red-400/10' : statusType === 'ok' ? 'text-green-400 bg-green-400/10' : 'text-gray-400'}`}>
                  {status}
                </div>
              )}

              {/* Login Button */}
              <Button 
                type="submit" 
                className="w-full h-12 bg-gradient-to-r from-blue-600 via-blue-500 to-purple-600 hover:from-blue-500 hover:via-blue-400 hover:to-purple-500 text-white font-semibold rounded-lg shadow-lg shadow-blue-500/25 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100" 
                disabled={busy}
              >
                {busy ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Processing...
                  </span>
                ) : (
                  'Login'
                )}
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
