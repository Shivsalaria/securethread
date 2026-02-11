import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/redux/store/store';
import { AppDispatch } from '@/redux/store/store';
import { healthCheck, updateUserProfile } from '@/modules/auth/redux/asyncthunk/auth';
import { setApiBaseUrl } from '@/redux/services/ApiPath';
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogFooter,
  AlertDialogDescription,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, CheckCircle2, AlertCircle, Globe, Shield } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';

/**
 * Normalize base URL - strip trailing slashes and /api/v1 if present
 */
function toBaseUrl(url: string): string {
  return url.trim().replace(/\/api\/v1\/?$/, '').replace(/\/+$/, '');
}

/**
 * Build health check URL from user input
 * e.g. "https://localhost:4000" -> "https://localhost:4000/health"
 */
function toHealthUrl(url: string): string {
  const trimmed = url.trim().replace(/\/+$/, '');
  return `${trimmed}/health`;
}

interface HostEndpointDialogProps {
  open: boolean;
  onVerified: () => void;
}

export default function HostEndpointDialog({ open, onVerified }: HostEndpointDialogProps) {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);

  const [hostEndpointInput, setHostEndpointInput] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [verifyError, setVerifyError] = useState<string | null>(null);

  useEffect(() => {
    if (user?.hostEndpoint) {
      setHostEndpointInput(user.hostEndpoint.replace(/\/api\/v1\/?$/, '') || '');
    } else {
      setHostEndpointInput('');
    }
    setVerifyError(null);
  }, [user?.hostEndpoint, open]);

  const handleVerify = async () => {
    const input = hostEndpointInput.trim();
    if (!input) {
      setVerifyError('Please enter a valid URL');
      return;
    }

    const healthUrl = toHealthUrl(input);
    setIsVerifying(true);
    setVerifyError(null);

    try {
      // Step 1: Health check via thunk (axios inside Auth action)
      await dispatch(healthCheck(healthUrl)).unwrap();

      // Step 2: Save base URL only (https://localhost:4000) - /api/v1 is in ApiPath
      const hostEndpoint = toBaseUrl(input);
      setApiBaseUrl(hostEndpoint);

      await dispatch(updateUserProfile({ hostEndpoint })).unwrap();

      toast({
        title: 'Welcome',
        description: 'Welcome to Red Team Framework!',
      });

      onVerified();
    } catch (error: any) {
      const message =
        typeof error === 'string'
          ? error
          : error?.response?.status === 404
            ? 'Health endpoint not found. Please check the URL.'
            : error?.code === 'ERR_NETWORK' || error?.message?.includes('Network')
              ? 'Cannot reach server. Check URL and ensure server is running.'
              : error?.response?.data?.message || error?.message || 'Verification failed';
      setVerifyError(message);
      // Toast already shown by healthCheck thunk
    } finally {
      setIsVerifying(false);
    }
  };

  if (!user) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center min-h-screen overflow-auto"
      style={{
        background: `
          radial-gradient(ellipse at 20% 80%, rgba(239, 68, 68, 0.12) 0%, transparent 50%),
          radial-gradient(ellipse at 80% 20%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
          linear-gradient(135deg, rgba(239, 68, 68, 0.06) 0%, transparent 50%),
          linear-gradient(225deg, rgba(59, 130, 246, 0.05) 0%, transparent 50%),
          linear-gradient(180deg, #0f172a 0%, #1e293b 40%, #0c0a09 100%)
        `,
      }}
    >
      <AlertDialog open={open}>
        <AlertDialogContent className="max-w-md border-2 border-red-500/20 bg-slate-900/95 backdrop-blur-xl shadow-2xl shadow-red-500/10">
          <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-red-500/5 via-transparent to-blue-500/5 pointer-events-none" />
          <AlertDialogHeader className="relative">
            <AlertDialogTitle className="text-xl font-bold text-white flex items-center gap-3">
              <div className="p-2 rounded-lg bg-red-500/20 border border-red-500/30">
                <Shield className="w-5 h-5 text-red-400" />
              </div>
              Host Configuration Required
            </AlertDialogTitle>
            <AlertDialogDescription className="text-slate-400">
              Configure your API server URL to continue. Enter the base URL of your Red Team Framework backend.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <div className="space-y-4 py-4 relative">
            <div className="space-y-2">
              <Label className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                <Globe className="w-4 h-4 text-blue-400" />
                Host URL
                <span className="text-amber-400 text-xs font-normal">(e.g. https://localhost:4000)</span>
              </Label>
              <Input
                placeholder="https://localhost:4000"
                value={hostEndpointInput}
                onChange={(e) => {
                  setHostEndpointInput(e.target.value);
                  setVerifyError(null);
                }}
                className="bg-slate-800/80 border-slate-600/80 text-white placeholder:text-slate-500 focus:border-red-500/50 focus:ring-red-500/20"
                disabled={isVerifying}
              />
              {verifyError && (
                <p className="text-sm text-red-400 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  {verifyError}
                </p>
              )}
            </div>
          </div>

          <AlertDialogFooter className="relative gap-2 sm:gap-0">
            <Button
              onClick={handleVerify}
              disabled={!hostEndpointInput.trim() || isVerifying}
              className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white border border-red-500/30 shadow-lg shadow-red-500/20"
            >
              {isVerifying ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Verifying...
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  Verify & Continue
                </>
              )}
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
