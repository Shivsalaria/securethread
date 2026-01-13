import React, { useRef } from 'react';
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Plus, Upload, X, CheckCircle2, FileText, Image as ImageIcon } from 'lucide-react';
import { Label } from "@/components/ui/label";

interface NoteFormProps {
  title: string;
  description: string;
  status: string;
  isEditing: boolean;
  attachmentPreview: string | null;
  existingImageUrl?: string;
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
  showAddButton: _showAddButton = true, // eslint-disable-line @typescript-eslint/no-unused-vars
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

  const handleStatusChange = (value: string) => {
    onStatusChange(value);
  };

  const handleFileClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="space-y-6">
      {/* Title Input Card */}
      <Card className="border-white/10 bg-gradient-to-br from-[#0a1628] to-[#050f22] shadow-xl shadow-black/20 hover:shadow-emerald-500/10 transition-all duration-300">
        <div className="p-5 space-y-3">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
              <FileText className="h-4 w-4 text-emerald-400" />
            </div>
            <Label htmlFor="note-title" className="text-sm font-semibold text-slate-200">
              Note Title
            </Label>
          </div>
          <Input
            id="note-title"
            placeholder="Enter a descriptive title for your note..."
            value={title}
            onChange={(e) => onTitleChange(e.target.value)}
            className="w-full h-12 border-white/10 bg-[#0a1628]/50 text-slate-100 placeholder:text-slate-500/70 focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-500/30 transition-all text-base"
          />
        </div>
      </Card>

      {/* Description Textarea Card */}
      <Card className="border-white/10 bg-gradient-to-br from-[#0a1628] to-[#050f22] shadow-xl shadow-black/20 hover:shadow-emerald-500/10 transition-all duration-300">
        <div className="p-5 space-y-3">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
              <FileText className="h-4 w-4 text-cyan-400" />
            </div>
            <Label htmlFor="note-description" className="text-sm font-semibold text-slate-200">
              Description
            </Label>
          </div>
          <Textarea
            id="note-description"
            placeholder="Write a detailed description of your note. Include all relevant information, observations, or findings..."
            value={description}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => onDescriptionChange(e.target.value)}
            className="min-h-[140px] w-full border-white/10 bg-[#0a1628]/50 text-slate-100 placeholder:text-slate-500/70 focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-500/30 transition-all resize-none text-sm leading-relaxed"
          />
        </div>
      </Card>

      {/* File Upload Card */}
      <Card className="border-white/10 bg-gradient-to-br from-[#0a1628] to-[#050f22] shadow-xl shadow-black/20 hover:shadow-emerald-500/10 transition-all duration-300">
        <div className="p-5 space-y-3">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/20">
              <ImageIcon className="h-4 w-4 text-purple-400" />
            </div>
            <Label htmlFor="note-attachment" className="text-sm font-semibold text-slate-200">
              Attachment
              <span className="ml-2 text-xs font-normal text-slate-400">(Optional)</span>
            </Label>
          </div>
          <div className="relative">
            <input
              ref={fileInputRef}
              id="note-attachment"
              type="file"
              accept="image/*"
              onChange={(e) => onFileChange(e.target.files && e.target.files[0] ? e.target.files[0] : null)}
              className="hidden"
            />
            {(attachmentPreview || existingImageUrl) ? (
              <div 
                onClick={handleFileClick}
                className="relative w-full border-2 border-dashed border-emerald-400/40 rounded-lg bg-gradient-to-br from-[#0a1628] to-[#050f22] overflow-hidden cursor-pointer group hover:border-emerald-400/60 transition-all duration-300"
              >
                <div className="relative aspect-video bg-gradient-to-br from-[#0a1628]/90 to-[#050f22]/90 flex items-center justify-center">
                  <img
                    src={attachmentPreview || existingImageUrl}
                    alt="Preview"
                    className="max-w-full max-h-64 object-contain rounded-lg"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-2 px-4 py-2 bg-black/60 rounded-lg border border-white/20">
                      <Upload className="h-4 w-4 text-white" />
                      <span className="text-sm font-medium text-white">Change Image</span>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      onClearAttachment();
                    }}
                    className="absolute top-3 right-3 h-8 w-8 p-0 bg-rose-500/90 hover:bg-rose-500 text-white rounded-full shadow-lg transition-all z-10 backdrop-blur-sm"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ) : (
              <div
                onClick={handleFileClick}
                className="relative w-full h-32 border-2 border-dashed border-white/20 rounded-lg bg-gradient-to-br from-[#0a1628]/50 to-[#050f22]/50 hover:border-emerald-400/50 hover:bg-emerald-500/5 transition-all duration-300 cursor-pointer group flex flex-col items-center justify-center gap-3"
              >
                <div className="p-3 rounded-full bg-emerald-500/10 border border-emerald-500/30 group-hover:bg-emerald-500/20 group-hover:scale-110 transition-all duration-300">
                  <Upload className="h-5 w-5 text-emerald-400" />
                </div>
                <div className="text-center">
                  <p className="text-sm font-medium text-slate-200 group-hover:text-emerald-300 transition-colors">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-xs text-slate-400 mt-1">PNG, JPG, GIF up to 10MB</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </Card>

      {/* Status Radio Card */}
      <Card className="border-white/10 bg-gradient-to-br from-[#0a1628] to-[#050f22] shadow-xl shadow-black/20 hover:shadow-emerald-500/10 transition-all duration-300">
        <div className="p-5">
          <div className="flex items-center gap-3">
            <label className="flex-1 relative cursor-pointer group">
              <input
                type="radio"
                name="status"
                value="in_progress"
                checked={status === 'in_progress'}
                onChange={(e) => handleStatusChange(e.target.value)}
                className="sr-only"
              />
              <div className={`flex items-center justify-center px-4 py-3 rounded-lg border-2 transition-all duration-300 ${
                status === 'in_progress'
                  ? 'bg-amber-500/20 border-amber-500/60 text-amber-300 shadow-lg shadow-amber-500/20'
                  : 'bg-[#0a1628]/50 border-white/10 text-slate-400 hover:border-amber-500/30 hover:text-amber-300/70'
              }`}>
                <span className="text-sm font-semibold">In Progress</span>
              </div>
            </label>
            <label className="flex-1 relative cursor-pointer group">
              <input
                type="radio"
                name="status"
                value="completed"
                checked={status === 'completed'}
                onChange={(e) => handleStatusChange(e.target.value)}
                className="sr-only"
              />
              <div className={`flex items-center justify-center px-4 py-3 rounded-lg border-2 transition-all duration-300 ${
                status === 'completed'
                  ? 'bg-emerald-500/20 border-emerald-500/60 text-emerald-300 shadow-lg shadow-emerald-500/20'
                  : 'bg-[#0a1628]/50 border-white/10 text-slate-400 hover:border-emerald-500/30 hover:text-emerald-300/70'
              }`}>
                <span className="text-sm font-semibold">Completed</span>
              </div>
            </label>
          </div>
        </div>
      </Card>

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
              Update Note
            </Button>
          </>
        ) : (
          <Button
            onClick={onAddNote}
            className="group flex items-center gap-2 rounded-sm border border-white/5 bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-500/20 hover:text-blue-300"
          >
            <Plus className="h-5 w-5" />
            Add Finding
          </Button>
        )}
      </div>
    </div>
  );
};
