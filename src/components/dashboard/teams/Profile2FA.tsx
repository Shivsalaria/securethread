import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '@/redux/store/store';
import { updateUserProfile, changePassword, setup2FA, verify2FA, disable2FA, regenerateBackupCodes } from '@/modules/auth/redux/asyncthunk/auth';
import { setApiBaseUrl } from '@/redux/services/ApiPath';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Loader2, Shield, ShieldCheck, RefreshCw, Key, User, Lock, CheckCircle2, AlertCircle, Globe } from 'lucide-react';

export default function Profile2FA() {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);

  // Profile form state
  const [firstName, setFirstName] = useState(user?.firstName || '');
  const [lastName, setLastName] = useState(user?.lastName || '');
  const [hostEndpoint, setHostEndpoint] = useState(() => {
    if (user?.hostEndpoint?.trim()) return user.hostEndpoint;
    return 'none';
  });
  const [isUpdatingProfile, setIsUpdatingProfile] = useState(false);

  // Change password modal state
  const [showChangePasswordModal, setShowChangePasswordModal] = useState(false);
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [isChangingPassword, setIsChangingPassword] = useState(false);

  // 2FA Setup modal state
  const [show2FASetupModal, setShow2FASetupModal] = useState(false);
  const [qrCodeUrl, setQrCodeUrl] = useState('');
  const [secret, setSecret] = useState('');
  const [backupCodes, setBackupCodes] = useState<string[]>([]);
  const [verifyCode, setVerifyCode] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  // 2FA Disable modal state
  const [showDisable2FAModal, setShowDisable2FAModal] = useState(false);
  const [disableCode, setDisableCode] = useState('');
  const [isDisabling, setIsDisabling] = useState(false);

  // 2FA Regenerate backup codes modal state
  const [showRegenerateModal, setShowRegenerateModal] = useState(false);
  const [regenerateCode, setRegenerateCode] = useState('');
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [newBackupCodes, setNewBackupCodes] = useState<string[]>([]);

  // Progress states for all operations
  const [profileProgress, setProfileProgress] = useState(0);
  const [passwordProgress, setPasswordProgress] = useState(0);
  const [setup2FAProgress, setSetup2FAProgress] = useState(0);
  const [verify2FAProgress, setVerify2FAProgress] = useState(0);
  const [disable2FAProgress, setDisable2FAProgress] = useState(0);
  const [regenerateProgress, setRegenerateProgress] = useState(0);

  useEffect(() => {
    if (user) {
      setFirstName(user.firstName);
      setLastName(user.lastName);
      setHostEndpoint(user.hostEndpoint?.trim() || 'none');
      if (user.hostEndpoint?.trim()) {
        setApiBaseUrl(user.hostEndpoint);
      }
    }
  }, [user]);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsUpdatingProfile(true);
    setProfileProgress(0);
    const progressInterval = setInterval(() => {
      setProfileProgress((prev) => Math.min(prev + 10, 90));
    }, 100);
    try {
      // Save base URL only (e.g. https://localhost:4000) - /api/v1 is in ApiPath
      const hostEndpointToSave =
        !hostEndpoint || hostEndpoint === 'none'
          ? undefined
          : hostEndpoint.replace(/\/api\/v1\/?$/, '').replace(/\/+$/, '').trim();

      if (hostEndpointToSave) setApiBaseUrl(hostEndpointToSave);

      await dispatch(updateUserProfile({ firstName, lastName, hostEndpoint: hostEndpointToSave })).unwrap();
      setProfileProgress(100);
      setTimeout(() => setProfileProgress(0), 500);
    } catch (error) {
      console.error('Failed to update profile:', error);
      setProfileProgress(0);
    } finally {
      clearInterval(progressInterval);
      setIsUpdatingProfile(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsChangingPassword(true);
    setPasswordProgress(0);
    const progressInterval = setInterval(() => {
      setPasswordProgress((prev) => Math.min(prev + 10, 90));
    }, 100);
    try {
      await dispatch(changePassword({ oldPassword, newPassword })).unwrap();
      setPasswordProgress(100);
      setTimeout(() => {
        setShowChangePasswordModal(false);
        setOldPassword('');
        setNewPassword('');
        setPasswordProgress(0);
      }, 500);
    } catch (error) {
      console.error('Failed to change password:', error);
      setPasswordProgress(0);
    } finally {
      clearInterval(progressInterval);
      setIsChangingPassword(false);
    }
  };

  const handleSetup2FA = async () => {
    setSetup2FAProgress(0);
    const progressInterval = setInterval(() => {
      setSetup2FAProgress((prev) => Math.min(prev + 15, 90));
    }, 150);
    try {
      const response = await dispatch(setup2FA()).unwrap();
      setSetup2FAProgress(100);
      setTimeout(() => {
        setQrCodeUrl(response.qrCodeUrl);
        setSecret(response.secret);
        setBackupCodes(response.backupCodes);
        setShow2FASetupModal(true);
        setSetup2FAProgress(0);
      }, 300);
    } catch (error) {
      console.error('Failed to setup 2FA:', error);
      setSetup2FAProgress(0);
    } finally {
      clearInterval(progressInterval);
    }
  };

  const handleVerify2FA = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsVerifying(true);
    setVerify2FAProgress(0);
    const progressInterval = setInterval(() => {
      setVerify2FAProgress((prev) => Math.min(prev + 15, 90));
    }, 150);
    try {
      await dispatch(verify2FA(verifyCode)).unwrap();
      setVerify2FAProgress(100);
      setTimeout(() => {
        setShow2FASetupModal(false);
        setVerifyCode('');
        setQrCodeUrl('');
        setSecret('');
        setBackupCodes([]);
        setVerify2FAProgress(0);
      }, 500);
    } catch (error) {
      console.error('Failed to verify 2FA:', error);
      setVerify2FAProgress(0);
    } finally {
      clearInterval(progressInterval);
      setIsVerifying(false);
    }
  };

  const handleDisable2FA = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsDisabling(true);
    setDisable2FAProgress(0);
    const progressInterval = setInterval(() => {
      setDisable2FAProgress((prev) => Math.min(prev + 15, 90));
    }, 150);
    try {
      await dispatch(disable2FA(disableCode)).unwrap();
      setDisable2FAProgress(100);
      setTimeout(() => {
        setShowDisable2FAModal(false);
        setDisableCode('');
        setDisable2FAProgress(0);
      }, 500);
    } catch (error) {
      console.error('Failed to disable 2FA:', error);
      setDisable2FAProgress(0);
    } finally {
      clearInterval(progressInterval);
      setIsDisabling(false);
    }
  };

  const handleRegenerateBackupCodes = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsRegenerating(true);
    setRegenerateProgress(0);
    const progressInterval = setInterval(() => {
      setRegenerateProgress((prev) => Math.min(prev + 15, 90));
    }, 150);
    try {
      const response = await dispatch(regenerateBackupCodes(regenerateCode)).unwrap();
      setRegenerateProgress(100);
      setTimeout(() => {
        setNewBackupCodes(response.backupCodes);
        setRegenerateCode('');
        setRegenerateProgress(0);
      }, 300);
    } catch (error) {
      console.error('Failed to regenerate backup codes:', error);
      setRegenerateProgress(0);
    } finally {
      clearInterval(progressInterval);
      setIsRegenerating(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <div className="mx-auto  p-6 md:p-8 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profile Details Card */}
        <Card className="group border-2 border-blue-500/20 bg-gradient-to-br from-slate-900/95 to-slate-800/95 shadow-2xl shadow-blue-500/10 backdrop-blur-sm transition-all duration-300 hover:shadow-blue-500/20 hover:border-blue-400/40">
          <CardHeader className="pb-6 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border-2 border-blue-400/30 shadow-lg shadow-blue-500/20">
                <User className="w-6 h-6 text-blue-300" />
              </div>
              <div>
                <CardTitle className="text-lg font-bold text-white">
                  Profile Details
                </CardTitle>
                <CardDescription className="text-sm text-slate-400 font-medium">Update your personal information</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="relative pt-6">
            {isUpdatingProfile && (
              <div className="absolute top-0 left-0 right-0 z-10 rounded-t-lg overflow-hidden">
                <Progress 
                  value={profileProgress} 
                  className="h-1.5 bg-slate-800/50 [&>div]:bg-gradient-to-r [&>div]:from-blue-500 [&>div]:to-cyan-500"
                />
              </div>
            )}
            <form onSubmit={handleUpdateProfile} className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName" className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                    First Name
                  </Label>
                  <Input
                    id="firstName"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Enter first name"
                    className="h-11 bg-slate-800/60 border-2 border-white/10 text-white placeholder:text-slate-500 focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all text-base font-medium"
                    disabled={isUpdatingProfile}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName" className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                    Last Name
                  </Label>
                  <Input
                    id="lastName"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Enter last name"
                    className="h-11 bg-slate-800/60 border-2 border-white/10 text-white placeholder:text-slate-500 focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all text-base font-medium"
                    disabled={isUpdatingProfile}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-semibold text-slate-300">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={user?.email || ''}
                  disabled
                  className="h-11 bg-slate-900/40 border-2 border-white/5 text-slate-400 cursor-not-allowed text-base font-medium"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="hostEndpoint" className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                  <Globe className="w-4 h-4" />
                  Host URL
                </Label>
                <Input
                  value={hostEndpoint === 'none' ? '' : hostEndpoint}
                  onChange={(e) => setHostEndpoint(e.target.value.trim() || 'none')}
                  placeholder="https://localhost:4000"
                  disabled={isUpdatingProfile}
                  className="h-11 bg-slate-800/60 border-2 border-white/10 text-white placeholder:text-slate-500 focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all text-base font-medium"
                />
                <p className="text-xs text-slate-400 font-medium">Enter your API server base URL (e.g. https://localhost:4000)</p>
              </div>

              <Separator className="bg-white/10" />

              <div className="flex flex-col sm:flex-row gap-3">
                <Button 
                  type="submit" 
                  disabled={isUpdatingProfile}
                  className="flex-1 h-12 bg-gradient-to-r from-emerald-500/30 to-green-500/30 hover:from-emerald-500/40 hover:to-green-500/40 text-white border-2 border-emerald-500/40 hover:border-emerald-400/60 font-bold text-base shadow-lg shadow-emerald-500/20 transition-all"
                >
                  {isUpdatingProfile ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Updating...
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="mr-2 h-5 w-5" />
                      Update Profile
                    </>
                  )}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowChangePasswordModal(true)}
                  className="h-12 border-2 border-white/20 text-slate-200 hover:bg-slate-800/70 hover:border-white/30 font-semibold text-base transition-all"
                >
                  <Lock className="mr-2 h-5 w-5" />
                  Change Password
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* 2FA Settings Card */}
        <Card className="group border-2 border-purple-500/20 bg-gradient-to-br from-slate-900/95 to-slate-800/95 shadow-2xl shadow-purple-500/10 backdrop-blur-sm transition-all duration-300 hover:shadow-purple-500/20 hover:border-purple-400/40">
          <CardHeader className="pb-6 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 border-2 border-purple-400/30 shadow-lg shadow-purple-500/20">
                <Shield className="w-6 h-6 text-purple-300" />
              </div>
              <div>
                <CardTitle className="text-lg font-bold text-white">
                  Two-Factor Authentication
                </CardTitle>
                <CardDescription className="text-sm text-slate-400 font-medium">Add an extra layer of security</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="relative pt-6">
            {(setup2FAProgress > 0 || verify2FAProgress > 0 || disable2FAProgress > 0 || regenerateProgress > 0) && (
              <div className="absolute top-0 left-0 right-0 z-10 rounded-t-lg overflow-hidden">
                <Progress 
                  value={setup2FAProgress || verify2FAProgress || disable2FAProgress || regenerateProgress} 
                  className="h-1.5 bg-slate-800/50 [&>div]:bg-gradient-to-r [&>div]:from-purple-500 [&>div]:to-pink-500"
                />
              </div>
            )}
            {user?.twoFactorEnabled ? (
              <div className="space-y-5">
                <div className="relative overflow-hidden flex items-center gap-4 p-6 bg-gradient-to-br from-emerald-500/15 to-green-500/10 rounded-xl border-2 border-emerald-500/40 shadow-lg">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl" />
                  <div className="relative p-3 bg-gradient-to-br from-emerald-500/30 to-green-500/30 rounded-xl border-2 border-emerald-400/50 shadow-lg shadow-emerald-500/20">
                    <ShieldCheck className="w-7 h-7 text-emerald-200" />
                  </div>
                  <div className="relative flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-bold text-white text-lg">2FA Enabled</h4>
                      <Badge className="bg-gradient-to-r from-emerald-500/40 to-green-500/40 text-emerald-100 border-2 border-emerald-400/60 text-xs font-bold px-2.5 py-0.5">
                        Active
                      </Badge>
                    </div>
                    <p className="text-sm text-emerald-200/90 font-medium">Your account is protected with 2FA</p>
                  </div>
                </div>

                <Separator className="bg-white/10" />

                <div className="space-y-3">
                  <Button
                    variant="outline"
                    className="w-full h-12 justify-between border-2 border-white/20 text-white hover:bg-slate-800/70 hover:border-cyan-400/40 font-semibold text-base transition-all"
                    onClick={() => setShowRegenerateModal(true)}
                    disabled={isRegenerating || regenerateProgress > 0}
                  >
                    <span className="flex items-center gap-2">
                      <RefreshCw className={`w-5 h-5 ${isRegenerating ? 'animate-spin' : ''}`} />
                      Regenerate Backup Codes
                    </span>
                    <Key className="w-5 h-5 opacity-70" />
                  </Button>

                  <Button
                    variant="destructive"
                    className="w-full h-12 bg-gradient-to-r from-red-500/30 to-rose-500/30 hover:from-red-500/40 hover:to-rose-500/40 text-white border-2 border-red-500/40 hover:border-red-400/60 font-bold text-base shadow-lg shadow-red-500/20 transition-all"
                    onClick={() => setShowDisable2FAModal(true)}
                    disabled={isDisabling || disable2FAProgress > 0}
                  >
                    {isDisabling ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Disabling...
                      </>
                    ) : (
                      <>
                        <AlertCircle className="mr-2 h-5 w-5" />
                        Disable 2FA
                      </>
                    )}
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="flex items-center gap-4 p-6 bg-slate-800/50 rounded-xl border-2 border-white/10">
                  <div className="p-3 bg-slate-700/50 rounded-xl border-2 border-white/10">
                    <Shield className="w-7 h-7 text-slate-400" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-bold text-white text-lg">2FA Disabled</h4>
                      <Badge variant="outline" className="text-xs border-2 border-white/20 text-slate-400 font-bold px-2.5 py-0.5">
                        Inactive
                      </Badge>
                    </div>
                    <p className="text-sm text-slate-400 font-medium">Add extra security to your account</p>
                  </div>
                </div>

                <Separator className="bg-white/10" />

                <Button
                  className="w-full h-12 bg-gradient-to-r from-emerald-500/30 to-cyan-500/30 hover:from-emerald-500/40 hover:to-cyan-500/40 text-white border-2 border-emerald-500/40 hover:border-emerald-400/60 font-bold text-base shadow-lg shadow-emerald-500/20 transition-all"
                  onClick={handleSetup2FA}
                  disabled={setup2FAProgress > 0}
                >
                  {setup2FAProgress > 0 ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Setting up 2FA...
                    </>
                  ) : (
                    <>
                      <Key className="mr-2 h-5 w-5" />
                      Setup Two-Factor Authentication
                    </>
                  )}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Change Password Modal */}
      <AlertDialog open={showChangePasswordModal} onOpenChange={setShowChangePasswordModal}>
        <AlertDialogContent className="bg-gradient-to-br from-slate-900 to-slate-800 border-2 border-white/20 shadow-2xl max-w-md">
          <AlertDialogHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-3 rounded-xl bg-gradient-to-br from-orange-500/20 to-red-500/20 border-2 border-orange-400/30 shadow-lg shadow-orange-500/20">
                <Lock className="w-6 h-6 text-orange-300" />
              </div>
              <AlertDialogTitle className="text-xl font-bold text-white">Change Password</AlertDialogTitle>
            </div>
            <AlertDialogDescription className="text-sm text-slate-300 font-medium">
              Enter your current password and choose a new one
            </AlertDialogDescription>
          </AlertDialogHeader>
          {isChangingPassword && passwordProgress > 0 && (
            <div className="mb-4">
              <Progress 
                value={passwordProgress} 
                className="h-1.5 bg-slate-800/50 [&>div]:bg-gradient-to-r [&>div]:from-orange-500 [&>div]:to-red-500"
              />
              <p className="text-sm text-slate-300 mt-2 text-center font-medium">Updating password...</p>
            </div>
          )}
          <form onSubmit={handleChangePassword}>
            <div className="space-y-5 py-4">
              <div className="space-y-2">
                <Label htmlFor="oldPassword" className="text-sm font-semibold text-slate-300">Current Password</Label>
                <Input
                  id="oldPassword"
                  type="password"
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  disabled={isChangingPassword}
                  className="h-11 bg-slate-800/60 border-2 border-white/10 text-white placeholder:text-slate-500 focus:border-orange-500/50 focus:ring-2 focus:ring-orange-500/20 text-base font-medium"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="newPassword" className="text-sm font-semibold text-slate-300">New Password</Label>
                <Input
                  id="newPassword"
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  disabled={isChangingPassword}
                  className="h-11 bg-slate-800/60 border-2 border-white/10 text-white placeholder:text-slate-500 focus:border-orange-500/50 focus:ring-2 focus:ring-orange-500/20 text-base font-medium"
                />
              </div>
            </div>
            <AlertDialogFooter className="gap-2">
              <AlertDialogCancel type="button" className="h-11 border-2 border-white/20 text-slate-200 hover:bg-slate-800/70 font-semibold">Cancel</AlertDialogCancel>
              <Button 
                type="submit" 
                disabled={isChangingPassword}
                className="h-11 bg-gradient-to-r from-emerald-500/30 to-green-500/30 hover:from-emerald-500/40 hover:to-green-500/40 text-white border-2 border-emerald-500/40 hover:border-emerald-400/60 font-bold shadow-lg shadow-emerald-500/20"
              >
                {isChangingPassword ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Updating...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="mr-2 h-5 w-5" />
                    Update Password
                  </>
                )}
              </Button>
            </AlertDialogFooter>
          </form>
        </AlertDialogContent>
      </AlertDialog>

      {/* 2FA Setup Modal */}
      <AlertDialog open={show2FASetupModal} onOpenChange={setShow2FASetupModal}>
        <AlertDialogContent className="max-w-2xl bg-gradient-to-br from-slate-900 to-slate-800 border-2 border-white/20 shadow-2xl">
          <AlertDialogHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 border-2 border-emerald-400/30 shadow-lg shadow-emerald-500/20">
                <Shield className="w-6 h-6 text-emerald-300" />
              </div>
              <AlertDialogTitle className="text-xl font-bold text-white">Setup 2FA</AlertDialogTitle>
            </div>
            <AlertDialogDescription className="text-sm text-slate-300 font-medium">
              Scan the QR code with your authenticator app
            </AlertDialogDescription>
          </AlertDialogHeader>
          {isVerifying && verify2FAProgress > 0 && (
            <div className="mb-4">
              <Progress 
                value={verify2FAProgress} 
                className="h-1.5 bg-slate-800/50 [&>div]:bg-gradient-to-r [&>div]:from-emerald-500 [&>div]:to-cyan-500"
              />
              <p className="text-sm text-slate-300 mt-2 text-center font-medium">Verifying code...</p>
            </div>
          )}
          <div className="space-y-6 py-4">
            {qrCodeUrl && (
              <div className="text-center space-y-4">
                <div className="inline-block p-5 bg-white rounded-2xl border-2 border-emerald-500/30 shadow-2xl shadow-emerald-500/20">
                  <img src={qrCodeUrl} alt="2FA QR Code" className="w-56 h-56" />
                </div>
                <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 p-4 rounded-xl border-2 border-white/10">
                  <p className="text-sm font-semibold text-slate-300 mb-2">Manual Entry Key:</p>
                  <p className="text-sm text-white font-mono font-bold select-all break-all bg-slate-900/50 p-3 rounded-lg">{secret}</p>
                </div>
              </div>
            )}

            <form onSubmit={handleVerify2FA} className="space-y-5">
              <div className="space-y-3">
                <Label htmlFor="verifyCode" className="text-sm font-semibold text-slate-300 text-center block">Verify Code</Label>
                <Input
                  id="verifyCode"
                  type="text"
                  value={verifyCode}
                  onChange={(e) => setVerifyCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="000000"
                  maxLength={6}
                  disabled={isVerifying}
                  className="h-16 text-center text-3xl tracking-[0.5em] font-mono font-bold bg-slate-800/60 border-2 border-white/20 text-white placeholder:text-slate-600 focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/20"
                  required
                />
                <p className="text-sm text-slate-400 text-center font-medium">Enter the 6-digit code from your authenticator app</p>
              </div>

              {backupCodes.length > 0 && (
                <div className="bg-gradient-to-br from-amber-500/10 to-orange-500/10 p-5 rounded-xl border-2 border-amber-500/30">
                  <div className="flex items-center gap-2 mb-4">
                    <AlertCircle className="w-5 h-5 text-amber-400" />
                    <p className="font-bold text-white text-base">Save these backup codes!</p>
                  </div>
                  <div className="grid grid-cols-2 gap-3 bg-slate-800/50 p-4 rounded-lg border-2 border-white/10">
                    {backupCodes.map((code, index) => (
                      <div key={index} className="text-white font-mono text-sm font-bold p-3 bg-slate-900/70 rounded-lg text-center border border-white/10">{code}</div>
                    ))}
                  </div>
                  <p className="text-sm text-amber-200/90 mt-4 font-medium">Store these codes in a safe place. You'll need them if you lose access to your authenticator.</p>
                </div>
              )}

              <AlertDialogFooter className="gap-2">
                <AlertDialogCancel type="button" className="h-11 border-2 border-white/20 text-slate-200 hover:bg-slate-800/70 font-semibold">Cancel</AlertDialogCancel>
                <Button 
                  type="submit" 
                  disabled={isVerifying}
                  className="h-11 bg-gradient-to-r from-emerald-500/30 to-cyan-500/30 hover:from-emerald-500/40 hover:to-cyan-500/40 text-white border-2 border-emerald-500/40 hover:border-emerald-400/60 font-bold shadow-lg shadow-emerald-500/20"
                >
                  {isVerifying ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="mr-2 h-5 w-5" />
                      Verify & Enable
                    </>
                  )}
                </Button>
              </AlertDialogFooter>
            </form>
          </div>
        </AlertDialogContent>
      </AlertDialog>

      {/* Disable 2FA Modal */}
      <AlertDialog open={showDisable2FAModal} onOpenChange={setShowDisable2FAModal}>
        <AlertDialogContent className="bg-gradient-to-br from-slate-900 to-slate-800 border-2 border-white/20 shadow-2xl max-w-md">
          <AlertDialogHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-3 rounded-xl bg-gradient-to-br from-red-500/20 to-rose-500/20 border-2 border-red-400/30 shadow-lg shadow-red-500/20">
                <AlertCircle className="w-6 h-6 text-red-400" />
              </div>
              <AlertDialogTitle className="text-xl font-bold text-white">Disable 2FA</AlertDialogTitle>
            </div>
            <AlertDialogDescription className="text-sm text-slate-300 font-medium">
              Enter your verification code or backup code to disable 2FA
            </AlertDialogDescription>
          </AlertDialogHeader>
          {isDisabling && disable2FAProgress > 0 && (
            <div className="mb-4">
              <Progress 
                value={disable2FAProgress} 
                className="h-1.5 bg-slate-800/50 [&>div]:bg-gradient-to-r [&>div]:from-red-500 [&>div]:to-rose-500"
              />
              <p className="text-sm text-slate-300 mt-2 text-center font-medium">Disabling 2FA...</p>
            </div>
          )}
          <form onSubmit={handleDisable2FA}>
            <div className="py-4 space-y-3">
              <Label htmlFor="disableCode" className="text-sm font-semibold text-slate-300">Verification Code</Label>
              <Input
                id="disableCode"
                type="text"
                value={disableCode}
                onChange={(e) => setDisableCode(e.target.value)}
                placeholder="Enter code from authenticator or backup code"
                required
                disabled={isDisabling}
                className="h-11 bg-slate-800/60 border-2 border-white/10 text-white placeholder:text-slate-500 focus:border-red-500/50 focus:ring-2 focus:ring-red-500/20 text-base font-medium"
              />
              <p className="text-sm text-slate-400 font-medium">You can use either your TOTP code or a backup code</p>
            </div>
            <AlertDialogFooter className="gap-2">
              <AlertDialogCancel type="button" className="h-11 border-2 border-white/20 text-slate-200 hover:bg-slate-800/70 font-semibold">Cancel</AlertDialogCancel>
              <Button 
                type="submit" 
                variant="destructive" 
                disabled={isDisabling}
                className="h-11 bg-gradient-to-r from-red-500/30 to-rose-500/30 hover:from-red-500/40 hover:to-rose-500/40 text-white border-2 border-red-500/40 hover:border-red-400/60 font-bold shadow-lg shadow-red-500/20"
              >
                {isDisabling ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Disabling...
                  </>
                ) : (
                  <>
                    <AlertCircle className="mr-2 h-5 w-5" />
                    Disable 2FA
                  </>
                )}
              </Button>
            </AlertDialogFooter>
          </form>
        </AlertDialogContent>
      </AlertDialog>

      {/* Regenerate Backup Codes Modal */}
      <AlertDialog open={showRegenerateModal} onOpenChange={(open) => {
        setShowRegenerateModal(open);
        if (!open) {
          setNewBackupCodes([]);
          setRegenerateProgress(0);
        }
      }}>
        <AlertDialogContent className="bg-gradient-to-br from-slate-900 to-slate-800 border-2 border-white/20 shadow-2xl max-w-2xl">
          <AlertDialogHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border-2 border-cyan-400/30 shadow-lg shadow-cyan-500/20">
                <RefreshCw className="w-6 h-6 text-cyan-300" />
              </div>
              <AlertDialogTitle className="text-xl font-bold text-white">Regenerate Backup Codes</AlertDialogTitle>
            </div>
            <AlertDialogDescription className="text-sm text-slate-300 font-medium">
              {newBackupCodes.length === 0 
                ? 'Enter your current TOTP code to generate new backup codes'
                : 'Your new backup codes (old codes are now invalid)'}
            </AlertDialogDescription>
          </AlertDialogHeader>
          {isRegenerating && regenerateProgress > 0 && (
            <div className="mb-4">
              <Progress 
                value={regenerateProgress} 
                className="h-1.5 bg-slate-800/50 [&>div]:bg-gradient-to-r [&>div]:from-cyan-500 [&>div]:to-blue-500"
              />
              <p className="text-sm text-slate-300 mt-2 text-center font-medium">Generating new backup codes...</p>
            </div>
          )}
          {newBackupCodes.length === 0 ? (
            <form onSubmit={handleRegenerateBackupCodes}>
              <div className="py-4 space-y-3">
                <Label htmlFor="regenerateCode" className="text-sm font-semibold text-slate-300 text-center block">TOTP Code</Label>
                <Input
                  id="regenerateCode"
                  type="text"
                  value={regenerateCode}
                  onChange={(e) => setRegenerateCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="123456"
                  maxLength={6}
                  required
                  disabled={isRegenerating}
                  className="h-14 text-center text-2xl tracking-[0.5em] font-mono font-bold bg-slate-800/60 border-2 border-white/20 text-white placeholder:text-slate-600 focus:border-cyan-500/50 focus:ring-2 focus:ring-cyan-500/20"
                />
                <p className="text-sm text-slate-400 text-center font-medium">Enter the 6-digit code from your authenticator app</p>
              </div>
              <AlertDialogFooter className="gap-2">
                <AlertDialogCancel type="button" className="h-11 border-2 border-white/20 text-slate-200 hover:bg-slate-800/70 font-semibold">Cancel</AlertDialogCancel>
                <Button 
                  type="submit" 
                  disabled={isRegenerating}
                  className="h-11 bg-gradient-to-r from-cyan-500/30 to-blue-500/30 hover:from-cyan-500/40 hover:to-blue-500/40 text-white border-2 border-cyan-500/40 hover:border-cyan-400/60 font-bold shadow-lg shadow-cyan-500/20"
                >
                  {isRegenerating ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <RefreshCw className="mr-2 h-5 w-5" />
                      Generate Codes
                    </>
                  )}
                </Button>
              </AlertDialogFooter>
            </form>
          ) : (
            <div className="space-y-5 py-4">
              <div className="bg-gradient-to-br from-emerald-500/10 to-green-500/10 p-5 rounded-xl border-2 border-emerald-500/30">
                <div className="flex items-center gap-2 mb-4">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <p className="font-bold text-white text-base">New Backup Codes Generated</p>
                </div>
                <div className="grid grid-cols-2 gap-3 bg-slate-800/50 p-4 rounded-lg border-2 border-white/10">
                  {newBackupCodes.map((code, index) => (
                    <div key={index} className="text-white font-mono text-sm font-bold p-3 bg-slate-900/70 rounded-lg text-center border border-white/10">{code}</div>
                  ))}
                </div>
                <div className="mt-4 p-4 bg-gradient-to-br from-red-500/15 to-rose-500/10 rounded-lg border-2 border-red-500/40">
                  <p className="text-sm text-red-200 font-bold flex items-center gap-2">
                    <AlertCircle className="w-5 h-5" />
                    Old codes are now invalid. Save these new codes in a safe place.
                  </p>
                </div>
              </div>
              <AlertDialogFooter>
                <AlertDialogAction 
                  onClick={() => {
                    setShowRegenerateModal(false);
                    setNewBackupCodes([]);
                    setRegenerateProgress(0);
                  }}
                  className="h-11 bg-gradient-to-r from-emerald-500/30 to-green-500/30 hover:from-emerald-500/40 hover:to-green-500/40 text-white border-2 border-emerald-500/40 hover:border-emerald-400/60 font-bold shadow-lg shadow-emerald-500/20"
                >
                  <CheckCircle2 className="mr-2 h-5 w-5" />
                  Done
                </AlertDialogAction>
              </AlertDialogFooter>
            </div>
          )}
        </AlertDialogContent>
      </AlertDialog>
      </div>
    </div>
  );
}

