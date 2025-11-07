import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { createNote, updateNote, deleteNote, getAllProfileNotes, getAllSubProfileNotes, createSubProfileNote } from "@/redux/asyncthunk/notes";
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '@/redux/store/store';
import { clearNotes } from '@/redux/slices/notesSlice';
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface Note {
  id: string;
  _id: string;
  title: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

export const Notes: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const activeProfile = useSelector((state: RootState) => state.profile.activeProfile);
  const profiles = useSelector((state: RootState) => state.profile.profiles);
  const profilesArray = Array.isArray(profiles) ? profiles : [];
  const activeProfileDetails = profilesArray.find(profile => profile.name === activeProfile);
  const selectedSubProfile = localStorage.getItem('selectedSubProfile');
  const selectedSubProfileName = activeProfileDetails?.sub_profiles?.find(
    (subProfile) => subProfile._id === selectedSubProfile
  )?.name;

  const { notes: reduxNotes, loading } = useSelector((state: RootState) => state.notes);
  const notes = Array.isArray(reduxNotes) ? reduxNotes : [];
  const [isEditing, setIsEditing] = useState(false);
  const [currentNote, setCurrentNote] = useState<Note | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [expandedNote, setExpandedNote] = useState<string | undefined>(undefined);
  const [currentView, setCurrentView] = useState<'profile' | 'subprofile'>('profile');

  useEffect(() => {
    dispatch(clearNotes());
    if (selectedSubProfile) {
      dispatch(getAllSubProfileNotes(selectedSubProfile));
      setCurrentView('subprofile');
    } else if (activeProfileDetails?._id) {
      dispatch(getAllProfileNotes(activeProfileDetails._id));
      setCurrentView('profile');
    }
  }, [dispatch, activeProfileDetails?._id, selectedSubProfile, activeProfileDetails?.sub_profiles]);

  const handleAddNote = async () => {
    if (title.trim() && description.trim() && activeProfileDetails?._id) {
      try {
        if (selectedSubProfile) {
          // Subprofile note create
          const noteData = {
            title: title.trim(),
            description: description.trim(),
            subprofileId: selectedSubProfile
          };
          const result = await dispatch(createSubProfileNote(noteData)).unwrap();
          if (result && result.status === 200) {
            await dispatch(getAllSubProfileNotes(selectedSubProfile));
          } else {
            await dispatch(getAllSubProfileNotes(selectedSubProfile));
          }
        } else {
          // Profile note create
          const noteData = {
            title: title.trim(),
            description: description.trim(),
            profileId: activeProfileDetails._id
          };
          const result = await dispatch(createNote(noteData)).unwrap();
          console.log(result)
          await dispatch(getAllProfileNotes(activeProfileDetails._id));
        }
        setTitle('');
        setDescription('');
      } catch (error) {
        console.error('Failed to create note:', error);
      }
    }
  };

  const handleEditNote = (note: Note) => {
    setIsEditing(true);
    setCurrentNote(note);
    // console.log(note)
    setTitle(note.title);
    setDescription(note.description);
  };

  const handleUpdateNote = async () => {
    if (currentNote && title.trim() && description.trim() && activeProfileDetails?._id) {
      try {
        if (selectedSubProfile) {
          // Update subprofile note
          await dispatch(updateNote({
            id: currentNote._id,
            title: title.trim(),
            description: description.trim(),
            profileId: activeProfileDetails._id,
          })).unwrap();
          
          // Refresh subprofile notes
          await dispatch(getAllSubProfileNotes(selectedSubProfile));
        } else {
          // Update profile note
          await dispatch(updateNote({
            id: currentNote._id,
            title: title.trim(),
            description: description.trim(),
            profileId: activeProfileDetails._id,
          })).unwrap();
          
          // Refresh profile notes
          await dispatch(getAllProfileNotes(activeProfileDetails._id));
        }

        setIsEditing(false);
        setCurrentNote(null);
        setTitle('');
        setDescription('');
      } catch (error) {
        console.error('Failed to update note:', error);
      }
    }
  };

  const handleDeleteNote = async (_id: string) => {
    if (activeProfileDetails?._id) {
      try {
        await dispatch(deleteNote({ id: _id, profileId: activeProfileDetails._id })).unwrap();
        
        // Refresh notes based on current view
        if (selectedSubProfile) {
          await dispatch(getAllSubProfileNotes(selectedSubProfile));
        } else {
          await dispatch(getAllProfileNotes(activeProfileDetails._id));
        }
      } catch (error) {
        console.error('Failed to delete note:', error);
      }
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setCurrentNote(null);
    setTitle('');
    setDescription('');
  };

  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button
          variant="outline"
          className="fixed top-24 right-8 rounded-md shadow-lg hover:shadow-xl transition-all duration-200 bg-black text-white"
        >
          <Plus className="h-5 w-5 mr-2 " />
          Notes
        </Button>
      </DrawerTrigger>
      <DrawerContent className="sm:max-w-[600px] bg-gray-50">
        <DrawerHeader className="bg-white rounded-t-lg shadow-sm">
          <DrawerTitle className='mb-4 text-2xl font-bold text-gray-800'>
            {currentView === 'subprofile'
              ? `Notes for Sub-Profile: ${selectedSubProfileName || ''}`
              : `Notes for Profile: ${activeProfile}`}
          </DrawerTitle>
          <DrawerDescription className="text-gray-600">
            {isEditing ? 'Edit your existing note' : 'Create a new note'}
          </DrawerDescription>
        </DrawerHeader>
        <div className="space-y-4 mt-4 px-6">
          <Input
            placeholder="Note Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border-gray-200 focus:border-gray-400 focus:ring-2 focus:ring-gray-200"
          />
          <Textarea
            placeholder="Write your note here..."
            value={description}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setDescription(e.target.value)}
            className="min-h-[100px] w-full border-gray-200 focus:border-gray-400 focus:ring-2 focus:ring-gray-200"
          />
          <div className="flex justify-end space-x-2">
            {isEditing ? (
              <>
                <Button variant="outline" onClick={handleCancel} className="hover:bg-gray-100">Cancel</Button>
                <Button onClick={handleUpdateNote} className="bg-blue-600 hover:bg-blue-700">Update Note</Button>
              </>
            ) : (
              <Button
              onClick={handleAddNote}
              variant="outline"
              className="rounded-md shadow-lg hover:shadow-xl transition-all duration-200 bg-black text-white"
            >
              <Plus className="h-5 w-5 mr-2 " />
              Notes
            </Button>
            )}
          </div>
        </div>

        <ScrollArea className="h-[70vh] mt-4 pb-20 px-6">
          <div className="space-y-4">
            {loading ? (
              <div className="text-center text-gray-600">Loading notes...</div>
            ) : notes.length === 0 ? (
              <div className="text-center text-gray-500">No notes found</div>
            ) : (
              <Accordion
                type="single"
                collapsible
                className="w-full"
                value={expandedNote}
                onValueChange={setExpandedNote}
              >
                {[...notes].reverse().map((note) => (
                  <AccordionItem
                    key={note._id}
                    value={note._id}
                    className="border rounded-lg mb-3 px-4 bg-white shadow-sm hover:shadow-md transition-shadow duration-200"
                  >
                    <AccordionTrigger className="hover:no-underline py-3">
                      <div className="flex justify-between items-center w-full pr-4">
                        <div className="flex flex-col items-start">
                          <h3 className="font-semibold text-left text-gray-800">{note.title}</h3>
                          <p className="text-xs text-gray-500">
                            {new Date(note.createdAt).toLocaleString()}
                          </p>
                        </div>
                        <div className="flex space-x-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleEditNote(note);
                            }}
                            className="h-8 w-8 hover:bg-gray-100"
                          >
                            <Pencil className="h-4 w-4 text-gray-600" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteNote(note._id);
                            }}
                            className="h-8 w-8 hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4 text-red-500" />
                          </Button>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="mx-auto">
                      <div className="space-y-2">
                        <div className="overflow-y-auto overflow-x-auto w-full">
                          <p className="text-sm bg-gray-100 p-2 text-gray-600 whitespace-pre-wrap break-all">
                            {note.description}
                          </p>
                        </div>
                      </div>
                    </AccordionContent>


                  </AccordionItem>
                ))}
              </Accordion>
            )}
          </div>
        </ScrollArea>
      </DrawerContent>
    </Drawer>
  );
}; 