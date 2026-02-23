import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Drawer, DrawerTrigger, DrawerContent } from '@/components/ui/drawer';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faInbox, faWandMagicSparkles, faSearch, faCircleInfo } from '@fortawesome/free-solid-svg-icons';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import MDEditor from '@uiw/react-md-editor';
import '@uiw/react-markdown-preview/markdown.css';
import { fetchAttackPlan, fetchExistingAttackPlan, refineAttackPlan } from '@/redux/asyncthunk/attackPlan';
import { AppDispatch, RootState } from '@/redux/store/store';
import { clearAttackPlan } from '@/redux/slices/attackPlanSlice';
import { clearScopeSuggestion } from '@/redux/slices/scopeSuggestionSlice';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { frameworkData } from './Routes';
import ScopeSuggestion from './ScopeSuggestion';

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
  const location = useLocation();
  const attackPlanState = useSelector((state: RootState) => state.attackPlan);
  const hasAttackPlan = Boolean(attackPlanState.markdown?.trim());
  const [showFeedbackInput, setShowFeedbackInput] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [loadTimeoutReached, setLoadTimeoutReached] = useState(false);

  // Determine the active attack profile based on current route
  const getActiveAttackProfile = (): 'mitre-attack' | 'mitre-atlas' => {
    const currentRoot = location.pathname.split('/').filter(Boolean)[0];
    if (!currentRoot) return 'mitre-attack';

    // Find which main category this path belongs to 
    const matchedCategory = frameworkData.find(cat =>
      cat.id === currentRoot ||
      cat.categories?.some(sub => sub.id === currentRoot)
    );

    // Return based on matched category, default to mitre-attack
    return matchedCategory?.id === 'mitreAtlas' ? 'mitre-atlas' : 'mitre-attack';
  };

  useEffect(() => {
    if (!isOpen || !activeProfileId) return;
    const attackProfile = getActiveAttackProfile();
    dispatch(fetchExistingAttackPlan({ profileId: activeProfileId, attackProfile }));
  }, [dispatch, isOpen, activeProfileId, location.pathname]);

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

  const handleDrawerOpenChange = (open: boolean) => {
    if (!open) {
      dispatch(clearAttackPlan());
      dispatch(clearScopeSuggestion());
      setShowFeedbackInput(false);
      setFeedback('');
    }
    onOpenChange(open);
  };

  const pathname = location.pathname;
  const pathSegments = pathname.split('/').filter(Boolean);
  const rootSegment = pathSegments[0];

  const shouldShowAttackPlanButton =
    rootSegment === 'mitreAtlas' || rootSegment === 'mitreAttack';

  let attackPlanButtonLabel = rootSegment ?? 'Attack Plan';

  if (rootSegment === 'mitreAtlas') {
    attackPlanButtonLabel = 'ATLAS';
  } else if (rootSegment === 'mitreAttack') {
    attackPlanButtonLabel = 'ATT&CK';
  }

  const renderSkeletonLines = () => (
    <div className="space-y-3">
      {skeletonWidths.map((width, index) => (
        <div
          key={`skeleton-line-${index}`}
          className="h-3 animate-pulse rounded bg-slate-600/70"
          style={{ width }}
        />
      ))}
      <div className="mt-2 h-32 animate-pulse rounded-md bg-slate-700/60" />
    </div>
  );

  return (
    <Drawer open={isOpen} onOpenChange={handleDrawerOpenChange} modal={false}>
      {shouldShowAttackPlanButton && (
        <DrawerTrigger asChild>
          <Button
            variant="ghost"
            className="relative group flex items-center gap-2 rounded-md border border-white/10 bg-[#1e293b]/90 px-4 pt-3 pb-2.5 pr-11 text-sm font-semibold text-slate-100 hover:bg-[#1e293b] hover:border-emerald-500/30 hover:text-emerald-300 uppercase tracking-wide transition-colors duration-200"
          >
            <span className="absolute -top-1.5 right-1.5 rounded px-1.5 py-0.5 bg-gradient-to-r from-emerald-500 to-cyan-500 text-[9px] font-bold text-white shadow-[0_0_10px_rgba(16,185,129,0.5)] border border-white/20">
              Beta
            </span>
            <FontAwesomeIcon
              icon={faWandMagicSparkles}
              className="text-emerald-400 border border-white/10 p-1 rounded-md group-hover:text-emerald-300 transition-colors duration-200"
            />
            {attackPlanButtonLabel}
          </Button>
        </DrawerTrigger>
      )
      }
      <DrawerContent
        overlay={false}
        defaultSize={30}
        minSize={25}
        maxSize={75}
        className="p-0"
        closeOnInteractOutside={false}
      >
        <div className="h-full w-full flex flex-col bg-[#1d1d26] text-slate-100">
          <Tabs defaultValue="attack-plan" className="flex h-full w-full flex-col">
            <div className="px-3 pt-2 flex-shrink-0">
              <TabsList className="mb-3 w-full rounded-sm bg-slate-900/80 p-1 text-slate-200">
                <TabsTrigger
                  value="attack-plan"
                  className="flex-1 rounded-md data-[state=active]:bg-slate-700 data-[state=active]:text-slate-100 flex items-center justify-center gap-1.5"
                >
                  Attack plan
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <button
                          type="button"
                          onClick={(e) => e.stopPropagation()}
                          className="rounded-full p-0.5 text-slate-400 hover:bg-slate-600/80 hover:text-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                          aria-label="Attack plan info"
                        >
                          <FontAwesomeIcon icon={faCircleInfo} className="text-xs" />
                        </button>
                      </TooltipTrigger>
                      <TooltipContent
                        side="bottom"
                        className="w-full max-w-[320px] border border-white/10 bg-[#0b1120] px-3 py-2.5 text-xs text-slate-200 shadow-xl"
                      >
                        <p className="font-medium text-emerald-100">Attack plan</p>
                        <p className="mt-1.5 whitespace-normal break-words leading-relaxed text-slate-300">
                          View or generate your ATT&CK/ATLAS plan for this profile. Use &quot;View ATT&CK Plan&quot; to create one or we fetch the latest saved plan.
                        </p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </TabsTrigger>
                <TabsTrigger
                  value="scope-suggestion"
                  className="flex-1 rounded-md data-[state=active]:bg-slate-700 data-[state=active]:text-slate-100 flex items-center justify-center gap-1.5"
                >
                  Scope suggestion
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <button
                          type="button"
                          onClick={(e) => e.stopPropagation()}
                          className="rounded-full p-0.5 text-slate-400 hover:bg-slate-600/80 hover:text-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                          aria-label="Scope suggestion info"
                        >
                          <FontAwesomeIcon icon={faCircleInfo} className="text-xs" />
                        </button>
                      </TooltipTrigger>
                      <TooltipContent
                        side="bottom"
                        className="w-full max-w-[320px] border border-white/10 bg-[#0b1120] px-3 py-2.5 text-xs text-slate-200 shadow-xl"
                      >
                        <p className="font-medium text-emerald-100">Scope suggestion</p>
                        <p className="mt-1.5 whitespace-normal break-words leading-relaxed text-slate-300">
                          Describe your target, goals, and constraints. AI suggests a focused, prioritized list of ATT&CK/ATLAS techniques for your engagement scope.
                        </p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="attack-plan" className="mt-0 flex-1 min-h-0 overflow-hidden px-3 pb-4">
              <ScrollArea className="h-full w-full">
                <div className="pr-4">
                  {!activeProfileId ? (
                    <div className="rounded-md border border-dashed border-slate-700 bg-[#050f22] p-4 text-center text-sm text-slate-400">
                      Select or create a profile to view ATT&CK plans.
                    </div>
                  ) : shouldShowInitialSkeleton ? (
                    <div className="rounded-md border border-emerald-400/40 bg-[#05122d] p-4 shadow-sm shadow-emerald-500/30">
                      <div className="mb-3 text-sm font-medium text-emerald-100">Fetching latest ATT&CK plan…</div>
                      {renderSkeletonLines()}
                    </div>
                  ) : (
                    <div className="flex flex-col gap-3">
                      {attackPlanState.error && (
                        <div className="rounded border border-red-400/40 bg-red-950/40 px-3 py-2 text-xs text-red-200">
                          {attackPlanState.error}
                        </div>
                      )}

                      {!hasAttackPlan && !attackPlanState.loading && !attackPlanState.generating && !attackPlanState.error && (
                        <div className="flex flex-col items-center justify-center gap-3 rounded-lg border border-amber-400/40 bg-amber-950/40 p-4 shadow-sm shadow-amber-500/30">
                          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-900/60">
                            <FontAwesomeIcon icon={faSearch} className="text-xl text-amber-300" />
                          </div>
                          <div className="text-center">
                            <p className="text-sm font-semibold text-amber-100">No Data Found</p>
                            <p className="mt-1 text-xs text-amber-200">
                              No attack plan data available for this profile.
                            </p>
                          </div>
                        </div>
                      )}

                      {hasAttackPlan ? (
                        <>
                          <div className="flex flex-col gap-2 rounded-md border border-emerald-400/40 bg-gradient-to-r from-[#05122d] via-[#030a18] to-[#010409] p-3 text-sm text-slate-100 shadow-xl shadow-emerald-500/30 md:flex-row md:items-center md:justify-between">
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
                            <div className="rounded-md border border-white/10 bg-[#020c1c] p-4 shadow-xl shadow-black/50">
                              <div className="mb-3 text-sm font-semibold text-slate-100">
                                How should our AI refine this plan?
                              </div>
                              <textarea
                                className="min-h-[140px] w-full rounded-md border border-white/10 bg-[#020c1c] p-3 text-sm text-slate-100 outline-none transition focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-500/20 disabled:cursor-not-allowed disabled:opacity-70 placeholder:text-slate-500"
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
                                <div className="mt-4 rounded-md border border-dashed border-emerald-400/40 bg-emerald-500/10 p-4">
                                  <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-emerald-200">
                                    AI is drafting improvements
                                  </div>
                                  {renderSkeletonLines()}
                                </div>
                              )}
                            </div>
                          )}
                          <div
                            className={`attack-plan-markdown relative max-w-none rounded-lg border border-slate-700/60 bg-[#0b1220] p-4 transition-all duration-200 ${showFeedbackInput ? 'opacity-40 blur-[0.2px]' : ''
                              }`}
                            data-color-mode="dark"
                          >
                            <MDEditor.Markdown source={attackPlanState.markdown} />
                            {showPlanSkeleton && (
                              <div className="absolute inset-0 flex flex-col justify-center gap-4 rounded-lg bg-[#0b1220]/90 p-4 backdrop-blur-[2px]">
                                <div className="text-sm font-medium text-emerald-100">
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
                        <div className="flex flex-1 flex-col items-center justify-center gap-4 rounded-2xl border border-white/10 bg-gradient-to-br from-[#05122d] via-[#030a18] to-[#010409] p-8 text-center text-sm text-slate-100 shadow-inner shadow-black/70">
                          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#020617] shadow-md shadow-black/60">
                            <FontAwesomeIcon icon={faInbox} className="text-2xl text-emerald-400" />
                          </div>
                          <div className="space-y-1">
                            <p className="text-lg font-semibold text-slate-100">Ready for mission intel?</p>
                            <p className="text-xs text-slate-300">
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
                            <div className="w-full max-w-sm rounded-lg border border-emerald-400/40 bg-[#020617]/80 p-4 text-left shadow-lg shadow-emerald-500/30">
                              <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-emerald-200">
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
              </ScrollArea>
            </TabsContent>

            <TabsContent value="scope-suggestion" className="flex-1 min-h-0 overflow-hidden px-3 pb-4 mt-0">
              <ScrollArea className="h-full w-full">
                <div className="pr-4">
                  {!activeProfileId ? (
                    <div className="rounded-md border border-dashed border-slate-700 bg-[#050f22] p-4 text-center text-sm text-slate-400">
                      Select or create a profile to use scope suggestions.
                    </div>
                  ) : (
                    <ScopeSuggestion profileName={profileName} />
                  )}
                </div>
              </ScrollArea>
            </TabsContent>
          </Tabs>
        </div>
      </DrawerContent>
    </Drawer >
  );
};

export default AttackPlanDrawer;

