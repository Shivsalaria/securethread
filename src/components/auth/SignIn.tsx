import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import logo from '../../assets/Sandbox-logo-2.png';

const SignIn: React.FC<{ onSuccess?: () => void }> = ({ onSuccess }) => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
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
    if (!username.trim() || !password.trim()) {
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
      setStatus(`✅ ACCESS GRANTED — Welcome, ${username.length>14 ? username.slice(0,14)+"…" : username}`);
      setStatusType("ok");
      setBusy(false);
      if(onSuccess) onSuccess();
      navigate('/dashboard', { replace: true });
    }, 700);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-[#0E0F12] via-[#0A0B0E] to-[#050506] font-sans overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(224,59,59,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(224,59,59,0.03)_1px,transparent_1px)] bg-[size:80px_80px] [mask-image:radial-gradient(ellipse_100%_50%_at_50%_0%,#000_70%,transparent)]" />
      
      {/* Animated scanning line */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-red-600/30 to-transparent animate-scan" />
      </div>
      
      {/* Animated particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-red-600/40 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>
      
      {/* Glitch effect overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-0 hover:opacity-100 transition-opacity">
        <div className="absolute inset-0 bg-[url('/glitch.svg')] opacity-5 animate-pulse" />
      </div>


      <main className={`z-10 flex justify-center items-center w-full transition-all duration-1000 ${bootSequence ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
        <Card className="w-full max-w-md p-8 md:p-10 bg-gradient-to-b from-slate-900/90 to-black/90 border border-red-900/30 rounded-3xl shadow-2xl relative group backdrop-blur-xl overflow-hidden pointer-events-auto" role="region" aria-label="Login card">
          {/* Card glow effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-red-600/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
          
          {/* Corner accent lines */}
          <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-red-600/30 rounded-tl-3xl pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-red-600/30 rounded-br-3xl pointer-events-none" />
          
          {/* Header with enhanced branding */}
          <div className="flex items-center gap-4 mb-6 ">
            <div className="relative">
              <div className="rounded-xl bg-gradient-to-br from-[#8B1515] via-red-600 to-[#E03B3B] w-14 h-14 flex items-center justify-center text-white  font-black text-xl shadow-2xl select-none group-hover:scale-110 transition-transform duration-300">
                {/* <span className="drop-shadow-[0_0_8px_rgba(224,59,59,0.8)]">RTF</span> */}
                <img src={logo} alt="logo" className="w-full h-full object-contain" />
              </div>
              {/* Pulse effect */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#8B1515] to-[#E03B3B] animate-ping opacity-20" />
            </div>
            <div className="flex flex-col">
              <span className="text-white font-bold text-lg ">RED TEAM FRAMEWORK</span>
              <span className="text-xs text-red-400/70 mt-1">[SECURE ACCESS PROTOCOL]</span>
            </div>
          </div>
          
          {/* <div className="mb-6">
            <h1 className="text-2xl font-bold mb-1 text-white  tracking-tight">SIGN IN</h1>
            <p className="text-xs text-red-400/60 ">Operator authentication required</p>
          </div> */}
          
          <form autoComplete="off" noValidate onSubmit={handleSubmit} className="grid gap-4 mt-1">
            <div className="space-y-2">
              <Label htmlFor="username" className="text-sm font-semibold text-red-400/80 ">USERNAME</Label>
              <div className="relative">
                <Input 
                  id="username" 
                  type="text" 
                  placeholder="operator@rtf.sec" 
                  autoComplete="username" 
                  required 
                  value={username} 
                  onChange={e=>setUsername(e.target.value)} 
                  className="bg-slate-950/50 border-red-900/30 focus:border-red-600 focus:ring-red-600/20 text-white placeholder:text-slate-600 transition-all duration-200 hover:border-red-600/40" 
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-semibold text-red-400/80 ">PASSWORD</Label>
              <div className="flex items-center gap-1 relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••••••"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={e=>setPassword(e.target.value)}
                  className="pr-20 bg-slate-950/50 border-red-900/30 focus:border-red-600 focus:ring-red-600/20 text-white placeholder:text-slate-600 transition-all duration-200 hover:border-red-600/40"
                  onKeyDown={e=>e.key==='Enter' && (e.currentTarget.form as HTMLFormElement)?.requestSubmit()}
                />
                <button
                  type="button"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-red-500/70 hover:text-red-400 transition-colors focus:outline-none px-3 py-1 cursor-pointer z-10"
                  onClick={()=>setShowPassword(v=>!v)}
                  tabIndex={0}
                >
                  {showPassword ? 'HIDE' : 'SHOW'}
                </button>
              </div>
            </div>
            
            <div className="flex gap-3 items-center mt-4">
              <Button 
                type="submit" 
                className="flex-1 font-bold px-6 py-2.5 bg-gradient-to-r from-red-700 via-red-600 to-red-700 hover:from-red-600 hover:via-red-500 hover:to-red-600 text-white shadow-lg shadow-red-900/50 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] disabled:hover:scale-100 disabled:opacity-50 disabled:cursor-not-allowed relative z-10" 
                disabled={busy} 
                aria-busy={busy}
              >
                {busy ? (
                  <span className="flex items-center gap-2">
                    <span className="animate-spin">⏳</span>
                    PROCESSING...
                  </span>
                ) : (
                  '→ AUTHENTICATE'
                )}
              </Button>
              <div className={`text-xs  transition-all duration-300 ${status ? 'opacity-100' : 'opacity-0'} ${statusType==='fail' ? 'text-red-400' : statusType==='ok' ? 'text-green-400' : 'text-muted-foreground'}`} aria-live="polite">
                {status}
              </div>
            </div>
          </form>
          
          <div className="mt-6 pt-4 border-t border-red-900/20">
            <div className="flex items-center justify-between text-xs text-red-400/60 ">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                <span>SECURE CONNECTION ACTIVE</span>
              </div>
              <span>v2.0</span>
            </div>
            <p className="text-xs text-slate-600 mt-3 text-center ">
              ⚠️ NO PASSWORD RECOVERY — LOST CREDENTIALS = LOST ACCESS
            </p>
          </div>
          
          {/* Bottom decoration */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-red-600/50 to-transparent pointer-events-none" />
        </Card>
      </main>
    </div>
  );
};

export default SignIn;
