import { useCallback, useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import MDEditor from '@uiw/react-md-editor';
import { Button } from '@/components/ui/button';
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger
} from '@/components/ui/drawer';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '@/components/ui/accordion';
import { useAppDispatch, useAppSelector } from '@/redux/store/hooks';
import { fetchToolSuggestion, fetchToolSuggestionHistory } from '@/redux/asyncthunk/toolSuggestion';
import { ToolSuggestionHistoryEntry, ToolSuggestionResponse } from '@/redux/types/ToolSuggestion';
import { getTechniqueContextFromPath } from '@/utils/toolSuggestion';

interface ToolSuggestionDrawerProps {
  disabled?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const ToolSuggestionDrawer: React.FC<ToolSuggestionDrawerProps> = ({ disabled, open, onOpenChange }) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const isControlled = open !== undefined;
  const isOpen = isControlled ? open : internalOpen;
  const setIsOpen = useCallback((nextOpen: boolean) => {
    if (!isControlled) {
      setInternalOpen(nextOpen);
    }
    onOpenChange?.(nextOpen);
  }, [isControlled, onOpenChange]);
  const location = useLocation();
  const dispatch = useAppDispatch();

  const profiles = useAppSelector((state) => state.profile.profiles);
  const activeProfileName = useAppSelector((state) => state.profile.activeProfile);
  const historyState = useAppSelector((state) => state.toolSuggestion);

  const activeProfileDetails = useMemo(() => {
    const list = Array.isArray(profiles) ? profiles : [];
    return list.find((profile) => profile.name === activeProfileName);
  }, [profiles, activeProfileName]);

  const activeProfileId = activeProfileDetails?._id ?? '';

  const techniqueContext = useMemo(() => getTechniqueContextFromPath(location.pathname), [location.pathname]);

  const fetchedHistory = historyState.historyByPath[techniqueContext.pathKey];
  const historyEntries: ToolSuggestionHistoryEntry[] = fetchedHistory ?? [];
  const historyLoading = Boolean(historyState.loadingByPath[techniqueContext.pathKey]);
  const historyError = historyState.errorsByPath[techniqueContext.pathKey];

  const [targetContext, setTargetContext] = useState('');
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [submissionResult, setSubmissionResult] = useState<ToolSuggestionResponse | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const techniqueLabel =
    techniqueContext.displayName ?? techniqueContext.fallbackName ?? 'Current Technique';

  const canRequestSuggestions = Boolean(
    activeProfileId &&
      techniqueContext.pathKey !== 'root' &&
      location.pathname !== '/' &&
      techniqueContext.pathKey.includes('/')
  );

  useEffect(() => {
    setTargetContext( '');
    setSubmissionResult(null);
    setSubmissionError(null);
  }, [activeProfileName, techniqueContext.pathKey, isOpen]);

  const buildPayload = useCallback(() => {
    if (!canRequestSuggestions) {
      return null;
    }

    const trimmedContext = targetContext.trim();

    return {
      profile: activeProfileId,
      path: techniqueContext.pathKey,
      technique_id: techniqueContext.techniqueId || undefined,
      technique_name: techniqueContext.techniqueName ?? techniqueContext.fallbackName ?? undefined,
      target_context: trimmedContext || undefined,
      displayPath: location.pathname
    };
  }, [
    activeProfileId,
    techniqueContext.pathKey,
    techniqueContext.techniqueId,
    techniqueContext.techniqueName,
    techniqueContext.fallbackName,
    targetContext,
    location.pathname,
    canRequestSuggestions
  ]);

  useEffect(() => {
    if (!isOpen || !canRequestSuggestions || !activeProfileId) {
      return;
    }
    if (fetchedHistory || historyLoading) {
      return;
    }
    dispatch(fetchToolSuggestionHistory({ profileId: activeProfileId, path: techniqueContext.pathKey }));
  }, [
    isOpen,
    fetchedHistory,
    historyLoading,
    dispatch,
    canRequestSuggestions,
    activeProfileId,
    techniqueContext.pathKey
  ]);

  const formatTimestamp = useCallback((value?: string) => {
    if (!value) {
      return '—';
    }
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '—';
    }
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }, []);

  const handleSubmitSuggestion = async () => {
    const payload = buildPayload();
    if (!payload || !payload.target_context) {
      setSubmissionError('Please describe the target context before requesting suggestions.');
      return;
    }
    setIsSubmitting(true);
    setSubmissionError(null);
    try {
      const result = await dispatch(fetchToolSuggestion(payload)).unwrap();
      setSubmissionResult(result);
      setTargetContext('');
      if (activeProfileId) {
        dispatch(
          fetchToolSuggestionHistory({
            profileId: activeProfileId,
            path: techniqueContext.pathKey
          })
        );
      }
    } catch (error: any) {
      const normalizedError =
        error?.message ?? error?.payload?.message ?? 'Unable to generate tool suggestion.';
      setSubmissionError(normalizedError);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (disabled || !canRequestSuggestions) {
    return null;
  }

  return (
    <Drawer open={isOpen} onOpenChange={setIsOpen} modal={false}>
      <DrawerTrigger asChild>
        <Button className="group flex items-center gap-2 rounded-sm border border-white/5 bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-500/20 hover:text-blue-300">
          Tool Suggestion
        </Button>
      </DrawerTrigger>
      <DrawerContent 
        className="flex flex-col  text-slate-100 border border-white/10 shadow-[0_40px_140px_rgba(1,6,22,0.9)]" 
        overlay={false}
        defaultSize={30}
        minSize={25}
        maxSize={70}
      >
        <div className="h-full w-full flex flex-col px-2 ">
          <DrawerHeader className="pb-2 text-slate-100 px-4 mt-2">
          <DrawerTitle className="text-2xl font-semibold text-white">{techniqueLabel}</DrawerTitle>
          <DrawerDescription className="flex flex-wrap items-center justify-between gap-3 text-slate-400 ">
            <span>
              Auto-curated stack for <span className="font-semibold text-slate-100">{activeProfileName}</span>
            </span>
          </DrawerDescription>
        </DrawerHeader>
        <div className="flex-1 overflow-y-auto px-0 pb-6">
          <div className="flex flex-col gap-4">
            <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#05122d]/90 via-[#030a18] to-[#010409] p-4 shadow-xl shadow-black/50">
              <div className="mb-3 flex flex-col gap-1">
                <p className="text-sm font-semibold text-slate-100">Need an updated tool stack?</p>
                <p className="text-xs text-slate-400">
                  Share the mission context you want to focus on. We send your note as the{' '}
                  <span className="font-semibold">target_context</span> field.
                </p>
              </div>
              <textarea
                className="min-h-[120px] w-full rounded-lg border border-white/10 bg-[#020c1c] p-3 text-sm text-slate-100 outline-none transition focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-500/20 disabled:cursor-not-allowed disabled:opacity-60 placeholder:text-slate-500"
                placeholder="Example: Need tooling to support covert discovery on staging CI/CD plus cloud pivot options."
                value={targetContext}
                onChange={(event) => setTargetContext(event.target.value)}
                disabled={isSubmitting}
              />
              <div className="mt-3 flex flex-wrap items-center justify-end gap-2">
                <Button
                  size="sm"
                  onClick={handleSubmitSuggestion}
                  disabled={isSubmitting || !targetContext.trim()}
                  className="rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-lg shadow-emerald-500/30 hover:from-emerald-400 hover:to-cyan-400"
                >
                  {isSubmitting ? 'Sending…' : 'Send to AI'}
                </Button>
              </div>
              {submissionError && (
                <div className="mt-3 rounded-md border border-red-400/40 bg-red-950/40 px-3 py-2 text-xs text-red-200">
                  {submissionError}
                </div>
              )}
            </div>

            {submissionResult?.suggestions && (
              <div className="rounded-2xl border border-emerald-400/40 bg-emerald-500/10 p-4 shadow-xl shadow-emerald-500/30" data-color-mode="dark">
                <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-emerald-200">
                  Latest AI response
                </div>
                <div className="prose prose-invert max-w-none text-sm text-emerald-50">
                  <MDEditor.Markdown source={submissionResult.suggestions} />
                </div>
              </div>
            )}

            <div className="rounded-2xl border border-white/10 bg-[#030a16]/90 p-4 shadow-xl shadow-black/60">
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-100">Previous requests</p>
                  <p className="text-xs text-slate-400">
                    Loaded from {`/ai/attack-plan/${activeProfileId}?path=${techniqueContext.pathKey}`}
                  </p>
                </div>
              </div>

              {historyLoading && (
                <p className="text-sm text-slate-400">Syncing the tool suggestion history…</p>
              )}

              {!historyLoading && historyError && (
                <div className="rounded-md border border-red-400/40 bg-red-950/40 px-3 py-2 text-xs text-red-200">
                  {historyError}
                </div>
              )}

              {!historyLoading && !historyError && historyEntries.length === 0 && (
                <p className="text-sm text-slate-400">
                  No historical runs yet for this path. Submit a context above to seed the timeline.
                </p>
              )}

            {!historyLoading && !historyError && historyEntries.length > 0 && (
              <Accordion type="single" collapsible className="w-full space-y-4">
                {historyEntries.map((entry, index) => {
                  const value = entry._id ?? `${entry.path}-${entry.updatedAt ?? index}`;
                  const timestamp = formatTimestamp(entry.generatedAt ?? entry.createdAt ?? entry.updatedAt);
                  return (
                    <AccordionItem
                      key={value}
                      value={value}
                      className="rounded-lg border border-white/5 bg-[#050f22]/80 px-4 text-slate-100"
                    >
                      <AccordionTrigger className="py-3 text-left text-sm font-semibold text-slate-100 hover:no-underline">
                        <div className="flex w-full flex-col gap-1 text-xs text-slate-400">
                          <span className="text-sm font-semibold text-white">{entry.path}</span>
                          <span>{timestamp}</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="space-y-4 pb-4">
                        {entry.content && (
                          <div className="prose prose-invert max-w-none text-sm text-slate-100" data-color-mode="dark">
                            <MDEditor.Markdown source={entry.content} />
                          </div>
                        )}
                        {Array.isArray(entry.refinementHistory) && entry.refinementHistory.length > 0 && (
                          <div className="space-y-3 rounded-md border border-white/10 bg-[#081630] p-3">
                            <div className="text-xs font-semibold uppercase text-slate-300">Refinement history</div>
                            {entry.refinementHistory.map((refinement, refIndex) => (
                              <div
                                key={refinement._id ?? `${entry._id}-ref-${refIndex}`}
                                className="space-y-2 rounded border border-white/5 bg-[#0a1c3c] p-3"
                              >
                                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-wide text-slate-400">
                                  <span>Refinement #{refIndex + 1}</span>
                                  <span>{formatTimestamp(refinement.refinedAt)}</span>
                                </div>
                                {refinement.feedback && (
                                  <p className="text-xs text-slate-200">
                                    <span className="font-semibold">Feedback:</span> {refinement.feedback}
                                  </p>
                                )}
                                {refinement.refinedContent && (
                                  <div className="prose prose-invert max-w-none text-sm text-slate-100" data-color-mode="dark">
                                    <MDEditor.Markdown source={refinement.refinedContent} />
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        )}
                      </AccordionContent>
                    </AccordionItem>
                  );
                })}
              </Accordion>
            )}
            </div>
          </div>
        </div>
        </div>
      </DrawerContent>
    </Drawer>
  );
};

export default ToolSuggestionDrawer;
