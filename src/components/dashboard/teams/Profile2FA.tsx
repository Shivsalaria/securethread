import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '@/redux/store/store';
import { updateUserProfile, changePassword, setup2FA, verify2FA, disable2FA, regenerateBackupCodes } from '@/modules/auth/redux/asyncthunk/auth';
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
import { Loader2, Shield, ShieldCheck, RefreshCw, Key, User, Lock, CheckCircle2, AlertCircle } from 'lucide-react';

export default function Profile2FA() {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);

  // Profile form state
  const [firstName, setFirstName] = useState(user?.firstName || '');
  const [lastName, setLastName] = useState(user?.lastName || '');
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
      await dispatch(updateUserProfile({ firstName, lastName })).unwrap();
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
    <div className="bg-gradient-to-br from-slate-900 via-slate-800/50 to-slate-900 min-h-screen">
      <div className="p-6 md:p-8 lg:p-12 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Profile Details Card */}
        <Card className="group border-0 shadow-2xl hover:shadow-blue-500/20 transition-all duration-500 bg-gradient-to-br from-slate-800/80 via-slate-800/60 to-slate-900/80 backdrop-blur-xl border-slate-700/50 overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <CardHeader className="border-b border-slate-700/50 bg-gradient-to-r from-blue-900/40 via-blue-800/30 to-slate-800/50 pb-6 relative">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-gradient-to-br from-blue-500/20 to-blue-600/30 rounded-xl shadow-lg shadow-blue-500/20 border border-blue-500/30">
                  <User className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <CardTitle className="text-2xl font-bold text-white flex items-center gap-2">
                    Profile Details
                  </CardTitle>
                  <CardDescription className="text-sm mt-1.5 text-gray-400">Update your personal information</CardDescription>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-6 relative">
            {isUpdatingProfile && (
              <div className="absolute top-0 left-0 right-0 z-10">
                <Progress 
                  value={profileProgress} 
                  className="h-1.5 bg-slate-700/50"
                />
              </div>
            )}
            <form onSubmit={handleUpdateProfile} className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName" className="text-gray-300 font-medium">First Name</Label>
                  <Input
                    id="firstName"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="First name"
                    className="bg-slate-700/50 border-slate-600/50 text-white placeholder:text-gray-500 focus:border-blue-500/50 focus:ring-blue-500/20 transition-all"
                    disabled={isUpdatingProfile}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName" className="text-gray-300 font-medium">Last Name</Label>
                  <Input
                    id="lastName"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Last name"
                    className="bg-slate-700/50 border-slate-600/50 text-white placeholder:text-gray-500 focus:border-blue-500/50 focus:ring-blue-500/20 transition-all"
                    disabled={isUpdatingProfile}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-gray-300 font-medium">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={user?.email || ''}
                  disabled
                  className="bg-slate-700/30 border-slate-600/50 text-gray-400 cursor-not-allowed"
                />
              </div>

              <Separator className="bg-slate-700/50" />

              <div className="flex gap-3">
                <Button 
                  type="submit" 
                  disabled={isUpdatingProfile}
                  className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg shadow-blue-500/30 transition-all duration-300 flex-1"
                >
                  {isUpdatingProfile ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Updating...
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="mr-2 h-4 w-4" />
                      Update Profile
                    </>
                  )}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowChangePasswordModal(true)}
                  className="border-slate-600/50 text-gray-300 hover:bg-slate-700/50 hover:border-slate-500 transition-all"
                >
                  <Lock className="mr-2 h-4 w-4" />
                  Change Password
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* 2FA Settings Card */}
        <Card className="group border-0 shadow-2xl hover:shadow-purple-500/20 transition-all duration-500 bg-gradient-to-br from-slate-800/80 via-slate-800/60 to-slate-900/80 backdrop-blur-xl border-slate-700/50 overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <CardHeader className="border-b border-slate-700/50 bg-gradient-to-r from-purple-900/40 via-purple-800/30 to-slate-800/50 pb-6 relative">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-gradient-to-br from-purple-500/20 to-purple-600/30 rounded-xl shadow-lg shadow-purple-500/20 border border-purple-500/30">
                  <Shield className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <CardTitle className="text-2xl font-bold text-white flex items-center gap-2">
                    Two-Factor Authentication
                  </CardTitle>
                  <CardDescription className="text-sm mt-1.5 text-gray-400">Add an extra layer of security to your account</CardDescription>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-6 relative">
            {(setup2FAProgress > 0 || verify2FAProgress > 0 || disable2FAProgress > 0 || regenerateProgress > 0) && (
              <div className="absolute top-0 left-0 right-0 z-10">
                <Progress 
                  value={setup2FAProgress || verify2FAProgress || disable2FAProgress || regenerateProgress} 
                  className="h-1.5 bg-slate-700/50"
                />
              </div>
            )}
            {user?.twoFactorEnabled ? (
              <div className="space-y-6">
                <div className="flex items-center gap-4 p-5 bg-gradient-to-br from-green-900/40 to-emerald-900/30 rounded-xl border border-green-700/50 shadow-lg shadow-green-500/10 backdrop-blur-sm">
                  <div className="p-3 bg-green-500/20 rounded-lg border border-green-500/30">
                    <ShieldCheck className="w-8 h-8 text-green-400" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-bold text-green-300 text-lg">2FA is Enabled</h4>
                      <Badge className="bg-green-500/20 text-green-300 border-green-500/30 text-xs">
                        Active
                      </Badge>
                    </div>
                    <p className="text-sm text-green-400/80">Your account is protected with two-factor authentication</p>
                  </div>
                </div>

                <Separator className="bg-slate-700/50" />

                <div className="space-y-3">
                  <Button
                    variant="outline"
                    className="w-full justify-between border-slate-600/50 text-gray-300 hover:bg-slate-700/50 hover:border-slate-500 transition-all group/btn"
                    onClick={() => setShowRegenerateModal(true)}
                    disabled={isRegenerating || regenerateProgress > 0}
                  >
                    <span className="flex items-center gap-2">
                      <RefreshCw className={`w-4 h-4 ${isRegenerating ? 'animate-spin' : ''}`} />
                      Regenerate Backup Codes
                    </span>
                    <Key className="w-4 h-4 opacity-50 group-hover/btn:opacity-100 transition-opacity" />
                  </Button>

                  <Button
                    variant="destructive"
                    className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 shadow-lg shadow-red-500/20 transition-all duration-300"
                    onClick={() => setShowDisable2FAModal(true)}
                    disabled={isDisabling || disable2FAProgress > 0}
                  >
                    {isDisabling ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Disabling...
                      </>
                    ) : (
                      <>
                        <AlertCircle className="mr-2 h-4 w-4" />
                        Disable 2FA
                      </>
                    )}
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex items-center gap-4 p-5 bg-gradient-to-br from-slate-700/40 to-slate-800/30 rounded-xl border border-slate-600/50 shadow-lg backdrop-blur-sm">
                  <div className="p-3 bg-slate-600/30 rounded-lg border border-slate-500/30">
                    <Shield className="w-8 h-8 text-gray-500" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-bold text-gray-300 text-lg">2FA is Disabled</h4>
                      <Badge variant="outline" className="text-xs border-slate-600 text-gray-400">
                        Inactive
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-400/80">Add extra security to protect your account</p>
                  </div>
                </div>

                <Separator className="bg-slate-700/50" />

                <Button
                  className="w-full bg-gradient-to-r from-purple-600 via-purple-700 to-purple-600 hover:from-purple-700 hover:via-purple-800 hover:to-purple-700 text-white shadow-lg shadow-purple-500/30 transition-all duration-300 hover:scale-[1.02]"
                  onClick={handleSetup2FA}
                  disabled={setup2FAProgress > 0}
                >
                  {setup2FAProgress > 0 ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Setting up 2FA...
                    </>
                  ) : (
                    <>
                      <Key className="mr-2 h-4 w-4" />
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
        <AlertDialogContent className="bg-gradient-to-br from-slate-800 via-slate-800/95 to-slate-900 border-slate-700/50">
          <AlertDialogHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-blue-500/20 rounded-lg border border-blue-500/30">
                <Lock className="w-5 h-5 text-blue-400" />
              </div>
              <AlertDialogTitle className="text-2xl font-bold text-white">Change Password</AlertDialogTitle>
            </div>
            <AlertDialogDescription className="text-gray-400">
              Enter your current password and choose a new one
            </AlertDialogDescription>
          </AlertDialogHeader>
          {isChangingPassword && passwordProgress > 0 && (
            <div className="mb-4">
              <Progress 
                value={passwordProgress} 
                className="h-2 bg-slate-700/50"
              />
              <p className="text-xs text-gray-400 mt-2 text-center">Updating password...</p>
            </div>
          )}
          <form onSubmit={handleChangePassword}>
            <div className="space-y-5 py-4">
              <div className="space-y-2">
                <Label htmlFor="oldPassword" className="text-gray-300 font-medium">Current Password</Label>
                <Input
                  id="oldPassword"
                  type="password"
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  disabled={isChangingPassword}
                  className="bg-slate-700/50 border-slate-600/50 text-white placeholder:text-gray-500 focus:border-blue-500/50 focus:ring-blue-500/20 transition-all"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="newPassword" className="text-gray-300 font-medium">New Password</Label>
                <Input
                  id="newPassword"
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  disabled={isChangingPassword}
                  className="bg-slate-700/50 border-slate-600/50 text-white placeholder:text-gray-500 focus:border-blue-500/50 focus:ring-blue-500/20 transition-all"
                />
              </div>
            </div>
            <AlertDialogFooter>
              <AlertDialogCancel type="button" className="border-slate-600/50 text-gray-300 hover:bg-slate-700/50">Cancel</AlertDialogCancel>
              <Button 
                type="submit" 
                disabled={isChangingPassword}
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg shadow-blue-500/30"
              >
                {isChangingPassword ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Updating...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="mr-2 h-4 w-4" />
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
        <AlertDialogContent className="max-w-xl bg-gradient-to-br from-slate-800 via-slate-800/95 to-slate-900 border-slate-700/50">
          <AlertDialogHeader>
            <div className="flex items-center gap-3 mb-2">
              <AlertDialogTitle className="text-2xl font-bold text-white">Setup 2FA</AlertDialogTitle>
            </div>
            <AlertDialogDescription className="text-gray-400">
              Scan the QR code with your authenticator app
            </AlertDialogDescription>
          </AlertDialogHeader>
          {isVerifying && verify2FAProgress > 0 && (
            <div className="mb-4">
              <Progress 
                value={verify2FAProgress} 
                className="h-2 bg-slate-700/50"
              />
              <p className="text-xs text-gray-400 mt-2 text-center">Verifying code...</p>
            </div>
          )}
          <div className="space-y-6 py-4">
            {qrCodeUrl && (
              <div className="text-center space-y-3">
                <div className="inline-block p-4 bg-white rounded-xl shadow-2xl border-2 border-purple-500/30">
                  <img src={qrCodeUrl} alt="2FA QR Code" className="w-48 h-48" />
                </div>
                <div className="bg-slate-700/50 p-3 rounded-lg border border-slate-600/50">
                  <p className="text-xs text-gray-400 mb-1">Manual Entry Key:</p>
                  <p className="text-xs text-gray-300 font-mono select-all break-all">{secret}</p>
                </div>
              </div>
            )}

            <form onSubmit={handleVerify2FA} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="verifyCode" className="text-gray-300 font-medium">Verify Code</Label>
                <Input
                  id="verifyCode"
                  type="text"
                  value={verifyCode}
                  onChange={(e) => setVerifyCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="000000"
                  maxLength={6}
                  disabled={isVerifying}
                  className="text-center text-2xl tracking-[0.5em] font-mono bg-slate-700/50 border-slate-600/50 text-white placeholder:text-gray-500 focus:border-purple-500/50 focus:ring-purple-500/20 transition-all"
                  required
                />
                <p className="text-xs text-gray-500 text-center">Enter the 6-digit code from your authenticator app</p>
              </div>

              {backupCodes.length > 0 && (
                <div className="bg-gradient-to-br from-yellow-900/40 to-amber-900/30 p-5 rounded-xl border border-yellow-700/50 shadow-lg shadow-yellow-500/10">
                  <div className="flex items-center gap-2 mb-3">
                    <AlertCircle className="w-5 h-5 text-yellow-400" />
                    <p className="font-bold text-yellow-300 text-sm">Save these backup codes!</p>
                  </div>
                  <div className="grid grid-cols-2 gap-2 bg-slate-800/50 p-3 rounded-lg border border-slate-700/50">
                    {backupCodes.map((code, index) => (
                      <div key={index} className="text-gray-300 font-mono text-xs p-2 bg-slate-900/50 rounded text-center">{code}</div>
                    ))}
                  </div>
                  <p className="text-xs text-yellow-400/80 mt-3">Store these codes in a safe place. You'll need them if you lose access to your authenticator.</p>
                </div>
              )}

              <AlertDialogFooter>
                <AlertDialogCancel type="button" className="border-slate-600/50 text-gray-300 hover:bg-slate-700/50">Cancel</AlertDialogCancel>
                <Button 
                  type="submit" 
                  disabled={isVerifying}
                  className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 shadow-lg shadow-purple-500/30"
                >
                  {isVerifying ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="mr-2 h-4 w-4" />
                      Verify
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
        <AlertDialogContent className="bg-gradient-to-br from-slate-800 via-slate-800/95 to-slate-900 border-slate-700/50">
          <AlertDialogHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-red-500/20 rounded-lg border border-red-500/30">
                <AlertCircle className="w-5 h-5 text-red-400" />
              </div>
              <AlertDialogTitle className="text-2xl font-bold text-white">Disable 2FA</AlertDialogTitle>
            </div>
            <AlertDialogDescription className="text-gray-400">
              Enter your verification code or backup code to disable 2FA
            </AlertDialogDescription>
          </AlertDialogHeader>
          {isDisabling && disable2FAProgress > 0 && (
            <div className="mb-4">
              <Progress 
                value={disable2FAProgress} 
                className="h-2 bg-slate-700/50"
              />
              <p className="text-xs text-gray-400 mt-2 text-center">Disabling 2FA...</p>
            </div>
          )}
          <form onSubmit={handleDisable2FA}>
            <div className="py-4 space-y-2">
              <Label htmlFor="disableCode" className="text-gray-300 font-medium">Verification Code</Label>
              <Input
                id="disableCode"
                type="text"
                value={disableCode}
                onChange={(e) => setDisableCode(e.target.value)}
                placeholder="Enter code from authenticator or backup code"
                required
                disabled={isDisabling}
                className="bg-slate-700/50 border-slate-600/50 text-white placeholder:text-gray-500 focus:border-red-500/50 focus:ring-red-500/20 transition-all"
              />
              <p className="text-xs text-gray-500">You can use either your TOTP code or a backup code</p>
            </div>
            <AlertDialogFooter>
              <AlertDialogCancel type="button" className="border-slate-600/50 text-gray-300 hover:bg-slate-700/50">Cancel</AlertDialogCancel>
              <Button 
                type="submit" 
                variant="destructive" 
                disabled={isDisabling}
                className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 shadow-lg shadow-red-500/30"
              >
                {isDisabling ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Disabling...
                  </>
                ) : (
                  <>
                    <AlertCircle className="mr-2 h-4 w-4" />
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
        <AlertDialogContent className="bg-gradient-to-br from-slate-800 via-slate-800/95 to-slate-900 border-slate-700/50">
          <AlertDialogHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-purple-500/20 rounded-lg border border-purple-500/30">
                <RefreshCw className="w-5 h-5 text-purple-400" />
              </div>
              <AlertDialogTitle className="text-2xl font-bold text-white">Regenerate Backup Codes</AlertDialogTitle>
            </div>
            <AlertDialogDescription className="text-gray-400">
              {newBackupCodes.length === 0 
                ? 'Enter your current TOTP code to generate new backup codes'
                : 'Your new backup codes (old codes are now invalid)'}
            </AlertDialogDescription>
          </AlertDialogHeader>
          {isRegenerating && regenerateProgress > 0 && (
            <div className="mb-4">
              <Progress 
                value={regenerateProgress} 
                className="h-2 bg-slate-700/50"
              />
              <p className="text-xs text-gray-400 mt-2 text-center">Generating new backup codes...</p>
            </div>
          )}
          {newBackupCodes.length === 0 ? (
            <form onSubmit={handleRegenerateBackupCodes}>
              <div className="py-4 space-y-2">
                <Label htmlFor="regenerateCode" className="text-gray-300 font-medium">TOTP Code</Label>
                <Input
                  id="regenerateCode"
                  type="text"
                  value={regenerateCode}
                  onChange={(e) => setRegenerateCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="123456"
                  maxLength={6}
                  required
                  disabled={isRegenerating}
                  className="text-center text-lg tracking-widest font-mono bg-slate-700/50 border-slate-600/50 text-white placeholder:text-gray-500 focus:border-purple-500/50 focus:ring-purple-500/20 transition-all"
                />
                <p className="text-xs text-gray-500 text-center">Enter the 6-digit code from your authenticator app</p>
              </div>
              <AlertDialogFooter>
                <AlertDialogCancel type="button" className="border-slate-600/50 text-gray-300 hover:bg-slate-700/50">Cancel</AlertDialogCancel>
                <Button 
                  type="submit" 
                  disabled={isRegenerating}
                  className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 shadow-lg shadow-purple-500/30"
                >
                  {isRegenerating ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <RefreshCw className="mr-2 h-4 w-4" />
                      Generate
                    </>
                  )}
                </Button>
              </AlertDialogFooter>
            </form>
          ) : (
            <div className="space-y-4">
              <div className="bg-gradient-to-br from-yellow-900/40 to-amber-900/30 p-5 rounded-xl border border-yellow-700/50 shadow-lg shadow-yellow-500/10">
                <div className="flex items-center gap-2 mb-3">
                  <AlertCircle className="w-5 h-5 text-yellow-400" />
                  <p className="font-bold text-yellow-300 text-sm">New Backup Codes Generated</p>
                </div>
                <div className="grid grid-cols-2 gap-2 bg-slate-800/50 p-3 rounded-lg border border-slate-700/50">
                  {newBackupCodes.map((code, index) => (
                    <div key={index} className="text-gray-300 font-mono text-xs p-2 bg-slate-900/50 rounded text-center">{code}</div>
                  ))}
                </div>
                <div className="mt-4 p-3 bg-red-900/30 rounded-lg border border-red-700/50">
                  <p className="text-xs text-red-400 font-medium flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" />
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
                  className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 shadow-lg shadow-purple-500/30"
                >
                  <CheckCircle2 className="mr-2 h-4 w-4" />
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

