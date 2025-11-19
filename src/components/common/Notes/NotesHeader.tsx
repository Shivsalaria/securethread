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
  <DrawerHeader className="bg-white rounded-t-lg shadow-sm">
    <DrawerTitle className=" text-2xl font-bold text-gray-800">
      {currentView === 'subprofile'
        ? `Notes for Sub-Profile: ${selectedSubProfileName || ''}`
        : `Notes for Profile: ${activeProfile ?? ''}`}
    </DrawerTitle>
    <DrawerDescription className="text-gray-600 px-2 py-2">
      {isEditing ? 'Edit your existing note' : 'Create a new note'}
    </DrawerDescription>
  </DrawerHeader>
);

