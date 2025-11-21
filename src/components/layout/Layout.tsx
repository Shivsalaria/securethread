import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { PanelGroup, Panel, PanelResizeHandle } from 'react-resizable-panels';
import WebTerminal from '../Kali-terminal/WebTerminal';
import { Notes } from '../common/Notes';
import Markdown, { getLastPathSegment } from '../common/markdown';
import { ScrollArea } from '../ui/scroll-area';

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
  onLogout: () => void;
  children?: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({
  // activeProfile,
  // setActiveProfile,
  // profiles,
  // showProfileDialog,
  // setShowProfileDialog,
  // newProfile,
  // setNewProfile,
  // onAddProfile,
  onLogout,
  children
}) => {
  const location = useLocation();
  const isDashboardRoute = location.pathname.startsWith('/dashboard') || location.pathname.startsWith('/mitre');
  const isMitreRoute = location.pathname.startsWith('/mitre');
  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 overflow-hidden">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden min-h-0">
        <Topbar getLastPathSegment={getLastPathSegment} onLogout={onLogout} />

        <main className="flex-1 min-h-0 p-1 relative flex flex-col overflow-hidden">
          <div className="flex flex-col flex-1 min-h-0 w-full">
            {isDashboardRoute ? (
              isMitreRoute ? (
                <div className="w-full mt-1 flex-1 min-h-0 overflow-x-auto overflow-y-auto scroll-smooth mitre-horizontal-scroll">
                  <div className="min-h-full w-full">
                    {children || <Outlet />}
                  </div>
                </div>
              ) : (
                <ScrollArea className="w-full mt-1 flex-1 min-h-0 pr-2">
                  <div className="min-h-full">
                    {children || <Outlet />}
                  </div>
                </ScrollArea>
              )
            ) : (
              <>
                <div className="flex-1 min-h-0">
                  <PanelGroup direction="horizontal" className="h-full min-h-0 rounded-md border border-gray-200 bg-white">
                    <Panel defaultSize={70} className="h-full">
                      <div className="h-full">
                        <WebTerminal />
                      </div>
                    </Panel>
                    <PanelResizeHandle className="w-1 bg-gradient-to-r from-gray-200 via-blue-200 to-gray-200 hover:from-blue-400 hover:via-blue-500 hover:to-blue-400 transition-all duration-200" />
                    <Panel defaultSize={30} className="h-full">
                      <div className="p-1 h-full">
                        <Markdown
                          actionSlot={
                            <Notes triggerClassName="bg-black text-white" />
                          }
                        />
                      </div>
                    </Panel>
                  </PanelGroup>
                </div>
                <div className="w-full mt-2">
                  {children || <Outlet />}
                </div>
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout; 