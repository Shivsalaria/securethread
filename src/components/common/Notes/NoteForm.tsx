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
      className="w-full border-gray-200 focus:border-gray-400 focus:ring-2 focus:ring-gray-200"
    />
    <Textarea
      placeholder="Write your note here..."
      value={description}
      onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => onDescriptionChange(e.target.value)}
      className="min-h-[100px] w-full border-gray-200 focus:border-gray-400 focus:ring-2 focus:ring-gray-200"
    />
    <Input
      type="file"
      accept="image/*"
      onChange={(e) => onFileChange(e.target.files && e.target.files[0] ? e.target.files[0] : null)}
      className="w-full border-gray-200 focus:border-gray-400 focus:ring-2 focus:ring-gray-200"
    />
    {(attachmentPreview || existingImageUrl) && (
      <div className="rounded-md border border-dashed border-gray-300 bg-white p-3 space-y-2">
        {attachmentPreview ? (
          <>
            <p className="text-xs font-medium text-gray-600">New image preview</p>
            <img
              src={attachmentPreview}
              alt="Selected attachment preview"
              className="w-full max-w-[220px] h-[220px] object-contain rounded"
            />
            <div className="flex items-center justify-between">
              <p className="text-[11px] text-gray-500">This image will replace the current one.</p>
              <Button variant="ghost" size="sm" onClick={onClearAttachment}>
                Remove
              </Button>
            </div>
          </>
        ) : (
          <>
            <p className="text-xs font-medium text-gray-600">Current image</p>
            <img
              src={existingImageUrl}
              alt="Existing attachment preview"
              className="w-full max-w-[220px] h-[220px] object-contain rounded border"
            />
            <p className="text-[11px] text-gray-500">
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
          <Button variant="outline" onClick={onCancel} className="hover:bg-gray-100">
            Cancel
          </Button>
          <Button onClick={onUpdateNote} className="bg-blue-600 hover:bg-blue-700">
            Update Note
          </Button>
        </>
      ) : (
        <Button
          onClick={onAddNote}
          variant="outline"
          className="rounded-md shadow-lg hover:shadow-xl transition-all duration-200 bg-black text-white"
        >
          <Plus className="h-5 w-5 mr-2" />
          Notes
        </Button>
      )}
    </div>
  </>
);

