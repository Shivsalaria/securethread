import React from 'react';
import {
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
} from "@/components/ui/drawer";
import { CurrentView } from './types.ts';

interface NotesHeaderProps {
  currentView: CurrentView;
  selectedSubProfileName?: string;
  activeProfile?: string | null;
  isEditing: boolean;
}

export const NotesHeader: React.FC<NotesHeaderProps> = ({
  currentView,
  selectedSubProfileName,
  activeProfile,
  isEditing,
}) => (
  <DrawerHeader className="bg-gradient-to-b from-[#050f22] to-transparent rounded-t-lg border-b border-white/10">
    <DrawerTitle className="text-2xl font-bold text-white">
      {currentView === 'subprofile'
        ? `Notes for Sub-Profile: ${selectedSubProfileName || ''}`
        : `Notes for Profile: ${activeProfile ?? ''}`}
    </DrawerTitle>
    <DrawerDescription className="text-slate-400 px-2 py-2">
      {isEditing ? 'Edit your existing note' : 'Create a new note'}
    </DrawerDescription>
  </DrawerHeader>
);

