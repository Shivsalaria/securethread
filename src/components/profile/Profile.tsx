import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { User, Mail, Shield, Calendar, Building2 } from 'lucide-react';
import { useSelector } from 'react-redux';
import type { RootState } from '@/redux/store/store';
import Profile2FA from '../dashboard/teams/Profile2FA';

const Profile: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth);

  return (
    <div className="bg-[#0f172a] text-slate-100">
      <div className="mx-auto p-2 md:p-2 lg:p-2 space-y-2 md:space-y-2 h-full">
        {/* Profile Card */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
          {/* Profile Info Card */}
          <Card className="lg:col-span-2 border border-slate-700/70 shadow-xl hover:shadow-2xl transition-all duration-300 bg-[#1d1d26] overflow-hidden backdrop-blur-sm">
            <CardHeader className="border-b border-slate-700/70 bg-slate-900/60 pb-4 md:pb-6">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-indigo-500/30 rounded-lg border border-indigo-500/30">
                  <User className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                  <CardTitle className="text-lg md:text-xl font-bold text-slate-50">Profile Information</CardTitle>
                  <CardDescription className="text-xs md:text-sm text-slate-300">Your personal account details</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-4 md:p-6 lg:p-8">
              {user ? (
                <div className="space-y-4 md:space-y-6">
                  <div className="p-4 md:p-5 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-xl border border-indigo-500/30 shadow-lg">
                    <div className="flex items-center gap-3 mb-2">
                      <User className="w-4 h-4 md:w-5 md:h-5 text-indigo-400" />
                      <span className="text-xs font-bold text-indigo-300 uppercase tracking-widest">
                        Full Name
                      </span>
                    </div>
                    <p className="text-xl md:text-2xl font-bold text-slate-50">
                      {user.firstName} {user.lastName}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                    <div className="p-4 md:p-5 bg-slate-800/60 rounded-xl hover:bg-slate-800/80 transition-colors border border-slate-700/70 shadow-md">
                      <div className="flex items-center gap-3 mb-2">
                        <Mail className="w-4 h-4 md:w-5 md:h-5 text-blue-400" />
                        <span className="text-xs font-bold text-slate-300 uppercase tracking-widest">
                          Email Address
                        </span>
                      </div>
                      <p className="text-sm md:text-base font-medium text-slate-100">{user.email}</p>
                    </div>

                    <div className="p-4 md:p-5 bg-slate-800/60 rounded-xl hover:bg-slate-800/80 transition-colors border border-slate-700/70 shadow-md">
                      <div className="flex items-center gap-3 mb-2">
                        <Shield className="w-4 h-4 md:w-5 md:h-5 text-purple-400" />
                        <span className="text-xs font-bold text-slate-300 uppercase tracking-widest">
                          Role
                        </span>
                      </div>
                      <Badge className={`mt-1 ${
                        user.role === 'ADMIN' || user.role === 'SUPER_ADMIN'
                          ? 'bg-purple-600/90 hover:bg-purple-600 border-purple-500/50'
                          : 'bg-slate-600/90 hover:bg-slate-600 border-slate-500/50'
                      } text-white border font-semibold`}>
                        {user.role}
                      </Badge>
                    </div>

                    {user.organizationId && (
                      <div className="p-4 md:p-5 bg-slate-800/60 rounded-xl hover:bg-slate-800/80 transition-colors border border-slate-700/70 shadow-md">
                        <div className="flex items-center gap-3 mb-2">
                          <Building2 className="w-4 h-4 md:w-5 md:h-5 text-green-400" />
                          <span className="text-xs font-bold text-slate-300 uppercase tracking-widest">
                            Organization ID
                          </span>
                        </div>
                        <p className="text-sm md:text-base font-medium text-slate-100 font-mono">
                          {user.organizationId}
                        </p>
                      </div>
                    )}

                    {user.licenseId && (
                      <div className="p-4 md:p-5 bg-slate-800/60 rounded-xl hover:bg-slate-800/80 transition-colors border border-slate-700/70 shadow-md">
                        <div className="flex items-center gap-3 mb-2">
                          <Shield className="w-4 h-4 md:w-5 md:h-5 text-amber-400" />
                          <span className="text-xs font-bold text-slate-300 uppercase tracking-widest">
                            License ID
                          </span>
                        </div>
                        <p className="text-sm md:text-base font-medium text-slate-100 font-mono">
                          {user.licenseId}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-slate-800/50 border border-slate-700/50 mb-3">
                    <User className="w-6 h-6 text-slate-400" />
                  </div>
                  <p className="text-slate-400 font-medium">No user information available</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quick Stats Card */}
          <Card className="border border-slate-700/70 shadow-xl hover:shadow-2xl transition-all duration-300 bg-[#1d1d26] overflow-hidden backdrop-blur-sm">
            <CardHeader className="border-b border-slate-700/70 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 pb-4 md:pb-6">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white font-bold text-2xl md:text-3xl shadow-lg mb-3 md:mb-4 border border-indigo-500/30">
                  {user?.firstName?.[0]}{user?.lastName?.[0]}
                </div>
                <h3 className="text-lg md:text-xl font-bold text-slate-50">
                  {user?.firstName} {user?.lastName}
                </h3>
                <p className="text-xs md:text-sm text-slate-300 mt-1">{user?.email}</p>
                <Badge className={`mt-3 ${
                  user?.role === 'ADMIN' || user?.role === 'SUPER_ADMIN'
                    ? 'bg-purple-600/90 hover:bg-purple-600 border-purple-500/50'
                    : 'bg-slate-600/90 hover:bg-slate-600 border-slate-500/50'
                } text-white border font-semibold`}>
                  {user?.role}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="p-4 md:p-6">
              <div className="space-y-3">
                <div className="p-3 bg-slate-800/50 rounded-lg border border-slate-700/50">
                  <div className="flex items-center justify-between">
                    <span className="text-xs md:text-sm text-slate-400">Account Status</span>
                    <Badge className="bg-green-500/30 text-green-300 border-green-500/50 text-xs">
                      Active
                    </Badge>
                  </div>
                </div>
                {user?.createdAt && (
                  <div className="p-3 bg-slate-800/50 rounded-lg border border-slate-700/50">
                    <div className="flex items-center gap-2 mb-1">
                      <Calendar className="w-3 h-3 md:w-4 md:h-4 text-slate-400" />
                      <span className="text-xs md:text-sm text-slate-400">Member Since</span>
                    </div>
                    <p className="text-xs md:text-sm font-medium text-slate-200">
                      {new Date(user.createdAt).toLocaleDateString()}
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

