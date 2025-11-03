import React from 'react';
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Plus, } from 'lucide-react';
import WebTerminal from '../Kali-terminal/WebTerminal.jsx';

export const ChatAi: React.FC = () => {
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button
          variant="outline"
          className="fixed top-24 right-36 rounded-md shadow-lg hover:shadow-xl transition-all duration-200 bg-black text-white"
        >
          <Plus className="h-5 w-5 mr-2 " />
          Terminal
        </Button>
      </DrawerTrigger>
      <DrawerContent className="sm:max-w-[1000px] h-[100vh]">
        <DrawerHeader>
          <DrawerTitle>Terminal</DrawerTitle>
        </DrawerHeader>
        <div className=" mt-12">
          <WebTerminal />
        </div>
      </DrawerContent>
    </Drawer>
  );
};

