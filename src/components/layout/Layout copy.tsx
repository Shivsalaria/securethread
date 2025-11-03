import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { PanelGroup, Panel, PanelResizeHandle } from 'react-resizable-panels';
import WebTerminal from '../Kali-terminal/WebTerminal';
import { Notes } from '../common/Notes';
// import { ChatAi } from '../common/chatAi';

interface LayoutProps {
  activeProfile: string | null;
  setActiveProfile: (profile: string | null) => void;
  profiles: Array<{
    id: string;
    name: string;
    target: string;
  }>;
  showProfileDialog: boolean;
  setShowProfileDialog: (show: boolean) => void;
  newProfile: {
    name: string;
    target: string;
    description: string;
  };
  setNewProfile: (profile: { name: string; target: string; description: string }) => void;
  onAddProfile: () => void;
  children?: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({
  children
}) => {
  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 overflow-hidden">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar />

        <main className="flex-1 overflow-auto p-1 relative">
          <PanelGroup direction="horizontal">
            <Panel defaultSize={70}>
              <div className="h-full">
                <WebTerminal />
              </div>
            </Panel>
            <PanelResizeHandle className="w-1 bg-gradient-to-r from-gray-200 via-blue-200 to-gray-200 hover:from-blue-400 hover:via-blue-500 hover:to-blue-400 transition-all duration-200" />
            <Panel defaultSize={30}>
              <div className=" p-1">
                {children || <Outlet />}
                <Notes />
                {/* <ChatAi /> */}
              </div>
            </Panel>
          </PanelGroup>
        </main>
      </div>
    </div>
  );
};

export default Layout; 