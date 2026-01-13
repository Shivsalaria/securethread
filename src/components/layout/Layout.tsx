import React, { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
// import { PanelGroup, Panel, PanelResizeHandle } from 'react-resizable-panels';
import WebTerminal from '../Kali-terminal/WebTerminal';
import { getLastPathSegment } from '../common/markdown';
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

const SIDEBAR_PIN_KEY = 'sidebarPinned';

const Layout: React.FC<LayoutProps> = ({
  onLogout,
  children
}) => {
  const location = useLocation();
  // Check if route is dashboard
  const isDashboardRoute = location.pathname.startsWith('/dashboard');
  
  // Check if route is Command and Control (these use C2Channel layout - full page, no terminal)
  // Check for both /commandAndControl/ and /mitreAttack/commandAndControl/ paths
  const isCommandAndControlRoute = location.pathname.includes('/commandAndControl/') || location.pathname.startsWith('/commandAndControl');
  
  // Check if route is MITRE/ATLAS home pages or C2 Flow Chart (these don't show terminal)
  const isMitreHomeRoute = location.pathname === '/mitreAttack/mitreHome/mitre-home' || 
                           location.pathname === '/mitreAttack/mitreHome/c2-flow-chart' ||
                           location.pathname === '/mitreAtlas/atlasHome/atlas-home' ||
                           location.pathname === '/mitreHome/mitre-home' || // Legacy route
                           location.pathname === '/atlasHome/atlas-home'; // Legacy route

  // Lifted state for sidebar pinning
  const [isSidebarPinned, setIsSidebarPinned] = useState<boolean>(() => {
    return localStorage.getItem(SIDEBAR_PIN_KEY) === 'true';
  });

  useEffect(() => {
    localStorage.setItem(SIDEBAR_PIN_KEY, isSidebarPinned.toString());
  }, [isSidebarPinned]);

  return (
    <div className="flex h-screen bg-[#282828] text-slate-100 overflow-hidden">
      <Sidebar isPinned={isSidebarPinned} />

      <div className="flex-1 flex flex-col overflow-hidden min-h-0 bg-[#282828]">
        <Topbar
          getLastPathSegment={getLastPathSegment}
          onLogout={onLogout}
          isSidebarPinned={isSidebarPinned}
          setIsSidebarPinned={setIsSidebarPinned}
        />

        <main className={`flex-1 min-h-0 relative flex flex-col overflow-hidden ${isCommandAndControlRoute ? '' : 'p-1'}`}>
          <div className="flex flex-col flex-1 min-h-0 w-full">
            {isDashboardRoute || isMitreHomeRoute || isCommandAndControlRoute ? (
              isCommandAndControlRoute ? (
                <div className="w-full flex-1 min-h-0 overflow-hidden">
                  {children || <Outlet />}
                </div>
              ) : isMitreHomeRoute ? (
                <div className="w-full mt-1 flex-1 min-h-0 overflow-x-auto overflow-y-auto scroll-smooth mitre-horizontal-scroll">
                  <div className="min-h-full w-full ">
                    {children || <Outlet />}
                  </div>
                </div>
              ) : (
                <ScrollArea className="w-full mt-1 flex-1 min-h-0 pr-2">
                  <div className="min-h-full ">
                    {children || <Outlet />}
                  </div>
                </ScrollArea>
              )
            ) : (
              <>
                <div className="flex-1 min-h-0">
                  {/* <PanelGroup
                    direction="horizontal"
                    className="h-full min-h-0 rounded-sm border border-white/10 bg-[#282828] shadow-2xl shadow-black/40"
                  > */}
                    {/* <Panel defaultSize={71} className="h-full"> */}
                      <div className="h-full bg-[#282828]">
                        <WebTerminal />
                      </div>
                    {/* </Panel> */}
                    {/* <PanelResizeHandle className="w-1 bg-gradient-to-r from-emerald-500/30 via-cyan-500/30 to-emerald-500/30 hover:from-emerald-400 hover:via-cyan-400 hover:to-emerald-400 transition-all duration-200" />
                    <Panel defaultSize={29} className="h-full">
                      <div className="h-full p-1 bg-[#050911]">
                        <Markdown />
                      </div>
                    </Panel> */}
                  {/* </PanelGroup> */}
                </div>
                {/* <div className="w-full mt-2 bg-[#282828] rounded-md border border-white/5 p-2">
                  {children || <Outlet />}
                </div> */}
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout; 