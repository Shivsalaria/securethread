import React from 'react';
import {
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
} from "@/components/ui/drawer";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CurrentView } from './types.ts';

interface NotesHeaderProps {
  currentView: CurrentView;
  selectedSubProfileName?: string;
  activeProfile?: string | null;
  isEditing: boolean;
  activeTab: string;
  onTabChange: (value: string) => void;
}

export const NotesHeader: React.FC<NotesHeaderProps> = ({
  currentView,
  selectedSubProfileName,
  activeProfile,
  // isEditing,
  activeTab,
  onTabChange,
}) => (
  <DrawerHeader className=" rounded-t-lg border-b border-white/10">
    <DrawerTitle className="text-2xl font-bold text-white px-2 mt-2">
      {currentView === 'subprofile'
        ? `Findings for Sub-Profile: ${selectedSubProfileName || ''}`
        : `Findings for Profile: ${activeProfile ?? ''}`}
    </DrawerTitle>
    <DrawerDescription className="text-slate-400 px-2 py-2 mb-4">
      {/* {isEditing ? 'Edit your existing note' : 'Create a new note'} */}
    </DrawerDescription>
    <Tabs value={activeTab} onValueChange={onTabChange} className="w-full">
      <TabsList className="bg-slate-800 text-slate-300 rounded-lg p-1 w-full grid grid-cols-2">
        <TabsTrigger
          value="findings"
          className="data-[state=active]:bg-slate-900 data-[state=active]:text-white rounded-md"
        >
          Findings List
        </TabsTrigger>
        <TabsTrigger
          value="notes"
          className="data-[state=active]:bg-slate-900 data-[state=active]:text-white rounded-md"
        >
         Add Findings 
        </TabsTrigger>
      </TabsList>
    </Tabs>
  </DrawerHeader>
);

