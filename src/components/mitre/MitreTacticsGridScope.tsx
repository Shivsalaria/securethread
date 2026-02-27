import React, { useState, useRef, useEffect, useCallback } from 'react';
import { MitreDataset, MitreTechnique, MitreTactic } from '@/redux/types/Mitre';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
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
import {
  ChevronDown,
  ChevronRight,
  Pencil,
  StickyNote,
  X,
  Check,
  Loader2,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// ─── Types ───────────────────────────────────────────────────────────────────

interface NoteTarget {
  type: 'technique' | 'subtechnique';
  tacticIndex: number;
  techniqueIndex: number;
  subIndex?: number;
  name: string;
  id: string;
  currentNote: string;
}

interface MitreTacticsGridScopeProps {
  data: MitreDataset | null;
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
      className={className}
    />
  );
};

// ─── Note Dialog ─────────────────────────────────────────────────────────────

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
                <div
                  className="max-h-[200px] overflow-y-auto rounded-md bg-[#13131c]/60 border border-gray-800 px-3 py-2.5"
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

// ─── Main Component ───────────────────────────────────────────────────────────

const MitreTacticsGridScope: React.FC<MitreTacticsGridScopeProps> = ({
  data,
  expandedTactics,
  expandedTechniques,
  onToggleTactic,
  onToggleTechniqueExpansion,
  onToggleTechnique,
  onToggleSubTechnique,
  onUpdateTechniqueNote,
  onUpdateSubTechniqueNote,
}) => {
  const [noteTarget, setNoteTarget] = useState<NoteTarget | null>(null);
  const [loadingKeys, setLoadingKeys] = useState<Set<string>>(new Set());

  const addLoading = (key: string) =>
    setLoadingKeys((prev) => new Set(prev).add(key));
  const removeLoading = (key: string) =>
    setLoadingKeys((prev) => { const s = new Set(prev); s.delete(key); return s; });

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

  if (!data) {
    return (
      <div className="col-span-full text-center text-gray-400 py-12">
        Please select a profile to view MITRE Navigator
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
      setNoteTarget((prev) => (prev ? { ...prev, currentNote: note } : null));
    } else if (noteTarget.type === 'subtechnique' && noteTarget.subIndex !== undefined) {
      onUpdateSubTechniqueNote?.(
        noteTarget.tacticIndex,
        noteTarget.techniqueIndex,
        noteTarget.subIndex,
        note,
      );
      setNoteTarget((prev) => (prev ? { ...prev, currentNote: note } : null));
    }
  };

  const renderSubTechniques = (
    tacticIndex: number,
    techIndex: number,
    technique: MitreTechnique,
  ) => {
    const key = `${tacticIndex}-${techIndex}`;
    const isExpanded = expandedTechniques[key];
    if (!technique.sub_techniques?.length) return null;

    const completedSubs = technique.sub_techniques.filter((sub) => sub.inScope ?? false).length;
    const totalSubs = technique.sub_techniques.length;

    return (
      <div className="mt-2 space-y-1">
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onToggleTechniqueExpansion(key);
          }}
          className="flex items-center gap-1.5 text-xs text-[#c4da35] hover:text-[#818cf8] transition-colors px-2 py-1 rounded hover:bg-[#6366f1]/10"
        >
          {isExpanded ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
          <span>
            {completedSubs}/{totalSubs} sub-techniques
          </span>
        </button>

        {isExpanded && (
          <div className=" mt-1 space-y-1 border-l-2 border-[#6366f1]/30 pl-6">
            {technique.sub_techniques.map((sub, subIndex) => {
              const hasNote = !!sub.note?.trim();
              const subLoadingKey = `sub-${tacticIndex}-${techIndex}-${subIndex}`;
              const isSubLoading = loadingKeys.has(subLoadingKey);
              return (
                <div
                  key={`${key}-${subIndex}`}
                  className={cn(
                    'flex items-start gap-2 py-1.5 px-2 rounded hover:bg-[#2d2d39]/50 transition-colors group',
                    sub.inScope && 'bg-green-500/10',
                    isSubLoading && 'opacity-70',
                  )}
                >
                  <ScopeCheckbox
                    checked={sub.inScope ?? false}
                    loading={isSubLoading}
                    disabled={isSubLoading}
                    onCheckedChange={() =>
                      void handleToggleSubTechnique(tacticIndex, techIndex, subIndex)
                    }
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
                            : 'opacity-0 group-hover:opacity-100 text-gray-500 border-transparent hover:text-amber-400 hover:border-amber-500/30 hover:bg-amber-500/5',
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

  const renderTechniques = (tactic: MitreTactic, tacticIndex: number) => {
    const tacticKey = `${tacticIndex}-${tactic.tactic}`;
    const isExpanded = expandedTactics[tacticKey] !== false;
    if (!isExpanded) return null;

    return (
      <div className="space-y-1 mt-2">
        {tactic.sub_tactics.map((technique, techIndex) => {
          const key = `${tacticIndex}-${techIndex}`;
          const hasSubs = technique.sub_techniques?.length > 0;
          const totalSubs = technique.sub_techniques?.length ?? 0;
          const completedSubs =
            technique.sub_techniques?.filter((sub) => sub.inScope ?? false).length ?? 0;
          const hasNote = !!technique.note?.trim();
          const techLoadingKey = `tech-${tacticIndex}-${techIndex}`;
          const isTechLoading = loadingKeys.has(techLoadingKey);

          return (
            <div
              key={key}
              className={cn(
                'rounded-md border transition-all group',
                technique.inScope
                  ? 'bg-green-500/10 border-green-500/30'
                  : 'bg-[#2d2d39]/50 border-gray-800/50 hover:border-gray-700',
                isTechLoading && 'opacity-70',
              )}
            >
              <div className="p-2.5">
                <div className="flex items-start gap-2.5">
                  <ScopeCheckbox
                    checked={technique.inScope ?? false}
                    loading={isTechLoading}
                    disabled={isTechLoading}
                    onCheckedChange={() => void handleToggleTechnique(tacticIndex, techIndex)}
                    className="mt-1"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <div className="flex-1 min-w-0">
                        <h4
                          className={cn(
                            'text-sm font-semibold leading-tight mb-0.5',
                            technique.inScope ? 'text-green-400' : 'text-white',
                          )}
                        >
                          {technique.technique_name}
                        </h4>
                        <Badge
                          variant="outline"
                          className="text-[10px] px-1.5 py-0 h-4 text-gray-400 border-gray-800 mt-0.5"
                        >
                          {technique.techniqueId}
                        </Badge>
                      </div>

                      <div className="flex items-center gap-2 flex-shrink-0">
                        {hasSubs && (
                          <span className="text-xs text-gray-400 whitespace-nowrap">
                            {completedSubs}/{totalSubs}
                          </span>
                        )}

                        {/* Note button */}
                        <button
                          type="button"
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
                              : 'opacity-0 group-hover:opacity-100 text-gray-500 border-transparent hover:text-amber-400 hover:border-amber-500/30 hover:bg-amber-500/5',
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
                        {renderSubTechniques(tacticIndex, techIndex, technique)}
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

      <div className="w-full -mx-4 px-3">
        <div
          className="mitre-horizontal-scroll overflow-x-auto overflow-y-hidden scroll-smooth pb-2"
          style={{
            width: '100%',
            WebkitOverflowScrolling: 'touch',
            scrollbarWidth: 'thin',
            scrollbarColor: 'rgba(75, 85, 99, 0.8) rgba(31, 41, 55, 0.5)',
          }}
        >
          <div className="inline-flex gap-4 pb-4 min-w-max px-1">
            {data.techniques.map((tactic, index) => {
              const key = `${index}-${tactic.tactic}`;
              const isExpanded = expandedTactics[key] !== false;
              const totalTechniques = tactic.sub_tactics.length;

              return (
                <Card
                  key={key}
                  className={cn(
                    'w-90 flex-shrink-0 bg-[#1d1d26] border-0 shadow-lg',
                    'flex flex-col h-[calc(100vh-300px)] min-h-[600px]',
                  )}
                >
                  <CardHeader
                    className={cn(
                      'pb-3 border-b border-gray-800 cursor-pointer transition-colors',
                      'hover:bg-[#2d2d39]/50',
                      isExpanded && 'bg-[#2d2d39]/30',
                    )}
                    onClick={() => onToggleTactic(key)}
                  >
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-bold text-white mb-1 leading-tight">
                          {tactic.tactic}
                        </h3>
                        <p className="text-xs text-gray-400">
                          {totalTechniques} technique{totalTechniques !== 1 ? 's' : ''}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        {isExpanded ? (
                          <ChevronDown className="h-4 w-4 text-gray-400" />
                        ) : (
                          <ChevronRight className="h-4 w-4 text-gray-400" />
                        )}
                      </div>
                    </div>
                    <div className="space-y-2" />
                  </CardHeader>

                  <CardContent className="flex-1 overflow-y-auto p-3">
                    <ScrollArea className="h-full">
                      {renderTechniques(tactic, index)}
                      {!isExpanded && (
                        <div className="text-center text-gray-500 text-sm py-8">
                          Click header to expand
                        </div>
                      )}
                    </ScrollArea>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default MitreTacticsGridScope;
