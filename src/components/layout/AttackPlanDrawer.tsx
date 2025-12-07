import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Button } from '@/components/ui/button';
import { Drawer, DrawerTrigger, DrawerContent, DrawerHeader, DrawerTitle, DrawerDescription } from '@/components/ui/drawer';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faInbox, faWandMagicSparkles } from '@fortawesome/free-solid-svg-icons';
import MDEditor from '@uiw/react-md-editor';
import '@uiw/react-markdown-preview/markdown.css';
import { fetchAttackPlan, fetchExistingAttackPlan, refineAttackPlan } from '@/redux/asyncthunk/attackPlan';
import { AppDispatch, RootState } from '@/redux/store/store';

interface AttackPlanDrawerProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  activeProfileId: string;
  profileName: string;
  targetDescription: string;
}

const AttackPlanDrawer: React.FC<AttackPlanDrawerProps> = ({
  isOpen,
  onOpenChange,
  activeProfileId,
  profileName,
  targetDescription,
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const attackPlanState = useSelector((state: RootState) => state.attackPlan);
  const hasAttackPlan = Boolean(attackPlanState.markdown?.trim());
  const [showFeedbackInput, setShowFeedbackInput] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [loadTimeoutReached, setLoadTimeoutReached] = useState(false);

  useEffect(() => {
    if (!isOpen || !activeProfileId) return;
    dispatch(fetchExistingAttackPlan({ profileId: activeProfileId }));
  }, [dispatch, isOpen, activeProfileId]);

  useEffect(() => {
    if (!isOpen) {
      setShowFeedbackInput(false);
      setFeedback('');
    }
  }, [isOpen]);

  useEffect(() => {
    if (!attackPlanState.loading || hasAttackPlan) {
      setLoadTimeoutReached(false);
      return;
    }

    const timeoutId = setTimeout(() => {
      setLoadTimeoutReached(true);
    }, 4000);

    return () => clearTimeout(timeoutId);
  }, [attackPlanState.loading, hasAttackPlan]);

  const handleGenerateAttackPlan = () => {
    if (!profileName) return;

    const payload = {
      profile_name: profileName,
      target_description: targetDescription || 'description',
    };

    dispatch(fetchAttackPlan(payload));
  };

  const handleToggleFeedback = () => {
    setShowFeedbackInput((prev) => !prev);
    if (showFeedbackInput) {
      setFeedback('');
    }
  };

  const handleRefineAttackPlan = async () => {
    if (!profileName || !feedback.trim()) return;
    await dispatch(
      refineAttackPlan({
        profile_name: profileName,
        feedback: feedback.trim(),
      })
    );
    setFeedback('');
    setShowFeedbackInput(false);
  };

  const showPlanSkeleton =
    attackPlanState.loading || attackPlanState.generating || attackPlanState.refining;

  const shouldShowInitialSkeleton = showPlanSkeleton && !hasAttackPlan && !loadTimeoutReached;
  const isRefining = attackPlanState.refining;
  const isGenerating = attackPlanState.generating;

  const skeletonWidths = ['100%', '92%', '85%', '97%', '78%', '90%', '82%', '95%'];

  const renderSkeletonLines = () => (
    <div className="space-y-3">
      {skeletonWidths.map((width, index) => (
        <div
          key={`skeleton-line-${index}`}
          className="h-3 animate-pulse rounded bg-slate-200/80"
          style={{ width }}
        />
      ))}
      <div className="mt-2 h-32 animate-pulse rounded-md bg-slate-100/90" />
    </div>
  );

  return (
    <Drawer open={isOpen} onOpenChange={onOpenChange}>
      <DrawerTrigger asChild>
        <Button
          variant="ghost"
          className="group flex items-center gap-2 rounded-sm border border-emerald-400/40 bg-emerald-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-emerald-500/20 hover:text-blue-300 "
        >
          <span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_12px_rgba(110,231,183,0.9)] group-hover:bg-white" />
          ATT&CK Plan
        </Button>
      </DrawerTrigger>
      <DrawerContent className="flex w-full max-w-xl flex-col">
        <DrawerHeader className="pb-4">
          <DrawerTitle>ATT&CK Plan</DrawerTitle>
          <DrawerDescription>
            Track and brief your current profile or sub-profile directly from the topbar.
          </DrawerDescription>
        </DrawerHeader>
        <div className="flex-1 overflow-y-auto px-3 pb-4">
          {!activeProfileId ? (
            <div className="rounded-md border border-dashed p-4 text-center text-sm text-muted-foreground">
              Select or create a profile to view ATT&CK plans.
            </div>
          ) : shouldShowInitialSkeleton ? (
                <div className="rounded-md border border-blue-100 bg-white p-4 shadow-sm">
                  <div className="mb-3 text-sm font-medium text-blue-700">Fetching latest ATT&CK plan…</div>
                  {renderSkeletonLines()}
                </div>
              ) : (
            <div className="flex h-full flex-col gap-3">
              {attackPlanState.error && (
                <div className="rounded border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                  {attackPlanState.error}
                </div>
              )}

              {hasAttackPlan ? (
                <>
                      <div className="flex flex-col gap-2 rounded-md border border-blue-100 bg-gradient-to-r from-blue-50 via-indigo-50 to-blue-50 p-3 text-sm text-blue-900 shadow-sm md:flex-row md:items-center md:justify-between">
                    <div>
                      Latest ATT&CK plan loaded for <span className="font-semibold">{profileName}</span>.
                    </div>
                        <Button
                          size="sm"
                          onClick={handleToggleFeedback}
                          className="flex items-center gap-2 rounded-full border border-white/60 bg-gradient-to-r from-purple-600 via-blue-600 to-blue-500 px-4 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(59,96,230,0.6)] hover:from-purple-500 hover:via-blue-500 hover:to-blue-400"
                        >
                          <FontAwesomeIcon icon={faWandMagicSparkles} className="text-xs" />
                          {showFeedbackInput ? 'Close AI Refinement' : 'Ask AI to Refine'}
                    </Button>
                  </div>
                      {showFeedbackInput && (
                        <div className="rounded-md border border-blue-100 bg-white p-4 shadow-sm">
                          <div className="mb-3 text-sm font-semibold text-gray-700">
                            How should our AI refine this plan?
                          </div>
                          <textarea
                            className="min-h-[140px] w-full rounded-md border border-blue-100 bg-gradient-to-b from-gray-50 to-white p-3 text-sm text-gray-700 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:opacity-70"
                            placeholder="Share feedback or additional context to refine the plan."
                            value={feedback}
                            onChange={(event) => setFeedback(event.target.value)}
                            autoFocus
                            disabled={isRefining}
                          />
                          <div className="mt-3 flex flex-wrap items-center justify-end gap-2">
                            <Button variant="ghost" size="sm" onClick={handleToggleFeedback}>
                              Cancel
                            </Button>
                            <Button
                              size="sm"
                              onClick={handleRefineAttackPlan}
                              disabled={!feedback.trim() || attackPlanState.refining}
                              className="flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-500 px-4 text-white hover:from-blue-500 hover:to-indigo-400"
                            >
                              <FontAwesomeIcon icon={faWandMagicSparkles} className="text-xs" />
                              {attackPlanState.refining ? 'Refining…' : 'Send to AI'}
                            </Button>
                          </div>
                          {isRefining && (
                            <div className="mt-4 rounded-md border border-dashed border-blue-200 bg-blue-50/60 p-4">
                              <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-blue-600">
                                AI is drafting improvements
                              </div>
                              {renderSkeletonLines()}
                            </div>
                          )}
                        </div>
                      )}
                      <div
                        className={`relative prose max-w-none rounded-md border bg-white/95 p-4 transition-all duration-200 ${
                          showFeedbackInput ? 'opacity-40 blur-[0.2px]' : ''
                        }`}
                      >
                        <MDEditor.Markdown source={attackPlanState.markdown} />
                        {showPlanSkeleton && (
                          <div className="absolute inset-0 flex flex-col justify-center gap-4 rounded-md bg-white/70 p-4 backdrop-blur-[2px]">
                            <div className="text-sm font-medium text-blue-600">
                              {attackPlanState.refining
                                ? 'Applying your refinements…'
                                : 'Syncing the latest ATT&CK plan…'}
                            </div>
                            {renderSkeletonLines()}
                          </div>
                        )}
                      </div>
                </>
              ) : (
                <div className="flex flex-1 flex-col items-center justify-center gap-4 rounded-2xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-indigo-50 p-8 text-center text-sm text-blue-900 shadow-inner">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-md">
                    <FontAwesomeIcon icon={faInbox} className="text-2xl text-blue-500" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-lg font-semibold text-blue-900">Ready for mission intel?</p>
                    <p className="text-xs text-blue-700">
                      Pull the latest ATT&CK brief or let AI craft one from scratch.
                    </p>
                  </div>
                  <Button
                    onClick={handleGenerateAttackPlan}
                    disabled={!profileName || isGenerating}
                    className="flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-700 via-indigo-600 to-purple-500 px-6 py-2 text-white shadow-lg transition hover:scale-[1.01]"
                  >
                    <FontAwesomeIcon icon={faWandMagicSparkles} className="text-xs" />
                    {isGenerating ? 'Summoning plan…' : 'View ATT&CK Plan'}
                  </Button>
                  {isGenerating && (
                    <div className="w-full max-w-sm rounded-lg border border-blue-100 bg-white/80 p-4 text-left shadow">
                      <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-blue-600">
                        Crafting your attack plan
                      </div>
                      {renderSkeletonLines()}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </DrawerContent>
    </Drawer>
  );
};

export default AttackPlanDrawer;

