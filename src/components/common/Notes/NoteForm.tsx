import React, { useRef } from 'react';
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Card } from "@/components/ui/card";
import { Plus, Upload, X, CheckCircle2, Clock, FileText, Image as ImageIcon, Sparkles } from 'lucide-react';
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
  const isCompleted = status === 'completed';
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleStatusToggle = (checked: boolean) => {
    onStatusChange(checked ? 'completed' : 'in_progress');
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
          <div className="relative group">
            <input
              ref={fileInputRef}
              id="note-attachment"
              type="file"
              accept="image/*"
              onChange={(e) => onFileChange(e.target.files && e.target.files[0] ? e.target.files[0] : null)}
              className="hidden"
            />
            <div
              onClick={handleFileClick}
              className="relative w-full h-32 border-2 border-dashed border-white/20 rounded-xl bg-gradient-to-br from-[#0a1628]/80 to-[#050f22]/80 hover:border-emerald-400/50 hover:bg-emerald-500/5 transition-all duration-300 cursor-pointer group flex flex-col items-center justify-center gap-3"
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
          </div>
        </div>
      </Card>

      {/* Status Toggle Card */}
      <Card className={`border-white/10 bg-gradient-to-br from-[#0a1628] to-[#050f22] shadow-xl shadow-black/20 hover:shadow-emerald-500/10 transition-all duration-300 ${isCompleted ? 'ring-2 ring-emerald-500/30' : 'ring-2 ring-amber-500/30'}`}>
        <div className="p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-xl ${isCompleted ? 'bg-emerald-500/20 border border-emerald-500/40' : 'bg-amber-500/20 border border-amber-500/40'} transition-all duration-300`}>
                {isCompleted ? (
                  <CheckCircle2 className="h-6 w-6 text-emerald-400" />
                ) : (
                  <Clock className="h-6 w-6 text-amber-400" />
                )}
              </div>
              <div className="flex flex-col">
                <span className={`text-base font-semibold ${isCompleted ? 'text-emerald-300' : 'text-amber-300'}`}>
                  {isCompleted ? 'Completed' : 'In Progress'}
                </span>
                <span className="text-xs text-slate-400 mt-0.5">
                  {isCompleted ? 'This task has been successfully completed' : 'This task is currently being worked on'}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className={`px-3 py-1.5 rounded-full text-xs font-semibold ${isCompleted ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'}`}>
                {isCompleted ? 'Done' : 'Active'}
              </div>
              <Switch
                checked={isCompleted}
                onCheckedChange={handleStatusToggle}
                className="data-[state=checked]:bg-emerald-500 data-[state=unchecked]:bg-amber-500/60 h-7 w-12"
              />
            </div>
          </div>
        </div>
      </Card>

      {/* Image Preview Card */}
      {(attachmentPreview || existingImageUrl) && (
        <Card className="border-emerald-400/30 bg-gradient-to-br from-[#0a1628] to-[#050f22] shadow-xl shadow-emerald-500/20 transition-all duration-300">
          <div className="p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
                  <ImageIcon className="h-4 w-4 text-emerald-400" />
                </div>
                <Label className="text-sm font-semibold text-slate-200">
                  Image Preview
                </Label>
              </div>
              {attachmentPreview && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onClearAttachment}
                  className="h-8 w-8 p-0 text-rose-300 hover:bg-rose-500/20 hover:text-rose-400 rounded-lg transition-all"
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>
            {attachmentPreview ? (
              <div className="space-y-3">
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
                  <Sparkles className="h-4 w-4 text-emerald-400" />
                  <p className="text-sm font-medium text-emerald-300">New Image Preview</p>
                </div>
                <div className="flex justify-center bg-gradient-to-br from-[#0a1628] to-[#050f22] rounded-xl p-4 border border-white/10 shadow-inner">
                  <img
                    src={attachmentPreview}
                    alt="Selected attachment preview"
                    className="max-w-full max-h-[280px] object-contain rounded-lg shadow-lg"
                  />
                </div>
                <p className="text-xs text-slate-400 text-center px-4">
                  This image will replace the current one when you save the note
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  <p className="text-sm font-medium text-emerald-300">Current Image</p>
                </div>
                <div className="flex justify-center bg-gradient-to-br from-[#0a1628] to-[#050f22] rounded-xl p-4 border border-white/10 shadow-inner">
                  <img
                    src={existingImageUrl}
                    alt="Existing attachment preview"
                    className="max-w-full max-h-[280px] object-contain rounded-lg shadow-lg"
                  />
                </div>
                <p className="text-xs text-slate-400 text-center px-4">
                  Upload a new file above to replace this image
                </p>
              </div>
            )}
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
              Update Note
            </Button>
          </>
        ) : (
          showAddButton && (
            <Button
              onClick={onAddNote}
              className="group flex items-center gap-2 rounded-sm border border-white/5 bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-500/20 hover:text-blue-300"
            >
              <Plus className="h-5 w-5" />
              Add Finding
            </Button>
          )
        )}
      </div>
    </div>
  );
};
