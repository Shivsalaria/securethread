import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { createNote, updateNote, deleteNote, getAllNotes, getFindingsBySubTechnique } from "@/redux/asyncthunk/notes";
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '@/redux/store/store';
import { clearNotes, clearFindings } from '@/redux/slices/notesSlice';
import { useLocation } from 'react-router-dom';
import { useToast } from '@/components/ui/use-toast';
import {
  Drawer,
  DrawerContent,
} from "@/components/ui/drawer";
import { ScrollArea } from "@/components/ui/scroll-area";
import { NotesHeader } from './NotesHeader.tsx';
import { NoteForm } from './NoteForm.tsx';
import { NotesList } from './NotesList.tsx';
import { FindingsList } from './FindingsList.tsx';
import { Note, CurrentView } from './types.ts';
// import { extractTitleFromPath, extractAttackProfileFromPath } from '@/utils/findingsUtils';
import { extractTitleFromPath, extractAttackProfileFromPath, removeFirstSegmentFromPath } from '@/utils/findingsUtils';
interface NotesProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export const Notes: React.FC<NotesProps> = ({ open, onOpenChange }) => {
  const dispatch = useDispatch<AppDispatch>();
  const location = useLocation();
  const { toast } = useToast();
  const activeProfile = useSelector((state: RootState) => state.profile.activeProfile);
  const profiles = useSelector((state: RootState) => state.profile.profiles);
  const profilesArray = Array.isArray(profiles) ? profiles : [];
  const activeProfileDetails = profilesArray.find(profile => profile.name === activeProfile);
  const [selectedSubProfileId, setSelectedSubProfileId] = useState<string>(() => localStorage.getItem('selectedSubProfile') || '');
  const selectedSubProfileName = activeProfileDetails?.sub_profiles?.find(
    (subProfile) => subProfile._id === selectedSubProfileId
  )?.name;

  const { notes: reduxNotes, loading, findings } = useSelector((state: RootState) => state.notes);
  const notes = Array.isArray(reduxNotes) ? reduxNotes : [];
  const findingsList = Array.isArray(findings) ? findings : [];
  const [isEditing, setIsEditing] = useState(false);
  const [currentNote, setCurrentNote] = useState<Note | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<string>('in_progress');
  const [attachment, setAttachment] = useState<File | null>(null);
  const [attachmentPreview, setAttachmentPreview] = useState<string | null>(null);
  const attachmentPreviewRef = useRef<string | null>(null);
  const [expandedNote, setExpandedNote] = useState<string | undefined>(undefined);
  const [currentView, setCurrentView] = useState<CurrentView>('profile');
  const [activeTab, setActiveTab] = useState<string>('findings');
  const currentPathName = location.pathname || '/';
  const effectiveSubProfileId = selectedSubProfileId && selectedSubProfileId !== 'null' ? selectedSubProfileId : '';
  const subprofileId = effectiveSubProfileId || undefined;
  
  // Extract title and attackProfile from path
  const extractedTitle = useMemo(() => extractTitleFromPath(currentPathName), [currentPathName]);
  const extractedAttackProfile = useMemo(() => extractAttackProfileFromPath(currentPathName), [currentPathName]);
  const formattedPathName = useMemo(() => removeFirstSegmentFromPath(currentPathName), [currentPathName]);
  // Format path_name by removing the first segment (e.g., /mitreAttack)
  // const formattedPathName = useMemo(() => {
  //   const segments = (currentPathName || '').replace(/^\/+|\/+$/g, '').split('/').filter(Boolean);
  //   return segments.length > 1 ? segments.slice(1).join('/') : '';
  // }, [currentPathName]);

  const orderedNotes = useMemo(() => [...notes].reverse(), [notes]);
  
  // Check if notes or findings exist for current path to hide add button
  const hasNotesForCurrentPath = useMemo(() => {
    // Check notes
    const hasNotes = notes.length > 0 && notes.some(note => 
      note.path_name === formattedPathName || 
      (note as any).path === formattedPathName
    );
    
    // Check findings
    const hasFindings = findingsList.length > 0 && findingsList.some(finding => 
      (finding as any).path === formattedPathName ||
      (finding as any).path_name === formattedPathName
    );
    
    return hasNotes || hasFindings;
  }, [notes, findingsList, formattedPathName]);

  const revokeAttachmentPreview = useCallback(() => {
    if (attachmentPreviewRef.current) {
      URL.revokeObjectURL(attachmentPreviewRef.current);
      attachmentPreviewRef.current = null;
    }
  }, []);

  const resetForm = useCallback(() => {
    setIsEditing(false);
    setCurrentNote(null);
    setTitle(extractedTitle);
    setDescription('');
    setStatus('in_progress');
    setAttachment(null);
    revokeAttachmentPreview();
    setAttachmentPreview(null);
  }, [extractedTitle, revokeAttachmentPreview]);
  const handleFileChange = useCallback(
    (file: File | null) => {
      revokeAttachmentPreview();

      if (file) {
        const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
        if (file.size > MAX_FILE_SIZE) {
          setAttachment(null);
          setAttachmentPreview(null);
          toast({
            variant: 'destructive',
            title: 'File too large',
            description: 'Evidence file size must be 10MB or less.',
          });
          return;
        }
      }

      setAttachment(file);

      if (file && file.type.startsWith('image/')) {
        const url = URL.createObjectURL(file);
        attachmentPreviewRef.current = url;
        setAttachmentPreview(url);
      } else {
        setAttachmentPreview(null);
      }
    },
    [revokeAttachmentPreview, toast]
  );

  const handleClearAttachment = useCallback(() => {
    revokeAttachmentPreview();
    setAttachment(null);
    setAttachmentPreview(null);
  }, [revokeAttachmentPreview]);

  useEffect(() => {
    return () => {
      revokeAttachmentPreview();
    };
  }, [revokeAttachmentPreview]); // revokeAttachmentPreview is stable so this only runs on unmount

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
      path_name: formattedPathName,
      subprofileId,
      page: 1,
      limit: 10,
    }));

    setCurrentView(subprofileId ? 'subprofile' : 'profile');
  }, [activeProfileDetails?._id, formattedPathName, dispatch, subprofileId]);

  // Helper function to refresh findings by sub-technique
  const refreshFindingsBySubTechnique = useCallback(() => {
    if (!activeProfileDetails?._id || !extractedAttackProfile || !formattedPathName) return;

    dispatch(clearFindings());
    dispatch(getFindingsBySubTechnique({
      profileId: activeProfileDetails._id,
      path: formattedPathName,
      page: 1,
      limit: 100,
      attackProfile: extractedAttackProfile,
      subprofileId,
    }));
  }, [dispatch, activeProfileDetails?._id, extractedAttackProfile, formattedPathName]);

  useEffect(() => {
    dispatch(clearNotes());
    fetchNotes();
  }, [dispatch, fetchNotes]);

  // Reset form state when route/path changes to avoid leaking data between paths
  useEffect(() => {
    resetForm();
  }, [currentPathName, resetForm]);

  // Set initial title when path changes
  useEffect(() => {
    if (!isEditing && extractedTitle) {
      setTitle(extractedTitle);
    }
  }, [extractedTitle, isEditing]);

  const handleAddNote = async () => {
    if (!title.trim() || !description.trim() || !activeProfileDetails?._id) return;

    const payload = {
      title: title.trim(),
      description: description.trim(),
      profileId: activeProfileDetails._id,
      path_name: formattedPathName,
      attackProfile: extractedAttackProfile,
      status: status,
      subprofileId,
      file: attachment,
    };

    resetForm();

    try {
      const response = await dispatch(createNote(payload)).unwrap();
      // Refresh findings after creating note
      refreshFindingsBySubTechnique();
      // Show toast notification
      toast({
        title: 'Success',
        description: response?.message || 'Note added successfully',
      });
    } catch (error: any) {
      console.error('Failed to create note:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: error?.message || 'Failed to add note',
      });
    }
  };

  const handleEditNote = (note: Note) => {
    setIsEditing(true);
    setCurrentNote(note);
    setTitle(note.title);
    setDescription(note.description);
    setStatus((note as any).status || 'in_progress');
    handleClearAttachment();
  };

  const handleUpdateNote = async () => {
    if (!currentNote || !title.trim() || !description.trim() || !activeProfileDetails?._id) return;

    try {
      const response = await dispatch(updateNote({
        id: currentNote._id,
        title: title.trim(),
        description: description.trim(),
        profileId: activeProfileDetails._id,
        path_name: formattedPathName,
        attackProfile: extractedAttackProfile,
        status: status,
        subprofileId,
        file: attachment,
      })).unwrap();
      resetForm();
      // Refresh findings after updating note
      refreshFindingsBySubTechnique();
      // Show toast notification
      toast({
        title: 'Success',
        description: response?.message || 'Note updated successfully',
      });
    } catch (error: any) {
      console.error('Failed to update note:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: error?.message || 'Failed to update note',
      });
    }
  };

  const handleDeleteNote = async (_id: string) => {
    if (!activeProfileDetails?._id) return;

    try {
      const response = await dispatch(deleteNote({
        id: _id,
        profileId: activeProfileDetails._id,
        path_name: formattedPathName,
        subprofileId,
      })).unwrap();
      // Refresh findings after deleting note
      refreshFindingsBySubTechnique();
      // Show toast notification
      const message = typeof response === 'object' && response !== null && 'message' in response 
        ? (response as any).message 
        : 'Note deleted successfully';
      toast({
        title: 'Success',
        description: message,
      });
    } catch (error: any) {
      console.error('Failed to delete note:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: error?.message || 'Failed to delete note',
      });
    }
  };

  const handleCancel = () => {
    resetForm();
  };

  return (
    <Drawer modal={false} open={open} onOpenChange={onOpenChange}>
      <DrawerContent 
        overlay={false} 
        className="text-slate-100 border border-white/10 flex flex-col max-h-[100vh]"
        defaultSize={40}
        minSize={25}
        maxSize={70}
      >
        <div className="h-full w-full flex flex-col">
          <NotesHeader
          currentView={currentView}
          selectedSubProfileName={selectedSubProfileName}
          activeProfile={activeProfile}
          isEditing={isEditing}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
        {activeTab === 'findings' && <FindingsList />}
        {activeTab === 'notes' && (
          <ScrollArea className="flex-1 px-4">
            <div className="space-y-6 py-4">
              {/* Always show form */}
              <div className="space-y-4">
                <NoteForm
                  key={formattedPathName}
                  title={title}
                  description={description}
                  status={status}
                  isEditing={isEditing}
                  attachmentPreview={attachmentPreview}
                  existingImageUrl={currentNote?.image}
                  attachmentName={attachment?.name || null}
                  isAttachmentImage={attachment ? attachment.type.startsWith('image/') : !!currentNote?.image}
                  showAddButton={!hasNotesForCurrentPath && !isEditing}
                  onTitleChange={setTitle}
                  onDescriptionChange={setDescription}
                  onStatusChange={setStatus}
                  onFileChange={handleFileChange}
                  onClearAttachment={handleClearAttachment}
                  onAddNote={handleAddNote}
                  onUpdateNote={handleUpdateNote}
                  onCancel={handleCancel}
                />
              </div>
              <div>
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
            </div>
          </ScrollArea>
        )}
        </div>
      </DrawerContent>
    </Drawer>
  );
};

