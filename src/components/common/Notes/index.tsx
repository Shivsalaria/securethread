import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Button } from "@/components/ui/button";
import { createNote, updateNote, deleteNote, getAllNotes } from "@/redux/asyncthunk/notes";
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '@/redux/store/store';
import { clearNotes } from '@/redux/slices/notesSlice';
import { useLocation } from 'react-router-dom';
import {
  Drawer,
  DrawerContent,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Plus } from 'lucide-react';
import { NotesHeader } from './NotesHeader.tsx';
import { NoteForm } from './NoteForm.tsx';
import { NotesList } from './NotesList.tsx';
import { Note, CurrentView } from './types.ts';


export const Notes: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const location = useLocation();
  const activeProfile = useSelector((state: RootState) => state.profile.activeProfile);
  const profiles = useSelector((state: RootState) => state.profile.profiles);
  const profilesArray = Array.isArray(profiles) ? profiles : [];
  const activeProfileDetails = profilesArray.find(profile => profile.name === activeProfile);
  const [selectedSubProfileId, setSelectedSubProfileId] = useState<string>(() => localStorage.getItem('selectedSubProfile') || '');
  const selectedSubProfileName = activeProfileDetails?.sub_profiles?.find(
    (subProfile) => subProfile._id === selectedSubProfileId
  )?.name;

  const { notes: reduxNotes, loading } = useSelector((state: RootState) => state.notes);
  const notes = Array.isArray(reduxNotes) ? reduxNotes : [];
  const [isEditing, setIsEditing] = useState(false);
  const [currentNote, setCurrentNote] = useState<Note | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [attachment, setAttachment] = useState<File | null>(null);
  const [attachmentPreview, setAttachmentPreview] = useState<string | null>(null);
  const [expandedNote, setExpandedNote] = useState<string | undefined>(undefined);
  const [currentView, setCurrentView] = useState<CurrentView>('profile');
  const currentPathName = location.pathname || '/';
  const effectiveSubProfileId = selectedSubProfileId && selectedSubProfileId !== 'null' ? selectedSubProfileId : '';
  const subprofileId = effectiveSubProfileId || undefined;

  const orderedNotes = useMemo(() => [...notes].reverse(), [notes]);

  const revokeAttachmentPreview = useCallback(() => {
    if (attachmentPreview) {
      URL.revokeObjectURL(attachmentPreview);
    }
  }, [attachmentPreview]);

  const resetForm = useCallback(() => {
    setIsEditing(false);
    setCurrentNote(null);
    setTitle('');
    setDescription('');
    setAttachment(null);
    revokeAttachmentPreview();
    setAttachmentPreview(null);
  }, [revokeAttachmentPreview]);
  const handleFileChange = useCallback(
    (file: File | null) => {
      if (attachmentPreview) {
        URL.revokeObjectURL(attachmentPreview);
      }
      setAttachment(file);
      setAttachmentPreview(file ? URL.createObjectURL(file) : null);
    },
    [attachmentPreview]
  );

  const handleClearAttachment = useCallback(() => {
    if (attachmentPreview) {
      URL.revokeObjectURL(attachmentPreview);
    }
    setAttachment(null);
    setAttachmentPreview(null);
  }, [attachmentPreview]);

  useEffect(() => {
    return () => {
      revokeAttachmentPreview();
    };
  }, [revokeAttachmentPreview]);

  useEffect(() => {
    const handleSubProfileChange = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail || '';
      setSelectedSubProfileId(detail);
    };

    window.addEventListener('subprofilechange', handleSubProfileChange);
    return () => {
      window.removeEventListener('subprofilechange', handleSubProfileChange);
    };
  }, []);

  useEffect(() => {
    const savedSubProfile = localStorage.getItem('selectedSubProfile') || '';
    setSelectedSubProfileId(savedSubProfile);
  }, [activeProfileDetails?._id]);

  const fetchNotes = useCallback(() => {
    if (!activeProfileDetails?._id) return;

    dispatch(getAllNotes({
      profileId: activeProfileDetails._id,
      path_name: currentPathName,
      subprofileId,
      page: 1,
      limit: 10,
    }));

    setCurrentView(subprofileId ? 'subprofile' : 'profile');
  }, [activeProfileDetails?._id, currentPathName, dispatch, subprofileId]);

  useEffect(() => {
    dispatch(clearNotes());
    fetchNotes();
  }, [dispatch, fetchNotes]);

  const handleAddNote = async () => {
    if (!title.trim() || !description.trim() || !activeProfileDetails?._id) return;

    const payload = {
      title: title.trim(),
      description: description.trim(),
      profileId: activeProfileDetails._id,
      path_name: currentPathName,
      subprofileId,
      file: attachment,
    };

    resetForm();

    try {
      await dispatch(createNote(payload)).unwrap();
    } catch (error) {
      console.error('Failed to create note:', error);
    }
  };

  const handleEditNote = (note: Note) => {
    setIsEditing(true);
    setCurrentNote(note);
    setTitle(note.title);
    setDescription(note.description);
    handleClearAttachment();
  };

  const handleUpdateNote = async () => {
    if (!currentNote || !title.trim() || !description.trim() || !activeProfileDetails?._id) return;

    try {
      await dispatch(updateNote({
        id: currentNote._id,
        title: title.trim(),
        description: description.trim(),
        profileId: activeProfileDetails._id,
        path_name: currentPathName,
        subprofileId,
        file: attachment,
      })).unwrap();
      resetForm();
    } catch (error) {
      console.error('Failed to update note:', error);
    }
  };

  const handleDeleteNote = async (_id: string) => {
    if (!activeProfileDetails?._id) return;

    try {
      await dispatch(deleteNote({
        id: _id,
        profileId: activeProfileDetails._id,
        path_name: currentPathName,
        subprofileId,
      })).unwrap();
    } catch (error) {
      console.error('Failed to delete note:', error);
    }
  };

  const handleCancel = () => {
    resetForm();
  };

  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button
          variant="outline"
          className={'group flex items-center gap-2 rounded-sm border border-emerald-400/40 bg-emerald-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-white hover:bg-emerald-500/20 hover:text-blue-300'}
        >
          <Plus className="h-5 w-5 mr-2" />
          Notes
        </Button>
      </DrawerTrigger>
      <DrawerContent className="sm:max-w-[640px] bg-[#020714] text-slate-100 border border-white/10 shadow-[0_35px_140px_rgba(1,5,16,0.85)]">
        <NotesHeader
          currentView={currentView}
          selectedSubProfileName={selectedSubProfileName}
          activeProfile={activeProfile}
          isEditing={isEditing}
        />
        <div className="space-y-4 mt-4 px-4 pb-6">
          <NoteForm
            title={title}
            description={description}
            isEditing={isEditing}
            attachmentPreview={attachmentPreview}
            existingImageUrl={currentNote?.image}
            onTitleChange={setTitle}
            onDescriptionChange={setDescription}
            onFileChange={handleFileChange}
            onClearAttachment={handleClearAttachment}
            onAddNote={handleAddNote}
            onUpdateNote={handleUpdateNote}
            onCancel={handleCancel}
          />
        </div>
        <div className="px-4 pb-6">
          <NotesList
            notes={notes}
            orderedNotes={orderedNotes}
            loading={loading}
            expandedNote={expandedNote}
            onExpandedChange={setExpandedNote}
            onEdit={handleEditNote}
            onDelete={handleDeleteNote}
          />
        </div>
      </DrawerContent>
    </Drawer>
  );
};

