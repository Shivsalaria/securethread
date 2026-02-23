import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState, AppDispatch } from '@/redux/store/store';
import { updateUserProfile, healthCheck } from '@/modules/auth/redux/asyncthunk/auth';
import { setApiBaseUrl } from '@/redux/services/ApiPath';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { User, Shield, Calendar, Building2, Key, Sparkles, Globe, Loader2, CheckCircle2 } from 'lucide-react';
import Profile2FA from './Profile2FA';

const Profile: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);

  const [hostEndpoint, setHostEndpoint] = useState(() => {
    if (user?.hostEndpoint?.trim()) return user.hostEndpoint;
    return 'none';
  });
  const [isUpdatingHost, setIsUpdatingHost] = useState(false);

  useEffect(() => {
    if (user?.hostEndpoint?.trim()) {
      setHostEndpoint(user.hostEndpoint);
      setApiBaseUrl(user.hostEndpoint);
    }
  }, [user]);

  const handleVerifyAndUpdateHost = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsUpdatingHost(true);
    try {
      const hostEndpointToSave =
        !hostEndpoint || hostEndpoint === 'none'
          ? undefined
          : hostEndpoint.replace(/\/api\/v1\/?$/, '').replace(/\/+$/, '').trim();

      if (!hostEndpointToSave) {
        setIsUpdatingHost(false);
        return;
      }

      // Step 1: Hit healthCheck API first
      const healthUrl = hostEndpointToSave.trim().replace(/\/+$/, '') + '/health';
      await dispatch(healthCheck(healthUrl)).unwrap();

      // Step 2: If health check returns 200, dispatch updateUserProfile with entered input
      setApiBaseUrl(hostEndpointToSave);
      await dispatch(updateUserProfile({ hostEndpoint: hostEndpointToSave })).unwrap();
    } catch (error) {
      console.error('Failed to verify/update host URL:', error);
    } finally {
      setIsUpdatingHost(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <div className="mx-auto p-6 md:p-8 space-y-8">
        {/* Header Section with Gradient */}
        <div className="relative overflow-hidden rounded-2xl border border-emerald-500/20 bg-gradient-to-r from-emerald-500/10 via-cyan-500/10 to-blue-500/10 p-6 backdrop-blur-sm">
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-transparent" />
          <div className="relative flex items-center gap-4">
            <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 border border-emerald-400/30 shadow-lg shadow-emerald-500/20">
              <User className="w-8 h-8 text-emerald-300" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h1 className="text-3xl font-bold text-white">Profile Settings</h1>
                <Sparkles className="w-5 h-5 text-emerald-400" />
              </div>
              <p className="text-slate-300 font-medium">Manage your account information and security preferences</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Main Profile Card - Merged with Quick Info */}
          <Card className="xl:col-span-2 group border-2 border-emerald-500/20 bg-gradient-to-br from-slate-900/95 to-slate-800/95 shadow-2xl shadow-emerald-500/10 backdrop-blur-sm transition-all duration-300 hover:shadow-emerald-500/20 hover:border-emerald-400/40">
            <CardHeader className="pb-6 border-b border-white/10">
              <CardTitle className="flex items-center gap-3 text-xl font-bold text-white">
                <div className="p-2 rounded-lg bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 border border-emerald-400/30">
                  <Shield className="w-5 h-5 text-emerald-300" />
                </div>
                Account Information
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              {user ? (
                <>
                  {/* Avatar + Name + Status + Member Since - merged from right card */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 p-6 bg-gradient-to-br from-emerald-500/10 to-transparent rounded-xl border-2 border-emerald-500/30 shadow-lg">
                    <div className="relative inline-flex items-center justify-center shrink-0">
                      <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 via-cyan-500 to-blue-500 rounded-3xl blur-lg opacity-30 animate-pulse" />
                      <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-500/30 to-cyan-500/30 border-2 border-emerald-400/50 flex items-center justify-center text-2xl font-bold text-white shadow-lg shadow-emerald-500/20">
                        {user.firstName?.[0]}{user.lastName?.[0]}
                      </div>
                    </div>
                    <div className="flex-1 space-y-3">
                      <div>
                        <p className="text-2xl font-bold text-white">
                          {user.firstName} {user.lastName}
                        </p>
                        <p className="text-sm text-slate-400 font-medium">{user.email}</p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <Badge className={`${
                          user.role === 'ADMIN' || user.role === 'SUPER_ADMIN'
                            ? 'bg-gradient-to-r from-emerald-500/30 to-cyan-500/30 text-emerald-200 border-emerald-400/50 font-bold'
                            : 'bg-slate-700/50 text-slate-300 border-slate-600/50 font-bold'
                        } border-2 px-3 py-0.5 text-sm`}>
                          {user.role}
                        </Badge>
                        <Badge className="bg-gradient-to-r from-emerald-500/30 to-green-500/30 text-emerald-200 border-emerald-400/50 border-2 text-xs font-bold px-3 py-0.5">
                          Active
                        </Badge>
                        {user.createdAt && (
                          <span className="flex items-center gap-1.5 text-sm text-slate-400">
                            <Calendar className="w-4 h-4 text-cyan-400" />
                            Member since {new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Info Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {user.organizationId && (
                      <div className="group p-5 bg-gradient-to-br from-slate-800/80 to-slate-900/80 rounded-xl border border-white/10 hover:border-emerald-400/40 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/10">
                        <div className="flex items-center gap-2 mb-3">
                          <div className="p-1.5 rounded-lg bg-slate-700/50 group-hover:bg-emerald-500/20 transition-colors">
                            <Building2 className="w-4 h-4 text-slate-400 group-hover:text-emerald-400 transition-colors" />
                          </div>
                          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 group-hover:text-emerald-400 transition-colors">Organization</span>
                        </div>
                        <p className="text-sm font-mono font-semibold text-white truncate">
                          {user.organizationId}
                        </p>
                      </div>
                    )}

                    {user.licenseId && (
                      <div className="group p-5 bg-gradient-to-br from-slate-800/80 to-slate-900/80 rounded-xl border border-white/10 hover:border-emerald-400/40 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/10">
                        <div className="flex items-center gap-2 mb-3">
                          <div className="p-1.5 rounded-lg bg-slate-700/50 group-hover:bg-emerald-500/20 transition-colors">
                            <Key className="w-4 h-4 text-slate-400 group-hover:text-emerald-400 transition-colors" />
                          </div>
                          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 group-hover:text-emerald-400 transition-colors">License</span>
                        </div>
                        <p className="text-sm font-mono font-semibold text-white truncate">
                          {user.licenseId}
                        </p>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <div className="text-center py-16">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-800/50 border-2 border-white/10 mb-4">
                    <User className="w-8 h-8 text-slate-500" />
                  </div>
                  <p className="text-slate-400 text-base font-medium">No user information available</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Host Information Card */}
          <Card className="group border-2 border-cyan-500/20 bg-gradient-to-br from-slate-900/95 to-slate-800/95 shadow-2xl shadow-cyan-500/10 backdrop-blur-sm transition-all duration-300 hover:shadow-cyan-500/20 hover:border-cyan-400/40">
            <CardHeader className="pb-6 border-b border-white/10">
              <CardTitle className="flex items-center gap-3 text-xl font-bold text-white">
                <div className="p-2 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-400/30">
                  <Globe className="w-5 h-5 text-cyan-300" />
                </div>
                Host Information
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <form onSubmit={handleVerifyAndUpdateHost} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="hostEndpoint" className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                    <Globe className="w-4 h-4" />
                    Host URL
                  </Label>
                  <Input
                    id="hostEndpoint"
                    value={hostEndpoint === 'none' ? '' : hostEndpoint}
                    onChange={(e) => setHostEndpoint(e.target.value.trim() || 'none')}
                    placeholder="https://localhost:4000"
                    disabled={isUpdatingHost}
                    className="h-11 bg-slate-800/60 border-2 border-white/10 text-white placeholder:text-slate-500 focus:border-cyan-500/50 focus:ring-2 focus:ring-cyan-500/20 transition-all text-base font-medium"
                  />
                  <p className="text-xs text-slate-400 font-medium">Enter your API server base URL (e.g. https://localhost:4000)</p>
                </div>
                <Button
                  type="submit"
                  disabled={isUpdatingHost}
                  className="w-full h-12 bg-gradient-to-r from-cyan-500/30 to-blue-500/30 hover:from-cyan-500/40 hover:to-blue-500/40 text-white border-2 border-cyan-500/40 hover:border-cyan-400/60 font-bold text-base shadow-lg shadow-cyan-500/20 transition-all"
                >
                  {isUpdatingHost ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="mr-2 h-5 w-5" />
                      Verify Endpoint Host
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
      <Profile2FA />
    </div>
  );
};

export default Profile;
