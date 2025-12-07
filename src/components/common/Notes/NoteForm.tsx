import React from 'react';
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Plus } from 'lucide-react';

interface NoteFormProps {
  title: string;
  description: string;
  isEditing: boolean;
  attachmentPreview: string | null;
  existingImageUrl?: string;
  onTitleChange: (value: string) => void;
  onDescriptionChange: (value: string) => void;
  onFileChange: (file: File | null) => void;
  onClearAttachment: () => void;
  onAddNote: () => void;
  onUpdateNote: () => void;
  onCancel: () => void;
}

export const NoteForm: React.FC<NoteFormProps> = ({
  title,
  description,
  isEditing,
  attachmentPreview,
  existingImageUrl,
  onTitleChange,
  onDescriptionChange,
  onFileChange,
  onClearAttachment,
  onAddNote,
  onUpdateNote,
  onCancel,
}) => (
  <>
    <Input
      placeholder="Note Title"
      value={title}
      onChange={(e) => onTitleChange(e.target.value)}
      className="w-full border-white/10 bg-[#050f22] text-slate-100 placeholder:text-slate-500 focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-500/20"
    />
    <Textarea
      placeholder="Write your note here..."
      value={description}
      onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => onDescriptionChange(e.target.value)}
      className="min-h-[100px] w-full border-white/10 bg-[#050f22] text-slate-100 placeholder:text-slate-500 focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-500/20"
    />
    <Input
      type="file"
      accept="image/*"
      onChange={(e) => onFileChange(e.target.files && e.target.files[0] ? e.target.files[0] : null)}
      className="w-full border-white/10 bg-[#050f22] text-slate-100 file:text-slate-100 focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-500/20"
    />
    {(attachmentPreview || existingImageUrl) && (
      <div className="rounded-md border border-dashed border-emerald-400/40 bg-[#030a18] p-3 space-y-2">
        {attachmentPreview ? (
          <>
            <p className="text-xs font-medium text-emerald-200">New image preview</p>
            <img
              src={attachmentPreview}
              alt="Selected attachment preview"
              className="w-full max-w-[220px] h-[220px] object-contain rounded"
            />
            <div className="flex items-center justify-between">
              <p className="text-[11px] text-slate-400">This image will replace the current one.</p>
              <Button variant="ghost" size="sm" onClick={onClearAttachment} className="text-rose-300 hover:bg-rose-500/10">
                Remove
              </Button>
            </div>
          </>
        ) : (
          <>
            <p className="text-xs font-medium text-slate-200">Current image</p>
            <img
              src={existingImageUrl}
              alt="Existing attachment preview"
              className="w-full max-w-[220px] h-[220px] object-contain rounded border border-white/10 bg-[#050f22]"
            />
            <p className="text-[11px] text-slate-400">
              Pick a new file above to replace this attachment, or leave it as is to keep the existing
              image.
            </p>
          </>
        )}
      </div>
    )}
    <div className="flex justify-end space-x-2">
      {isEditing ? (
        <>
          <Button variant="outline" onClick={onCancel} className="border-white/10 text-slate-100 hover:bg-white/5">
            Cancel
          </Button>
          <Button onClick={onUpdateNote} className="bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-lg shadow-emerald-500/20 hover:from-emerald-400 hover:to-cyan-400">
            Update Note
          </Button>
        </>
      ) : (
        <Button
          onClick={onAddNote}
          variant="outline"
          className="group flex items-center gap-2 rounded-sm border border-emerald-400/40 bg-emerald-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-emerald-500/20 hover:text-blue-300"
        >
          <Plus className="h-5 w-5 mr-2" />
          Notes
        </Button>
      )}
    </div>
  </>
);

