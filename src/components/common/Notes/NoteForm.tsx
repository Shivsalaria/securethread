import React, { useRef, useState } from 'react';
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Plus, Upload, X, CheckCircle2, FileText, Image as ImageIcon, Clock } from 'lucide-react';
import { Label } from "@/components/ui/label";

interface NoteFormProps {
  title: string;
  description: string;
  status: string;
  isEditing: boolean;
  attachmentPreview: string | null;
  existingImageUrl?: string;
  attachmentName?: string | null;
  isAttachmentImage?: boolean;
  showAddButton?: boolean;
  onTitleChange: (value: string) => void;
  onDescriptionChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onFileChange: (file: File | null) => void;
  onClearAttachment: () => void;
  onAddNote: () => void;
  onUpdateNote: () => void;
  onCancel: () => void;
}

export const NoteForm: React.FC<NoteFormProps> = ({
  title,
  description,
  status,
  isEditing,
  attachmentPreview,
  existingImageUrl,
  attachmentName,
  isAttachmentImage = true,
  showAddButton = true,
  onTitleChange,
  onDescriptionChange,
  onStatusChange,
  onFileChange,
  onClearAttachment,
  onAddNote,
  onUpdateNote,
  onCancel,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showForm, setShowForm] = useState(false);

  const handleStatusToggle = (checked: boolean) => {
    onStatusChange(checked ? 'completed' : 'in_progress');
  };

  const handleFileClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="space-y-6">
      {/* When we already have data for this path and we're not editing, hide the form and button */}
      {!isEditing && !showAddButton ? null : (
        <>
          {(isEditing || showForm) && (
            <Card className="border border-white/10 bg-gradient-to-br from-[#020617] via-[#020617] to-[#000814] shadow-2xl shadow-black/50 backdrop-blur-sm transition-all duration-300">
              {/* Form Header */}
              <div className="flex items-center justify-between px-5 pt-4 pb-3 border-b border-white/5">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-xl bg-emerald-500/15 border border-emerald-400/40 flex items-center justify-center shadow-[0_0_18px_rgba(16,185,129,0.6)]">
                    <FileText className="h-4 w-4 text-emerald-300" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold tracking-[0.18em] text-emerald-300 uppercase">
                      Finding Composer
                    </span>
                    <span className="text-sm font-medium text-slate-100">
                      {isEditing ? 'Update existing finding' : 'Create a new finding'}
                    </span>
                  </div>
                </div>
                <div className="hidden sm:flex items-center gap-2 rounded-full bg-slate-900/80 px-3 py-1.5 border border-slate-700/70">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.9)]" />
                  <span className="text-[11px] font-medium tracking-wide text-slate-300">
                    {status === 'completed' ? 'Marked as completed' : 'Currently in progress'}
                  </span>
                </div>
              </div>

              {/* Body */}
              <div className="px-5 py-4 space-y-5">
                {/* Title + Description */}
                <div className="grid gap-4 md:grid-cols-[minmax(0,2fr)]">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="note-title" className="text-xs font-semibold tracking-wide text-slate-300 uppercase">
                        Title
                      </Label>
                      <span className="text-[11px] text-slate-500">Give this finding a short, precise title</span>
                    </div>
                    <Input
                      id="note-title"
                      placeholder="e.g. Sensitive debug endpoint exposed on /api/debug"
                      value={title}
                      onChange={(e) => onTitleChange(e.target.value)}
                      className="w-full h-11 rounded-lg border border-white/10 bg-slate-900/60 text-slate-100 placeholder:text-slate-500 focus:border-emerald-400/80 focus:ring-2 focus:ring-emerald-500/30 transition-all text-sm"
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="note-description" className="text-xs font-semibold tracking-wide text-slate-300 uppercase">
                        Description
                      </Label>
                      <span className="text-[11px] text-slate-500">Include impact, reproduction steps, and notes</span>
                    </div>
                    <Textarea
                      id="note-description"
                      placeholder="Describe what you found, how to reproduce it, impact, and any remediation ideas..."
                      value={description}
                      onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => onDescriptionChange(e.target.value)}
                      className="min-h-[150px] rounded-lg border border-white/10 bg-slate-900/60 text-slate-100 placeholder:text-slate-500 focus:border-emerald-400/80 focus:ring-2 focus:ring-emerald-500/30 transition-all resize-none text-sm leading-relaxed"
                    />
                  </div>
                </div>

                {/* Attachment */}
                <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 rounded-md bg-purple-500/15 border border-purple-500/40">
                          <ImageIcon className="h-3.5 w-3.5 text-purple-300" />
                        </div>
                        <Label htmlFor="note-attachment" className="text-xs font-semibold tracking-wide text-slate-300 uppercase">
                          Evidence (optional)
                        </Label>
                      </div>
                      <span className="text-[11px] text-slate-500">Screenshots, PoC, logs (max 10MB)</span>
                    </div>
                    <div className="relative">
                      <input
                        ref={fileInputRef}
                        id="note-attachment"
                        type="file"
                        accept="image/*,.png,.jpg,.jpeg,.gif,.webp,.bmp,.svg,.tiff,.ico,.pdf,.txt,.log,.json,.csv"
                        onChange={(e) => onFileChange(e.target.files && e.target.files[0] ? e.target.files[0] : null)}
                        className="hidden"
                      />
                      {(attachmentPreview || existingImageUrl) && isAttachmentImage ? (
                        <div
                          onClick={handleFileClick}
                          className="relative w-full border border-emerald-400/40 rounded-xl bg-gradient-to-br from-[#020617] to-[#020617] overflow-hidden cursor-pointer group hover:border-emerald-400/70 transition-all duration-300"
                        >
                          <div className="relative aspect-video bg-gradient-to-br from-[#020617] via-[#020617] to-black flex items-center justify-center">
                            <img
                              src={attachmentPreview || existingImageUrl}
                              alt="Preview"
                              className="max-w-full max-h-64 object-contain rounded-lg"
                            />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-black/60 border border-white/15 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <Upload className="h-4 w-4 text-white" />
                                <span className="text-xs font-medium text-slate-50">Change evidence</span>
                              </div>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                onClearAttachment();
                              }}
                              className="absolute top-3 right-3 h-7 w-7 p-0 bg-rose-500/90 hover:bg-rose-500 text-white rounded-full shadow-lg transition-all z-10 backdrop-blur-sm"
                            >
                              <X className="h-3.5 w-3.5" />
                            </Button>
                          </div>
                        </div>
                      ) : attachmentName ? (
                        <div
                          onClick={handleFileClick}
                          className="flex items-center justify-between w-full rounded-xl border border-emerald-400/40 bg-[#020617] px-4 py-3 cursor-pointer hover:border-emerald-400/70 transition-all duration-300"
                        >
                          <div className="flex items-center gap-3 overflow-hidden">
                            <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/40">
                              <FileText className="h-4 w-4 text-emerald-300" />
                            </div>
                            <div className="flex flex-col min-w-0">
                              <span className="text-xs font-medium text-slate-100 truncate">
                                {attachmentName}
                              </span>
                              <span className="text-[11px] text-slate-500">
                                Click to replace evidence
                              </span>
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              onClearAttachment();
                            }}
                            className="h-7 w-7 p-0 bg-rose-500/90 hover:bg-rose-500 text-white rounded-full shadow-lg transition-all z-10"
                          >
                            <X className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      ) : (
                        <div
                          onClick={handleFileClick}
                          className="relative w-full h-28 rounded-xl border border-dashed border-white/15 bg-gradient-to-br from-[#020617] to-[#020617] hover:border-emerald-400/60 hover:bg-emerald-500/5 transition-all duration-300 cursor-pointer flex flex-col items-center justify-center gap-2"
                        >
                          <div className="p-2.5 rounded-full bg-emerald-500/10 border border-emerald-500/40 shadow-[0_0_12px_rgba(16,185,129,0.5)]">
                            <Upload className="h-4.5 w-4.5 text-emerald-300" />
                          </div>
                          <div className="text-center">
                            <p className="text-xs font-medium text-slate-100">
                              Click to upload or drag and drop
                            </p>
                            <p className="text-[11px] text-slate-500 mt-0.5">
                              Images, PDFs, text, logs, JSON (max 10MB)
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                </div>

                {/* Status */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-md bg-emerald-500/15 border border-emerald-500/40">
                        <span className="h-2 w-2 rounded-full block bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.9)]" />
                      </div>
                      <span className="text-xs font-semibold tracking-wide text-slate-300 uppercase">
                        Status
                      </span>
                    </div>
                    <span className="text-[11px] text-slate-500">
                      {status === 'completed' ? 'Completed' : 'In Progress'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4 rounded-lg border border-white/10 bg-[#020617] px-4 py-3">
                    {/* Left: current state pill */}
                    <div className="flex items-center gap-2 text-sm text-slate-100">
                      {status === 'completed' ? (
                        <>
                          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                          <span>Completed</span>
                        </>
                      ) : (
                        <>
                          <Clock className="h-4 w-4 text-blue-400" />
                          <span>In Progress</span>
                        </>
                      )}
                    </div>

                    {/* Right: segmented radio like design */}
                    <div className="inline-flex items-center gap-6 rounded-full bg-black/40 px-4 py-1.5 border border-white/10">
                      <button
                        type="button"
                        onClick={() => handleStatusToggle(false)}
                        className="flex items-center gap-2 focus:outline-none"
                      >
                        <span
                          className={`h-3 w-3 rounded-full border transition-colors ${
                            status === 'in_progress'
                              ? 'border-emerald-400 bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.9)]'
                              : 'border-slate-400 bg-transparent'
                          }`}
                        />
                        <span className="text-xs text-slate-100">In progress</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleStatusToggle(true)}
                        className="flex items-center gap-2 focus:outline-none"
                      >
                        <span
                          className={`h-3 w-3 rounded-full border transition-colors ${
                            status === 'completed'
                              ? 'border-emerald-400 bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.9)]'
                              : 'border-slate-400 bg-transparent'
                          }`}
                        />
                        <span className="text-xs text-slate-100">Completed</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          )}

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-4">
            {isEditing ? (
              <>
                <Button
                  variant="outline"
                  onClick={onCancel}
                  className="h-11 px-8 border-white/10 bg-[#0a1628]/50 text-slate-200 hover:bg-white/10 hover:text-white hover:border-white/20 transition-all duration-300 font-medium rounded-lg"
                >
                  Cancel
                </Button>
                <Button
                  onClick={onUpdateNote}
                  className="h-11 px-8 bg-gradient-to-r from-emerald-500 via-emerald-400 to-cyan-500 text-white shadow-xl shadow-emerald-500/30 hover:from-emerald-400 hover:via-emerald-300 hover:to-cyan-400 hover:shadow-emerald-500/40 transition-all duration-300 font-semibold rounded-lg flex items-center gap-2"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Update Findings
                </Button>
              </>
            ) : (
              <Button
                onClick={() => {
                  if (!showForm) {
                    setShowForm(true);
                  } else {
                    onAddNote();
                  }
                }}
                className={`group flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-gradient-to-r from-emerald-600 via-emerald-500 to-cyan-500 px-5 py-2 text-sm font-semibold text-white shadow-[0_10px_25px_rgba(16,185,129,0.35)] hover:from-emerald-500 hover:via-emerald-400 hover:to-cyan-400 hover:shadow-[0_14px_32px_rgba(16,185,129,0.45)] transition-all ${
                  showForm ? 'min-w-[160px]' : 'min-w-[140px]'
                }`}
              >
                <Plus className="h-4 w-4" />
                {showForm ? 'Save Finding' : 'Add Finding'}
              </Button>
            )}
          </div>
        </>
      )}
    </div>
  );
};
