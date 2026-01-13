import { Button } from '@/components/ui/button';
import { RefreshCcw } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
  onRetry?: () => void;
  actionLabel?: string;
}

const EmptyState = ({ title, description, onRetry, actionLabel = 'Retry' }: EmptyStateProps) => (
  <div className="space-y-4 rounded-2xl border border-dashed border-white/10 bg-gradient-to-br from-slate-900/80 via-slate-950/70 to-slate-900/40 p-10 text-center text-slate-100 shadow-2xl shadow-slate-950/40 backdrop-blur">
    <div>
      <p className="text-lg font-semibold text-white">{title}</p>
      <p className="mt-2 text-sm text-slate-400">{description}</p>
    </div>
    {onRetry && (
      <Button
        variant="ghost"
        onClick={onRetry}
        className="inline-flex items-center gap-2 border border-white/10 bg-white/10 text-slate-50 hover:bg-white/20"
      >
        <RefreshCcw className="h-4 w-4" />
        {actionLabel}
      </Button>
    )}
  </div>
);

export default EmptyState;


