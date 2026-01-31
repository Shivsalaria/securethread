import React, { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import LogoutDialog from './LogoutDialog';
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
  onLogout: () => Promise<void>;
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
  
  // Check if route is profile
  const isProfileRoute = location.pathname === '/profile';
  
  // Check if route is Command and Control (these use C2Channel layout - full page, no terminal)
  // Check for both /commandAndControl/ and /mitreAttack/commandAndControl/ paths
  const isCommandAndControlRoute = location.pathname.includes('/commandAndControl/') || location.pathname.startsWith('/commandAndControl');
  
  // Check if route is MITRE/ATLAS home pages (these don't show terminal)
  const isMitreHomeRoute = location.pathname === '/mitreAttack/mitreHome/mitre-home' || 
                           location.pathname === '/mitreAtlas/atlasHome/atlas-home' ||
                           location.pathname === '/mitreAtlas/atlasHome/automated-ai-red-teaming' ||
                           location.pathname === '/mitreHome/mitre-home' || // Legacy route
                           location.pathname === '/atlasHome/atlas-home'; // Legacy route

  // Check if route is MITRE ATT&CK (for visual differentiation)
  const isMitreAttackRoute = location.pathname.startsWith('/mitreAttack/') || 
                             location.pathname.startsWith('/mitreHome/');
  
  // Check if route is MITRE ATLAS (for visual differentiation)
  const isMitreAtlasRoute = location.pathname.startsWith('/mitreAtlas/') || 
                            location.pathname.startsWith('/atlasHome/');

  // Lifted state for sidebar pinning
  const [isSidebarPinned, setIsSidebarPinned] = useState<boolean>(() => {
    return localStorage.getItem(SIDEBAR_PIN_KEY) === 'true';
  });

  const [showLogoutDialog, setShowLogoutDialog] = useState(false);

  useEffect(() => {
    localStorage.setItem(SIDEBAR_PIN_KEY, isSidebarPinned.toString());
  }, [isSidebarPinned]);

  // Determine background accent color
  const getBackgroundAccent = () => {
    if (isMitreAttackRoute) {
      return 'bg-gradient-to-r from-[#6366f1]/5 to-transparent'; // Purple accent
    } else if (isMitreAtlasRoute) {
      return 'bg-gradient-to-r from-[#14b8a6]/5 to-transparent'; // Teal accent
    }
    return '';
  };

  return (
    <div className="flex h-screen bg-[#282828] text-slate-100 overflow-hidden">
      <Sidebar isPinned={isSidebarPinned} onLogoutClick={() => setShowLogoutDialog(true)} />

      <div className={`flex-1 flex flex-col overflow-hidden min-h-0 bg-[#282828] relative`}>
        {/* Left border accent for MITRE routes */}
        {(isMitreAttackRoute || isMitreAtlasRoute) && (
          <div 
            className={`absolute left-0 top-0 bottom-0 w-1 ${
              isMitreAttackRoute 
                ? 'bg-gradient-to-b from-[#6366f1] via-[#8b5cf6] to-[#6366f1]' 
                : 'bg-gradient-to-b from-[#14b8a6] via-[#2dd4bf] to-[#14b8a6]'
            } z-40`}
          />
        )}
        
        {/* Top accent bar for MITRE routes */}
        {(isMitreAttackRoute || isMitreAtlasRoute) && (
          <div 
            className={`absolute top-0 left-0 right-0 h-1 ${
              isMitreAttackRoute 
                ? 'bg-gradient-to-r from-[#6366f1] via-[#8b5cf6] to-[#6366f1]' 
                : 'bg-gradient-to-r from-[#14b8a6] via-[#2dd4bf] to-[#14b8a6]'
            } z-50`}
          />
        )}
        
        <Topbar
          getLastPathSegment={getLastPathSegment}
          onLogoutClick={() => setShowLogoutDialog(true)}
          isSidebarPinned={isSidebarPinned}
          setIsSidebarPinned={setIsSidebarPinned}
        />

        <main className={`flex-1 min-h-0 relative flex flex-col overflow-hidden ${isCommandAndControlRoute ? '' : 'p-0'} ${getBackgroundAccent()}`}>
          <div className="flex flex-col flex-1 min-h-0 w-full">
            {isDashboardRoute || isProfileRoute || isMitreHomeRoute || isCommandAndControlRoute ? (
              isCommandAndControlRoute ? (
                <div className="w-full flex-1 min-h-0 overflow-hidden">
                  {children || <Outlet />}
                </div>
              ) : isMitreHomeRoute ? (
                <div className={`w-full  flex-1 min-h-0 overflow-x-auto overflow-y-auto scroll-smooth mitre-horizontal-scroll ${
                  isMitreAttackRoute 
                    ? 'border-t-2 border-[#6366f1]/30' 
                    : isMitreAtlasRoute 
                    ? 'border-t-2 border-[#14b8a6]/30' 
                    : ''
                }`}>
                  <div className="min-h-full w-full ">
                    {children || <Outlet />}
                  </div>
                </div>
              ) : (
                <ScrollArea className="w-full  flex-1 min-h-0 pr-2">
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

      <LogoutDialog
        open={showLogoutDialog}
        onOpenChange={setShowLogoutDialog}
        onConfirm={onLogout}
      />
    </div>
  );
};

export default Layout; 