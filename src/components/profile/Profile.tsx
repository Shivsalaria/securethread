import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { User, Mail, Shield, Calendar, Building2, Key, Sparkles } from 'lucide-react';
import { useSelector } from 'react-redux';
import type { RootState } from '@/redux/store/store';
import Profile2FA from '../dashboard/teams/Profile2FA';

const Profile: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <div className="mx-auto  p-6 md:p-8 space-y-8">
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
          {/* Main Profile Card */}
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
                  {/* Name Section - Featured */}
                  <div className="relative overflow-hidden p-6 bg-gradient-to-br from-emerald-500/10 to-transparent rounded-xl border-2 border-emerald-500/30 shadow-lg">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl" />
                    <div className="relative">
                      <div className="flex items-center gap-3 mb-3">
                        <User className="w-5 h-5 text-emerald-400" />
                        <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400">Full Name</span>
                      </div>
                      <p className="text-3xl font-bold text-white">
                        {user.firstName} {user.lastName}
                      </p>
                    </div>
                  </div>

                  {/* Info Grid with Better Spacing */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="group p-5 bg-gradient-to-br from-slate-800/80 to-slate-900/80 rounded-xl border border-white/10 hover:border-emerald-400/40 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/10">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="p-1.5 rounded-lg bg-slate-700/50 group-hover:bg-emerald-500/20 transition-colors">
                          <Mail className="w-4 h-4 text-slate-400 group-hover:text-emerald-400 transition-colors" />
                        </div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 group-hover:text-emerald-400 transition-colors">Email</span>
                      </div>
                      <p className="text-base font-semibold text-white break-all">{user.email}</p>
                    </div>

                    <div className="group p-5 bg-gradient-to-br from-slate-800/80 to-slate-900/80 rounded-xl border border-white/10 hover:border-emerald-400/40 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/10">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="p-1.5 rounded-lg bg-slate-700/50 group-hover:bg-emerald-500/20 transition-colors">
                          <Shield className="w-4 h-4 text-slate-400 group-hover:text-emerald-400 transition-colors" />
                        </div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 group-hover:text-emerald-400 transition-colors">Role</span>
                      </div>
                      <Badge className={`${
                        user.role === 'ADMIN' || user.role === 'SUPER_ADMIN'
                          ? 'bg-gradient-to-r from-emerald-500/30 to-cyan-500/30 text-emerald-200 border-emerald-400/50 font-bold'
                          : 'bg-slate-700/50 text-slate-300 border-slate-600/50 font-bold'
                      } border-2 px-3 py-1 text-sm`}>
                        {user.role}
                      </Badge>
                    </div>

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

          {/* Quick Info Card - Enhanced */}
          <Card className="group border-2 border-cyan-500/20 bg-gradient-to-br from-slate-900/95 to-slate-800/95 shadow-2xl shadow-cyan-500/10 backdrop-blur-sm transition-all duration-300 hover:shadow-cyan-500/20 hover:border-cyan-400/40">
            <CardContent className="pt-8">
              <div className="text-center space-y-5">
                {/* Avatar with Gradient Ring */}
                <div className="relative inline-flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 via-cyan-500 to-blue-500 rounded-3xl blur-lg opacity-30 animate-pulse" />
                  <div className="relative w-24 h-24 rounded-3xl bg-gradient-to-br from-emerald-500/30 to-cyan-500/30 border-2 border-emerald-400/50 flex items-center justify-center text-3xl font-bold text-white shadow-lg shadow-emerald-500/20">
                    {user?.firstName?.[0]}{user?.lastName?.[0]}
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white mb-1">
                    {user?.firstName} {user?.lastName}
                  </h3>
                  <p className="text-sm text-slate-400 font-medium">{user?.email}</p>
                </div>

                <Badge className={`${
                  user?.role === 'ADMIN' || user?.role === 'SUPER_ADMIN'
                    ? 'bg-gradient-to-r from-emerald-500/30 to-cyan-500/30 text-emerald-200 border-emerald-400/50 font-bold'
                    : 'bg-slate-700/50 text-slate-300 border-slate-600/50 font-bold'
                } border-2 px-4 py-1.5 text-sm`}>
                  {user?.role}
                </Badge>
              </div>

              <div className="mt-8 space-y-3">
                <div className="p-4 bg-gradient-to-br from-emerald-500/10 to-transparent rounded-xl border border-emerald-500/30 shadow-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-slate-300">Account Status</span>
                    <Badge className="bg-gradient-to-r from-emerald-500/30 to-green-500/30 text-emerald-200 border-emerald-400/50 border-2 text-xs font-bold px-3 py-0.5">
                      Active
                    </Badge>
                  </div>
                </div>
                {user?.createdAt && (
                  <div className="p-4 bg-gradient-to-br from-slate-800/80 to-slate-900/80 rounded-xl border border-white/10">
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="w-4 h-4 text-cyan-400" />
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Member Since</span>
                    </div>
                    <p className="text-sm font-bold text-white">
                      {new Date(user.createdAt).toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      <Profile2FA />
    </div>
  );
};

export default Profile;

