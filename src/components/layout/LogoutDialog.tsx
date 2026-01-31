import { useState, useEffect } from 'react';
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Loader2, LogOut, ShieldAlert } from 'lucide-react';

interface LogoutDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => Promise<void>;
}

export default function LogoutDialog({ open, onOpenChange, onConfirm }: LogoutDialogProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open) setError(null);
  }, [open]);

  const handleConfirm = async () => {
    setIsProcessing(true);
    setError(null);
    try {
      await onConfirm();
      onOpenChange(false);
    } catch (err: any) {
      setError(err?.message || 'Logout failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={(o) => { if (!o && isProcessing) return; onOpenChange(o); }}>
      <AlertDialogContent className="max-w-md border-2 border-red-500/20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 backdrop-blur-xl shadow-2xl shadow-red-500/10">
        <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-red-500/5 via-transparent to-orange-500/5 pointer-events-none" />
        <AlertDialogHeader className="relative">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-3 rounded-xl bg-gradient-to-br from-red-500/20 to-orange-500/20 border-2 border-red-500/30 shadow-lg shadow-red-500/20">
              <ShieldAlert className="w-6 h-6 text-red-400" />
            </div>
            <AlertDialogTitle className="text-xl font-bold text-white">
              Are you sure?
            </AlertDialogTitle>
          </div>
          <AlertDialogDescription className="text-slate-400 text-base">
            Are you sure you want to logout? You will need to sign in again to access your account.
          </AlertDialogDescription>
          {error && (
            <p className="text-sm text-red-400 mt-2 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 flex-shrink-0" />
              {error}
            </p>
          )}
        </AlertDialogHeader>

        <AlertDialogFooter className="relative gap-3 sm:gap-2 mt-6">
          <AlertDialogCancel
            disabled={isProcessing}
            className="h-11 border-2 border-white/20 text-slate-200 hover:bg-slate-800/70 hover:border-white/30 font-semibold bg-slate-800/50"
          >
            Cancel
          </AlertDialogCancel>
          <Button
            onClick={handleConfirm}
            disabled={isProcessing}
            className="h-11 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white border-2 border-red-500/40 hover:border-red-400/60 font-bold shadow-lg shadow-red-500/20"
          >
            {isProcessing ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <LogOut className="w-4 h-4 mr-2" />
                Yes, logout!
              </>
            )}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
