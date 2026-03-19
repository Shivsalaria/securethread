import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { AtlasDataset, AtlasTechnique, AtlasTactic } from '@/redux/types/Atlas';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { ChevronDown, ChevronRight, Pencil, StickyNote, X, Check, Loader2, CheckCircle2, Shield, Layers, Search, Filter, Lock } from 'lucide-react';
import { cn } from '@/lib/utils';

interface NoteTarget {
  type: 'technique' | 'subtechnique';
  tacticIndex: number;
  techniqueIndex: number;
  subIndex?: number;
  name: string;
  id: string;
  currentNote: string;
}

interface AtlasTacticsGridScopeProps {
  data: AtlasDataset | null;
  expandedTactics: Record<string, boolean>;
  expandedTechniques: Record<string, boolean>;
  onToggleTactic: (key: string) => void;
  onToggleTechniqueExpansion: (key: string) => void;
  onToggleTechnique: (tacticIndex: number, techniqueIndex: number) => Promise<void> | void;
  onToggleSubTechnique: (
    tacticIndex: number,
    techniqueIndex: number,
    subIndex: number,
  ) => Promise<void> | void;
  onUpdateTechniqueNote?: (tacticIndex: number, techniqueIndex: number, note: string) => void;
  onUpdateSubTechniqueNote?: (
    tacticIndex: number,
    techniqueIndex: number,
    subIndex: number,
    note: string,
  ) => void;
  onMarkTechniqueCompleted?: (tacticIndex: number, techniqueIndex: number) => Promise<void> | void;
  forceInScopeOnly?: boolean;
  hideScopeControls?: boolean;
  isReadOnly?: boolean;
  showTacticCompletion?: boolean;
  showTechniqueCompletion?: boolean;
}

// ─── Scope Checkbox with loader ──────────────────────────────────────────────

const ScopeCheckbox: React.FC<{
  checked: boolean;
  loading: boolean;
  disabled?: boolean;
  className?: string;
  onCheckedChange: () => void;
}> = ({ checked, loading, disabled, className, onCheckedChange }) => {
  if (loading) {
    return (
      <div className={cn('flex items-center justify-center', className)}>
        <Loader2 className="h-4 w-4 animate-spin text-[#6366f1]" />
      </div>
    );
  }
  return (
    <Checkbox
      checked={checked}
      onCheckedChange={onCheckedChange}
      disabled={disabled}
      className={cn(
        'h-4 w-4 rounded-sm border-slate-500 bg-slate-800/90',
        'data-[state=checked]:bg-emerald-500 data-[state=checked]:border-emerald-400',
        'data-[state=checked]:text-white',
        'focus-visible:ring-2 focus-visible:ring-emerald-400/40 focus-visible:ring-offset-0',
        className,
      )}
    />
  );
};

// ─── Note Dialog ────────────────────────────────────────────────────────────

interface NoteDialogProps {
  target: NoteTarget | null;
  onClose: () => void;
  onSave: (note: string) => void;
}

const NoteDialog: React.FC<NoteDialogProps> = ({ target, onClose, onSave }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (target) {
      setDraft(target.currentNote);
      // If no note yet, start directly in edit mode
      setIsEditing(!target.currentNote.trim());
    }
  }, [target]);

  useEffect(() => {
    if (isEditing) {
      setTimeout(() => {
        textareaRef.current?.focus();
        const len = textareaRef.current?.value.length ?? 0;
        textareaRef.current?.setSelectionRange(len, len);
      }, 50);
    }
  }, [isEditing]);

  const handleSave = () => {
    onSave(draft.trim());
    setIsEditing(false);
  };

  const handleCancel = () => {
    setDraft(target?.currentNote ?? '');
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') handleCancel();
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) handleSave();
  };

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      setIsEditing(false);
      onClose();
    }
  };

  return (
    <Dialog open={!!target} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md bg-[#1d1d26] border border-gray-700/60 text-white p-0 overflow-hidden">
        {/* Header */}
        <DialogHeader className="px-5 pt-5 pb-3 border-b border-gray-700/50">
          <div className="flex items-start gap-3 pr-6">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-amber-500/15 border border-amber-500/30 flex-shrink-0 mt-0.5">
              <StickyNote className="h-4 w-4 text-amber-400" />
            </div>
            <div className="flex-1 min-w-0">
              <DialogTitle className="text-sm font-semibold text-white leading-snug">
                {target?.name}
              </DialogTitle>
              <p className="text-[10px] text-gray-400 mt-0.5 font-mono">{target?.id}</p>
            </div>
          </div>
        </DialogHeader>

        {/* Body */}
        <div className="px-5 py-4">
          {isEditing ? (
            <div className="space-y-2">
              <label className="text-[10px] font-medium uppercase tracking-wider text-amber-400/80">
                Edit Note
              </label>
              <textarea
                ref={textareaRef}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Write your note here…"
                rows={5}
                className="w-full resize-none rounded-md bg-[#13131c] border border-gray-700 text-sm text-gray-200 placeholder-gray-600 px-3 py-2.5 focus:outline-none focus:border-amber-500/60 focus:ring-1 focus:ring-amber-500/20 transition-colors leading-relaxed"
              />
              <p className="text-[10px] text-gray-600">Ctrl + Enter to save · Esc to cancel</p>
            </div>
          ) : (
            <div className="space-y-2">
              <label className="text-[10px] font-medium uppercase tracking-wider text-gray-500">
                Note
              </label>
              {target?.currentNote.trim() ? (
                <div className="max-h-[200px] overflow-y-auto rounded-md bg-[#13131c]/60 border border-gray-800 px-3 py-2.5"
                  style={{ scrollbarWidth: 'thin', scrollbarColor: 'rgba(75,85,99,0.6) transparent' }}
                >
                  <p className="text-sm text-gray-200 leading-relaxed whitespace-pre-wrap break-all">
                    {target.currentNote}
                  </p>
                </div>
              ) : (
                <p className="text-sm text-gray-600 italic py-2">No note added yet.</p>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <DialogFooter className="px-5 pb-5 pt-3 border-t border-gray-700/50 flex items-center justify-between sm:justify-between">
          {isEditing ? (
            <>
              <button
                type="button"
                onClick={handleCancel}
                className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md border border-gray-700 text-gray-400 hover:text-gray-200 hover:border-gray-600 hover:bg-gray-800/50 transition-colors"
              >
                <X className="h-3.5 w-3.5" />
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md border border-amber-500/50 bg-amber-500/10 text-amber-400 hover:bg-amber-500/20 hover:border-amber-400 transition-colors font-medium"
              >
                <Check className="h-3.5 w-3.5" />
                Save Note
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={onClose}
                className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md border border-gray-700 text-gray-400 hover:text-gray-200 hover:border-gray-600 hover:bg-gray-800/50 transition-colors"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md border border-gray-700 bg-[#2d2d39] text-gray-300 hover:text-white hover:border-gray-600 hover:bg-[#3a3a4d] transition-colors font-medium"
              >
                <Pencil className="h-3.5 w-3.5" />
                {target?.currentNote.trim() ? 'Edit Note' : 'Add Note'}
              </button>
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

// ─── Main Component ──────────────────────────────────────────────────────────

const AtlasTacticsGridScope: React.FC<AtlasTacticsGridScopeProps> = ({
  data,
  expandedTactics,
  expandedTechniques,
  onToggleTactic,
  onToggleTechniqueExpansion,
  onToggleTechnique,
  onToggleSubTechnique,
  onUpdateTechniqueNote,
  onUpdateSubTechniqueNote,
  onMarkTechniqueCompleted,
  forceInScopeOnly = false,
  hideScopeControls = false,
  isReadOnly = false,
  showTacticCompletion = false,
  showTechniqueCompletion = false,
}) => {
  const [noteTarget, setNoteTarget] = useState<NoteTarget | null>(null);
  const [loadingKeys, setLoadingKeys] = useState<Set<string>>(new Set());
  const [searchQuery, setSearchQuery] = useState('');
  const [showInScopeOnly, setShowInScopeOnly] = useState(forceInScopeOnly);
  const [selectedTacticIndex, setSelectedTacticIndex] = useState<number | null>(null);
  const [completedTactics, setCompletedTactics] = useState<Record<number, boolean>>({});
  void expandedTactics;
  void onToggleTactic;

  const addLoading = (key: string) =>
    setLoadingKeys((prev) => new Set(prev).add(key));
  const removeLoading = (key: string) =>
    setLoadingKeys((prev) => { const s = new Set(prev); s.delete(key); return s; });

  const normalizedQuery = searchQuery.trim().toLowerCase();

  useEffect(() => {
    if (forceInScopeOnly) {
      setShowInScopeOnly(true);
    }
  }, [forceInScopeOnly]);

  const filteredTactics = useMemo(() => {
    if (!data) return [];

    return data.techniques
      .map((tactic, tacticIndex) => {
        const tacticMatch = tactic.tactic.toLowerCase().includes(normalizedQuery);

        const techniques = tactic.sub_tactics
          .map((technique, techIndex) => {
            const allSubEntries = (technique.sub_techniques ?? []).map((sub, subIndex) => ({ sub, subIndex }));
            const matchingSubs = allSubEntries.filter(({ sub }) => {
              const subText = `${sub.subtechnique_name} ${sub.subtechniqueId ?? ''}`.toLowerCase();
              return subText.includes(normalizedQuery);
            });

            const techniqueMatch =
              tacticMatch ||
              `${technique.technique_name} ${technique.techniqueId ?? ''}`.toLowerCase().includes(normalizedQuery);

            const hasAnyInScope =
              (technique.inScope ?? false) ||
              allSubEntries.some(({ sub }) => sub.inScope ?? false);

            const matchesScope = !showInScopeOnly || hasAnyInScope;
            const matchesQuery = !normalizedQuery || techniqueMatch || matchingSubs.length > 0;

            if (!matchesScope || !matchesQuery) return null;

            const visibleSubs = allSubEntries.filter(({ sub }) => {
              const subMatchesScope = !showInScopeOnly || (sub.inScope ?? false);
              const subMatchesQuery =
                !normalizedQuery ||
                techniqueMatch ||
                `${sub.subtechnique_name} ${sub.subtechniqueId ?? ''}`.toLowerCase().includes(normalizedQuery);
              return subMatchesScope && subMatchesQuery;
            });

            return { technique, techIndex, visibleSubs };
          })
          .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

        if (techniques.length === 0) return null;
        return { tactic, tacticIndex, techniques };
      })
      .filter((entry): entry is NonNullable<typeof entry> => entry !== null);
  }, [data, normalizedQuery, showInScopeOnly]);

  const totalTechniques = useMemo(
    () => data?.techniques.reduce((sum, tactic) => sum + tactic.sub_tactics.length, 0) ?? 0,
    [data],
  );

  const totalInScope = useMemo(
    () =>
      data?.techniques.reduce(
        (sum, tactic) => sum + tactic.sub_tactics.filter((technique) => technique.inScope ?? false).length,
        0,
      ) ?? 0,
    [data],
  );

  const visibleTechniqueCount = useMemo(
    () => filteredTactics.reduce((sum, tactic) => sum + tactic.techniques.length, 0),
    [filteredTactics],
  );

  useEffect(() => {
    if (filteredTactics.length === 0) {
      setSelectedTacticIndex(null);
      return;
    }
    if (
      selectedTacticIndex === null ||
      !filteredTactics.some((entry) => entry.tacticIndex === selectedTacticIndex)
    ) {
      setSelectedTacticIndex(filteredTactics[0].tacticIndex);
    }
  }, [filteredTactics, selectedTacticIndex]);

  const handleToggleTechnique = useCallback(
    async (tacticIndex: number, techniqueIndex: number) => {
      const key = `tech-${tacticIndex}-${techniqueIndex}`;
      addLoading(key);
      try {
        await onToggleTechnique(tacticIndex, techniqueIndex);
      } finally {
        removeLoading(key);
      }
    },
    [onToggleTechnique],
  );

  const handleToggleSubTechnique = useCallback(
    async (tacticIndex: number, techniqueIndex: number, subIndex: number) => {
      const key = `sub-${tacticIndex}-${techniqueIndex}-${subIndex}`;
      addLoading(key);
      try {
        await onToggleSubTechnique(tacticIndex, techniqueIndex, subIndex);
      } finally {
        removeLoading(key);
      }
    },
    [onToggleSubTechnique],
  );

  const handleMarkTechniqueCompleted = useCallback(
    async (tacticIndex: number, techniqueIndex: number) => {
      if (!onMarkTechniqueCompleted) return;
      const key = `complete-${tacticIndex}-${techniqueIndex}`;
      addLoading(key);
      try {
        await onMarkTechniqueCompleted(tacticIndex, techniqueIndex);
      } finally {
        removeLoading(key);
      }
    },
    [onMarkTechniqueCompleted],
  );

  if (!data) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-200px)]">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>
          <div className="relative px-8 py-12 bg-slate-950/80 backdrop-blur-xl rounded-2xl border border-white/10">
            <div className="flex flex-col items-center gap-4">
              <Shield className="h-16 w-16 text-purple-400 opacity-50" />
              <p className="text-lg font-medium text-slate-300">
                Please select a profile to view Attack Ai Navigator
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const openTechniqueNote = (
    e: React.MouseEvent,
    tacticIndex: number,
    techniqueIndex: number,
    name: string,
    id: string,
    note: string,
  ) => {
    e.stopPropagation();
    setNoteTarget({ type: 'technique', tacticIndex, techniqueIndex, name, id, currentNote: note });
  };

  const openSubTechniqueNote = (
    e: React.MouseEvent,
    tacticIndex: number,
    techniqueIndex: number,
    subIndex: number,
    name: string,
    id: string,
    note: string,
  ) => {
    e.stopPropagation();
    setNoteTarget({
      type: 'subtechnique',
      tacticIndex,
      techniqueIndex,
      subIndex,
      name,
      id,
      currentNote: note,
    });
  };

  const handleSaveNote = (note: string) => {
    if (!noteTarget) return;
    if (noteTarget.type === 'technique') {
      onUpdateTechniqueNote?.(noteTarget.tacticIndex, noteTarget.techniqueIndex, note);
      // Update local state so dialog reflects new note immediately
      setNoteTarget((prev) => prev ? { ...prev, currentNote: note } : null);
    } else if (noteTarget.type === 'subtechnique' && noteTarget.subIndex !== undefined) {
      onUpdateSubTechniqueNote?.(
        noteTarget.tacticIndex,
        noteTarget.techniqueIndex,
        noteTarget.subIndex,
        note,
      );
      setNoteTarget((prev) => prev ? { ...prev, currentNote: note } : null);
    }
  };

  const renderSubTechniques = (
    tacticIndex: number,
    techIndex: number,
    technique: AtlasTechnique,
    visibleSubs?: Array<{ sub: any; subIndex: number }>,
  ) => {
    const key = `${tacticIndex}-${techIndex}`;
    const isExpanded = expandedTechniques[key];
    if (!technique.sub_techniques?.length) return null;

    const completedSubs = technique.sub_techniques.filter((sub) => sub.inScope ?? false).length;
    const totalSubs = technique.sub_techniques.length;
    const isTechniqueLocked = !!technique.scopeCompleted;

    return (
      <div className="mt-2 space-y-1.5">
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onToggleTechniqueExpansion(key);
          }}
          className="flex items-center gap-1.5 text-xs text-emerald-300 hover:text-cyan-300 transition-colors px-2 py-1 rounded-md hover:bg-cyan-500/10 border border-transparent hover:border-cyan-500/20 w-fit"
        >
          {isExpanded ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
          <span>
            {completedSubs}/{totalSubs} sub-techniques
          </span>
        </button>

        {isExpanded && (
          <div className="mt-1 space-y-1.5 border-l-2 border-cyan-500/30 pl-5">
            {(visibleSubs ?? technique.sub_techniques.map((sub, subIndex) => ({ sub, subIndex }))).map(({ sub, subIndex }) => {
              const hasNote = !!sub.note?.trim();
              const subLoadingKey = `sub-${tacticIndex}-${techIndex}-${subIndex}`;
              const isSubLoading = loadingKeys.has(subLoadingKey);
              return (
                <div
                  key={`${key}-${subIndex}`}
                  className={cn(
                    'flex items-start gap-2 py-1.5 px-2.5 rounded-md border transition-colors group',
                    'bg-slate-900/50 border-white/10 hover:border-cyan-500/30 hover:bg-cyan-500/10',
                    sub.inScope && 'bg-emerald-500/10 border-emerald-500/30',
                    isSubLoading && 'opacity-70',
                  )}
                >
                  <ScopeCheckbox
                    checked={sub.inScope ?? false}
                    loading={isSubLoading}
                    disabled={isSubLoading || isReadOnly || isTechniqueLocked}
                    onCheckedChange={() => {
                      if (isReadOnly) return;
                      void handleToggleSubTechnique(tacticIndex, techIndex, subIndex);
                    }}
                    className="mt-0.5"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          'text-xs font-medium',
                          sub.inScope ? 'text-green-400' : 'text-gray-300',
                        )}
                      >
                        {sub.subtechnique_name}
                      </span>
                      <Badge
                        variant="outline"
                        className="text-[10px] px-1.5 py-0 h-4 text-gray-400 border-gray-800"
                      >
                        {sub.subtechniqueId}
                      </Badge>

                      {/* Note button */}
                      <button
                        type="button"
                        disabled={isTechniqueLocked}
                        onClick={(e) =>
                          openSubTechniqueNote(
                            e,
                            tacticIndex,
                            techIndex,
                            subIndex,
                            sub.subtechnique_name,
                            sub.subtechniqueId,
                            sub.note ?? '',
                          )
                        }
                        title={hasNote ? 'View / Edit note' : 'Add note'}
                        className={cn(
                          'ml-auto flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] transition-all border',
                          hasNote
                            ? 'text-amber-400 border-amber-500/40 bg-amber-500/10 hover:bg-amber-500/20'
                            : 'text-slate-300 border-slate-600/60 bg-slate-800/70 hover:text-amber-300 hover:border-amber-500/30 hover:bg-amber-500/10',
                          isTechniqueLocked && 'opacity-50 cursor-not-allowed hover:bg-slate-800/70 hover:text-slate-300',
                        )}
                      >
                        {hasNote && <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />}
                        <StickyNote className="h-3 w-3" />
                        <span>{hasNote ? 'View / Edit note' : 'Add note'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  const renderTechniques = (
    tactic: AtlasTactic,
    tacticIndex: number,
    filteredTechniques?: Array<{ technique: AtlasTechnique; techIndex: number; visibleSubs: Array<{ sub: any; subIndex: number }> }>,
  ) => {
    return (
      <div className="space-y-2 mt-2">
        {(filteredTechniques ?? tactic.sub_tactics.map((technique, techIndex) => ({
          technique,
          techIndex,
          visibleSubs: (technique.sub_techniques ?? []).map((sub, subIndex) => ({ sub, subIndex })),
        }))).map(({ technique, techIndex, visibleSubs }) => {
          const key = `${tacticIndex}-${techIndex}`;
          const hasSubs = technique.sub_techniques?.length > 0;
          const totalSubs = technique.sub_techniques?.length ?? 0;
          const completedSubs =
            technique.sub_techniques?.filter((sub) => sub.inScope ?? false).length ?? 0;
          const hasNote = !!technique.note?.trim();
          const isTechniqueLocked = !!technique.scopeCompleted;
          const techLoadingKey = `tech-${tacticIndex}-${techIndex}`;
          const isTechLoading = loadingKeys.has(techLoadingKey);
          const completeLoadingKey = `complete-${tacticIndex}-${techIndex}`;
          const isCompleteLoading = loadingKeys.has(completeLoadingKey);

          return (
            <div
              key={key}
              className={cn(
                'rounded-md border transition-all group backdrop-blur-sm',
                technique.inScope
                  ? 'bg-emerald-500/10 border-emerald-500/30'
                  : 'bg-slate-900/50 border-white/10 hover:border-cyan-500/30 hover:bg-cyan-500/5',
                isTechLoading && 'opacity-70',
              )}
            >
              <div className="p-2.5">
                <div className="flex items-start gap-2.5">
                  <ScopeCheckbox
                    checked={technique.inScope ?? false}
                    loading={isTechLoading}
                    disabled={isTechLoading || isReadOnly || isTechniqueLocked}
                    onCheckedChange={() => {
                      if (isReadOnly) return;
                      void handleToggleTechnique(tacticIndex, techIndex);
                    }}
                    className="mt-1"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <div className="flex-1 min-w-0">
                        <h4
                          className={cn(
                            'text-sm font-semibold leading-tight mb-0.5',
                            technique.inScope ? 'text-emerald-300' : 'text-slate-100',
                          )}
                        >
                          {technique.technique_name}
                        </h4>
                        {isTechniqueLocked && (
                          <div className="inline-flex items-center gap-1 rounded border border-amber-500/40 bg-amber-500/10 px-1.5 py-0.5 text-[10px] text-amber-300">
                            <Lock className="h-3 w-3" />
                            Locked
                          </div>
                        )}
                        <Badge
                          variant="outline"
                          className="text-[10px] px-1.5 py-0 h-4 text-slate-400 border-slate-700 mt-0.5"
                        >
                          {technique.techniqueId}
                        </Badge>
                      </div>

                      <div className="flex items-center gap-2 flex-shrink-0">
                        {hasSubs && (
                          <span className="text-xs text-slate-400 whitespace-nowrap">
                            {completedSubs}/{totalSubs}
                          </span>
                        )}

                        {showTechniqueCompletion && (
                          <button
                            type="button"
                            disabled={isTechniqueLocked || isCompleteLoading}
                            onClick={(e) => {
                              e.stopPropagation();
                              if (isTechniqueLocked) return;
                              void handleMarkTechniqueCompleted(tacticIndex, techIndex);
                            }}
                            className={cn(
                              'flex items-center gap-1.5 rounded px-1.5 py-0.5 text-[10px] transition-all border',
                              isTechniqueLocked
                                ? 'text-amber-300 border-amber-500/40 bg-amber-500/10 cursor-not-allowed'
                                : 'text-emerald-300 border-emerald-500/40 bg-emerald-500/10 hover:bg-emerald-500/20',
                            )}
                          >
                            <Lock className="h-3 w-3" />
                            <span>{isTechniqueLocked ? 'Locked' : 'Scope completed'}</span>
                          </button>
                        )}

                        {/* Note button */}
                        <button
                          type="button"
                          disabled={isTechniqueLocked}
                          onClick={(e) =>
                            openTechniqueNote(
                              e,
                              tacticIndex,
                              techIndex,
                              technique.technique_name,
                              technique.techniqueId,
                              technique.note ?? '',
                            )
                          }
                          title={hasNote ? 'View / Edit note' : 'Add note'}
                      className={cn(
                          'flex items-center gap-1.5 rounded px-1.5 py-0.5 text-[10px] transition-all border',
                          hasNote
                            ? 'text-amber-400 border-amber-500/40 bg-amber-500/10 hover:bg-amber-500/20'
                            : 'text-slate-300 border-slate-600/60 bg-slate-800/70 hover:text-amber-300 hover:border-amber-500/30 hover:bg-amber-500/10',
                          isTechniqueLocked && 'opacity-50 cursor-not-allowed hover:bg-slate-800/70 hover:text-slate-300',
                        )}
                      >
                          {hasNote && <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />}
                          <StickyNote className="h-3 w-3" />
                          <span>{hasNote ? 'Note' : 'Add note'}</span>
                        </button>
                      </div>
                    </div>

                    {hasSubs && (
                      <div className="mt-2 space-y-1.5">
                        {renderSubTechniques(tacticIndex, techIndex, technique, visibleSubs)}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <>
      <NoteDialog
        target={noteTarget}
        onClose={() => setNoteTarget(null)}
        onSave={handleSaveNote}
      />

      <div className="w-full">
        <div className="mb-3 rounded-md border border-white/10 bg-slate-950/40 backdrop-blur-xl px-4 py-3">
          <div className="flex flex-wrap items-center gap-3 justify-between">
            <div className="flex items-center gap-2 text-xs">
              <span className="dashboard-pill dashboard-pill-info">
                Techniques: <span className="dashboard-pill-value">{visibleTechniqueCount}/{totalTechniques}</span>
              </span>
              <span className="dashboard-pill dashboard-pill-success">
                In Scope: <span className="dashboard-pill-value">{totalInScope}</span>
              </span>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <div className="relative">
                <Search className="h-3.5 w-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search tactic / technique / id"
                  className="h-8 w-64 rounded-md bg-slate-900/70 border border-slate-700/70 pl-8 pr-3 text-xs text-slate-100 placeholder:text-slate-500 outline-none focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20"
                />
              </div>

              {!hideScopeControls && (
                <>
                  <button
                    type="button"
                    onClick={() => setShowInScopeOnly((prev) => !prev)}
                    className={cn(
                      'h-8 px-3 rounded-md border text-xs inline-flex items-center gap-1.5 transition-colors',
                      showInScopeOnly
                        ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                        : 'bg-slate-900/70 border-slate-700/70 text-slate-300 hover:border-cyan-500/40 hover:text-cyan-300',
                    )}
                  >
                    <Filter className="h-3.5 w-3.5" />
                    In Scope Only
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setShowInScopeOnly(forceInScopeOnly);
                    }}
                    className="h-8 px-3 rounded-md border border-slate-700/70 bg-slate-900/70 text-slate-300 text-xs hover:border-cyan-500/40 hover:text-cyan-300 transition-colors"
                  >
                    Reset
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="relative group">
          <div className="absolute -inset-0.5 rounded-md blur-xs opacity-40"></div>
          <div className="relative bg-slate-950/40 backdrop-blur-xl rounded-md border border-white/10 overflow-hidden">
            <ScrollArea className="h-[calc(100vh-170px)]">
              <div className="min-w-full">
                <div
                  className="sticky top-0 z-10 grid border-b backdrop-blur-xl"
                  style={{ gridTemplateColumns: '300px minmax(0, 1fr)' }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/90 to-slate-900/95 backdrop-blur-xl border-b border-white/5"></div>
                  <div className="relative px-6 py-4 flex items-center gap-3 border-r border-white/10">
                    <div className="p-2 bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 rounded-lg border border-emerald-500/20">
                      <Shield className="h-4 w-4 text-emerald-400" />
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                        Tactics
                      </div>
                      <div className="text-[10px] text-slate-400 mt-0.5">
                        Click to view details
                      </div>
                    </div>
                  </div>
                  <div className="relative px-6 py-4 flex items-center gap-3">
                    <div className="p-2 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-lg border border-blue-500/20">
                      <Layers className="h-4 w-4 text-blue-400" />
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                        Techniques
                      </div>
                      <div className="text-[10px] text-slate-400 mt-0.5">
                        Selected tactic details
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid border-b border-white/5" style={{ gridTemplateColumns: '300px minmax(0, 1fr)' }}>
                  <div className="border-r border-white/10 p-3 space-y-2">
                    {filteredTactics.map(({ tactic, tacticIndex }) => {
                      const totalTechniques = tactic.sub_tactics.length;
                      const inScopeCount = tactic.sub_tactics.filter((tech) => tech.inScope ?? false).length;
                      const completionPercentage = totalTechniques > 0 ? Math.round((inScopeCount / totalTechniques) * 100) : 0;
                      const isSelected = selectedTacticIndex === tacticIndex;
                      const isTacticCompleted = completedTactics[tacticIndex] || completionPercentage === 100;

                      return (
                        <div
                          key={`${tacticIndex}-${tactic.tactic}`}
                          role="button"
                          tabIndex={0}
                          onClick={() => setSelectedTacticIndex(tacticIndex)}
                          onKeyDown={(event) => {
                            if (event.key === 'Enter' || event.key === ' ') {
                              event.preventDefault();
                              setSelectedTacticIndex(tacticIndex);
                            }
                          }}
                          className={cn(
                            'w-full relative px-3 py-3 rounded-md border text-left transition-all',
                            isSelected
                              ? 'bg-emerald-500/15 border-emerald-500/40'
                              : 'bg-slate-900/50 border-white/10 hover:border-cyan-500/30 hover:bg-cyan-500/5',
                          )}
                        >
                          <div className="flex items-start justify-between gap-3 mb-2">
                            <h3 className="text-sm font-semibold text-slate-100 leading-tight">{tactic.tactic}</h3>
                            <div className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                              {completionPercentage}%
                            </div>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-slate-400 mb-2">
                            <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                            <span>{inScopeCount} / {totalTechniques}</span>
                          </div>
                          <div className="h-1.5 bg-slate-800/60 rounded-full overflow-hidden border border-white/5">
                            <div
                              className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full transition-all duration-500"
                              style={{ width: `${completionPercentage}%` }}
                            />
                          </div>
                          {showTacticCompletion && (
                            <div className="mt-2 flex justify-end">
                              <button
                                type="button"
                                onClick={(event) => {
                                  event.stopPropagation();
                                  if (isTacticCompleted || inScopeCount === 0) return;
                                  setCompletedTactics((prev) => ({ ...prev, [tacticIndex]: true }));
                                }}
                                disabled={isTacticCompleted || inScopeCount === 0}
                                className={cn(
                                  'h-7 px-2.5 rounded-md border text-[10px] font-medium transition-colors',
                                  isTacticCompleted
                                    ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300 cursor-not-allowed'
                                    : inScopeCount === 0
                                      ? 'border-slate-700/70 bg-slate-900/60 text-slate-500 cursor-not-allowed'
                                      : 'border-cyan-500/40 bg-cyan-500/10 text-cyan-300 hover:bg-cyan-500/20',
                                )}
                              >
                                {isTacticCompleted ? 'Completed' : 'Mark Completed'}
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="px-6 py-4">
                    {filteredTactics
                      .filter((entry) => entry.tacticIndex === selectedTacticIndex)
                      .map(({ tactic, tacticIndex, techniques }) => (
                        <div key={`selected-${tacticIndex}`}>
                          <div className="mb-2">
                            <span className="dashboard-pill dashboard-pill-info">
                              {tactic.tactic}
                            </span>
                          </div>
                          {renderTechniques(tactic, tacticIndex, techniques)}
                        </div>
                      ))}
                  </div>
                </div>

                {filteredTactics.length === 0 && (
                  <div className="py-16 text-center text-slate-400">
                    <p className="text-sm font-medium">No matching scope items</p>
                    <p className="text-xs text-slate-500 mt-1">Try clearing search or disable "In Scope Only".</p>
                  </div>
                )}
              </div>
            </ScrollArea>
          </div>
        </div>
      </div>
    </>
  );
};

export default AtlasTacticsGridScope;
