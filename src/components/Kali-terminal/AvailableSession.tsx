// import React, { useEffect, useState, useMemo } from 'react';
// import socketService from '../../redux/services/socketService.ts';
// import { Button } from '@/components/ui/button';
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogDescription,
//   DialogFooter,
// } from '@/components/ui/dialog';
// import { Separator } from '@/components/ui/separator';
// import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
// import { ScrollArea } from '@/components/ui/scroll-area';

// // Type definitions – path can be "mitreAtlas" or full path like "mitreAttack/reconnaissance/active-scanning"
// type Session = {
//   sessionId: string;
//   name: string;
//   lastActivity?: string;
//   path?: string;
// };

// // Get starting path (first segment) for tab matching: "mitreAttack/..." -> "mitreAttack", "mitreAtlas" -> "mitreAtlas"
// const getPathRoot = (path: string | undefined): string | null => {
//   if (!path || typeof path !== 'string') return null;
//   const trimmed = path.trim();
//   if (!trimmed) return null;
//   const firstSegment = trimmed.split('/')[0];
//   return firstSegment || null;
// };

// const PATH_MITRE_ATTACK = 'mitreAttack';
// const PATH_MITRE_ATLAS = 'mitreAtlas';

// type AvailableSessionProps = {
//   open: boolean;
//   onConnect: (sessionId: string) => void;
//   onCancel: () => void;
//   onDelete: (sessionId: string) => void;
//   connectedSessionIds?: Set<string>;
//   /** User ka current location path (e.g. /mitreAtlas/reconnaissance/active-scanning) – iske basis par pehla tab select hota hai */
//   currentPath?: string;
// };

// const AvailableSession: React.FC<AvailableSessionProps> = ({ open, onConnect, onCancel, onDelete, connectedSessionIds, currentPath }) => {
//   // State for sessions list and delete confirmation
//   const [sessions, setSessions] = useState<Session[]>([]);
//   const [loading, setLoading] = useState<boolean>(true);
//   const [sessionToDelete, setSessionToDelete] = useState<string | null>(null);
//   const [deleteDialogOpen, setDeleteDialogOpen] = useState<boolean>(false);
//   const [activePathTab, setActivePathTab] = useState<string>(PATH_MITRE_ATTACK);

//   useEffect(() => {
//     // Only fetch sessions when dialog is open
//     if (open) {
//       setLoading(true);
      
//       // Ensure socket is connected
//       if (!socketService.socket) {
//         socketService.connect();
//       }
      
//       const socket = socketService.socket;
//       if (!socket) {
//         console.error('Socket not available');
//         setLoading(false);
//         return;
//       }
      
//       // Request available sessions from the server
//       socketService.getSessions();
      
//       // Set up event listener for available sessions response
//       const handleAvailableSessions = (sessionsList: Session[]) => {
//         console.log('[AvailableSession] sessions received:', sessionsList);
//         setSessions(sessionsList);
//         setLoading(false);
//       };
      
//       // Register the event listener
//       socket.on('available_sessions', handleAvailableSessions);
      
//       // Clean up the event listener when component unmounts or dialog closes
//       return () => {
//         if (socket) {
//           socket.off('available_sessions', handleAvailableSessions);
//         }
//       };
//     }
//   }, [open]);

//   // Pehla tab user ke current path ke hisaab: mitreAtlas path pe ho toh Mitre Atlas tab, warna Mitre Attack
//   useEffect(() => {
//     if (!open) return;
//     const root = getPathRoot(currentPath);
//     if (root && root.toLowerCase() === PATH_MITRE_ATLAS.toLowerCase()) {
//       setActivePathTab(PATH_MITRE_ATLAS);
//     } else {
//       setActivePathTab(PATH_MITRE_ATTACK);
//     }
//   }, [open, currentPath]);

//   // Split sessions by path root: mitreAttack vs mitreAtlas (location/path ke basis par)
//   const { mitreAttackSessions, mitreAtlasSessions } = useMemo(() => {
//     const attack: Session[] = [];
//     const atlas: Session[] = [];
//     for (const s of sessions) {
//       const root = getPathRoot(s.path);
//       if (root && root.toLowerCase() === PATH_MITRE_ATLAS.toLowerCase()) {
//         atlas.push(s);
//       } else {
//         // mitreAttack or no path / unknown path -> show in Mitre Attack tab
//         attack.push(s);
//       }
//     }
//     return { mitreAttackSessions: attack, mitreAtlasSessions: atlas };
//   }, [sessions]);

//   // Format date for display
//   const formatDate = (dateString: string | undefined): string => {
//     if (!dateString) return '—';
//     const date = new Date(dateString);
//     return date.toLocaleString();
//   };

//   // Handle connect button click
//   const handleConnect = (sessionId: string): void => {
//     onConnect(sessionId);
//   };
  
//   // Handle delete button click - show confirmation dialog
//   const handleDeleteClick = (sessionId: string): void => {
//     setSessionToDelete(sessionId);
//     setDeleteDialogOpen(true);
//   };
  
//   // Confirm deletion
//   const confirmDelete = (): void => {
//     if (sessionToDelete) {
//       onDelete(sessionToDelete);
//       setSessionToDelete(null);
//       setDeleteDialogOpen(false);
//     }
//   };
  
//   // Cancel deletion
//   const cancelDelete = (): void => {
//     setSessionToDelete(null);
//     setDeleteDialogOpen(false);
//   };

//   // Render session list for a given array (used in both tabs)
//   const renderSessionList = (list: Session[]) => (
//     <div className="space-y-0">
//       {list.map((session, index) => (
//         <div key={session.sessionId}>
//           <div className="flex items-center justify-between py-4 px-1 hover:bg-gray-800 rounded-md transition-colors">
//             <div className="flex-1">
//               <div className="mb-1.5 font-medium text-gray-100">
//                 session: <span className="text-blue-400">&quot;{session.name}&quot;</span>
//                 {session.path && (
//                   <span className="text-gray-500 text-sm ml-2">path: {session.path}</span>
//                 )}
//               </div>
//               <div className="text-sm text-gray-400">
//                 last activity: <span className="text-gray-300">{formatDate(session.lastActivity)}</span>
//               </div>
//             </div>
//             <div className="flex gap-2 ml-4">
//               <Button
//                 variant="destructive"
//                 size="sm"
//                 onClick={() => handleDeleteClick(session.sessionId)}
//                 className="bg-red-600 hover:bg-red-700 text-white border-0 rounded-sm"
//               >
//                 delete
//               </Button>
//               <Button
//                 variant="default"
//                 size="sm"
//                 onClick={() => {
//                   const isConnected = connectedSessionIds?.has(session.sessionId);
//                   if (!isConnected) {
//                     handleConnect(session.sessionId);
//                   }
//                 }}
//                 disabled={connectedSessionIds?.has(session.sessionId)}
//                 className={`${connectedSessionIds?.has(session.sessionId) ? 'bg-gray-700 text-gray-400 cursor-not-allowed border-gray-600' : 'bg-green-600 hover:bg-green-700 text-white border-0 rounded-sm'}`}
//               >
//                 {connectedSessionIds?.has(session.sessionId) ? 'connected' : 'connect'}
//               </Button>
//             </div>
//           </div>
//           {index < list.length - 1 && <Separator className="bg-gray-700" />}
//         </div>
//       ))}
//     </div>
//   );

//   return (
//     <>
//       {/* Main Available Sessions Dialog */}
//       <Dialog open={open} onOpenChange={onCancel}>
//         <DialogContent className="max-w-[800px] sm:max-w-[800px] bg-gray-900 border-gray-700 text-gray-100">
//           <DialogHeader>
//             <DialogTitle className="text-gray-100 text-xl font-semibold">Available Sessions</DialogTitle>
//           </DialogHeader>
          
//           <Separator className="bg-gray-700" />
          
//           {/* Content – path ke basis par 2 tabs: Mitre Attack, Mitre Atlas; session list scrollable */}
//           <div className="w-full">
//             {loading ? (
//               <div className="py-8 text-center text-gray-400">Loading sessions...</div>
//             ) : sessions.length === 0 ? (
//               <div className="py-8 text-center text-gray-400">No available sessions</div>
//             ) : (
//               <Tabs value={activePathTab} onValueChange={setActivePathTab} className="w-full">
//                 <TabsList className="grid w-full grid-cols-2 bg-gray-800 border border-gray-700 p-1 rounded-lg mb-3">
//                   <TabsTrigger
//                     value={PATH_MITRE_ATTACK}
//                     className="data-[state=active]:bg-gray-700 data-[state=active]:text-gray-100 text-gray-400"
//                   >
//                     Mitre Attack {mitreAttackSessions.length > 0 && `(${mitreAttackSessions.length})`}
//                   </TabsTrigger>
//                   <TabsTrigger
//                     value={PATH_MITRE_ATLAS}
//                     className="data-[state=active]:bg-gray-700 data-[state=active]:text-gray-100 text-gray-400"
//                   >
//                     Mitre Atlas {mitreAtlasSessions.length > 0 && `(${mitreAtlasSessions.length})`}
//                   </TabsTrigger>
//                 </TabsList>
//                 <TabsContent value={PATH_MITRE_ATTACK} className="mt-0 focus-visible:outline-none">
//                   {mitreAttackSessions.length === 0 ? (
//                     <div className="py-8 text-center text-gray-400">No sessions for Mitre Attack</div>
//                   ) : (
//                     <ScrollArea className="h-[320px] w-full rounded-md border border-gray-700/50 pr-2 [&>[data-radix-scroll-area-viewport]]:rounded-md">
//                       {renderSessionList(mitreAttackSessions)}
//                     </ScrollArea>
//                   )}
//                 </TabsContent>
//                 <TabsContent value={PATH_MITRE_ATLAS} className="mt-0 focus-visible:outline-none">
//                   {mitreAtlasSessions.length === 0 ? (
//                     <div className="py-8 text-center text-gray-400">No sessions for Mitre Atlas</div>
//                   ) : (
//                     <ScrollArea className="h-[320px] w-full rounded-md border border-gray-700/50 pr-2 [&>[data-radix-scroll-area-viewport]]:rounded-md">
//                       {renderSessionList(mitreAtlasSessions)}
//                     </ScrollArea>
//                   )}
//                 </TabsContent>
//               </Tabs>
//             )}
//           </div>
          
//           <Separator className="bg-gray-700" />
          
//           {/* Footer */}
//           <DialogFooter>
//             <Button 
//               variant="outline"
//               onClick={onCancel}
//               className="border-gray-600 text-gray-300 bg-gray-800"
//             >
//               Cancel
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
      
//       {/* Delete Confirmation Dialog */}
//       <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
//         <DialogContent className="max-w-[350px] sm:max-w-[350px] bg-gray-900 border-gray-700 text-gray-100">
//           <DialogHeader>
//             <DialogTitle className="text-gray-100 text-xl font-semibold">Delete Session</DialogTitle>
//             <DialogDescription className="text-center text-gray-400">
//               Are you sure you want to delete this session?
//               <br />
//               <span className="text-red-400 font-medium">This action cannot be undone.</span>
//             </DialogDescription>
//           </DialogHeader>
//           <DialogFooter className="sm:justify-center">
//             <Button 
//               variant="outline"
//               onClick={cancelDelete}
//               className="border-gray-600 text-gray-300 bg-gray-800 hover:bg-gray-800 hover:text-gray-100"
//             >
//               Cancel
//             </Button>
//             <Button 
//               variant="destructive"
//               onClick={confirmDelete}
//               className="bg-red-600 hover:bg-red-700 text-white border-0 rounded-sm"
//             >
//               Delete
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
      
//     </>
//   );
// };

// export default AvailableSession;


import React, { useEffect, useState, useMemo } from 'react';
import socketService from '../../redux/services/socketService.ts';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';

// Type definitions – path can be "mitreAtlas" or full path like "mitreAttack/reconnaissance/active-scanning"
type Session = {
  sessionId: string;
  name: string;
  lastActivity?: string;
  path?: string;
};

// Get starting path (first segment) for tab matching: "mitreAttack/..." -> "mitreAttack", "mitreAtlas" -> "mitreAtlas"
const getPathRoot = (path: string | undefined): string | null => {
  if (!path || typeof path !== 'string') return null;
  const trimmed = path.trim();
  if (!trimmed) return null;
  const firstSegment = trimmed.split('/')[0];
  return firstSegment || null;
};

const PATH_MITRE_ATTACK = 'mitreAttack';
const PATH_MITRE_ATLAS = 'mitreAtlas';

/** Path root → tab display name (Attack / Atlas) */
const getPathRootDisplayName = (root: string): string => {
  if (root === PATH_MITRE_ATTACK) return 'Attack Infra';
  if (root === PATH_MITRE_ATLAS) return 'Attack Ai';
  return root;
};

type AvailableSessionProps = {
  open: boolean;
  onConnect: (sessionId: string) => void;
  onCancel: () => void;
  onDelete: (sessionId: string) => void;
  connectedSessionIds?: Set<string>;
  /** User ka current location path (e.g. /mitreAtlas/reconnaissance/active-scanning) – iske basis par pehla tab select hota hai */
  currentPath?: string;
};

const AvailableSession: React.FC<AvailableSessionProps> = ({ open, onConnect, onCancel, onDelete, connectedSessionIds, currentPath }) => {
  // State for sessions list and delete confirmation
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [sessionToDelete, setSessionToDelete] = useState<string | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState<boolean>(false);
  const [activePathTab, setActivePathTab] = useState<string>(PATH_MITRE_ATTACK);

  useEffect(() => {
    // Only fetch sessions when dialog is open; dono frameworks ke liye alag-alag request
    if (open) {
      setLoading(true);
      setSessions([]);

      if (!socketService.socket) {
        socketService.connect();
      }

      const socket = socketService.socket;
      if (!socket) {
        console.error('Socket not available');
        setLoading(false);
        return;
      }

      // Server framework se segregate karta hai – dono frameworks ke sessions lene ke liye dono call karo
      const handleAvailableSessions = (payload: Session[] | { framework?: string; sessions?: Session[] }) => {
        // console.log('[AvailableSession] sessions received:', payload);
        let list: Session[] = [];
        let frameworkHint: string | undefined;
        if (Array.isArray(payload)) {
          list = payload;
        } else if (payload && typeof payload === 'object' && Array.isArray((payload as { sessions?: Session[] }).sessions)) {
          frameworkHint = (payload as { framework?: string }).framework;
          list = (payload as { sessions: Session[] }).sessions.map((s) =>
            s.path ? s : { ...s, path: frameworkHint || s.path }
          );
        }
        setSessions((prev) => {
          const combined = [...prev, ...list];
          const byId = new Map(combined.map((s) => [s.sessionId, s]));
          return Array.from(byId.values());
        });
        setLoading(false);
      };

      socket.on('available_sessions', handleAvailableSessions);

      socketService.getSessions(PATH_MITRE_ATTACK);
      socketService.getSessions(PATH_MITRE_ATLAS);

      return () => {
        if (socket) {
          socket.off('available_sessions', handleAvailableSessions);
        }
      };
    }
  }, [open]);

  // Pehla tab user ke current path ke hisaab: mitreAtlas path pe ho toh Mitre Atlas tab, warna Mitre Attack
  useEffect(() => {
    if (!open) return;
    const root = getPathRoot(currentPath);
    if (root && root.toLowerCase() === PATH_MITRE_ATLAS.toLowerCase()) {
      setActivePathTab(PATH_MITRE_ATLAS);
    } else {
      setActivePathTab(PATH_MITRE_ATTACK);
    }
  }, [open, currentPath]);

  // Split sessions by path root: mitreAttack vs mitreAtlas (location/path ke basis par)
  const { mitreAttackSessions, mitreAtlasSessions } = useMemo(() => {
    const attack: Session[] = [];
    const atlas: Session[] = [];
    for (const s of sessions) {
      const root = getPathRoot(s.path);
      if (root && root.toLowerCase() === PATH_MITRE_ATLAS.toLowerCase()) {
        atlas.push(s);
      } else {
        // mitreAttack or no path / unknown path -> show in Mitre Attack tab
        attack.push(s);
      }
    }
    return { mitreAttackSessions: attack, mitreAtlasSessions: atlas };
  }, [sessions]);

  // Format date for display
  const formatDate = (dateString: string | undefined): string => {
    if (!dateString) return '—';
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  // Handle connect button click
  const handleConnect = (sessionId: string): void => {
    onConnect(sessionId);
  };
  
  // Handle delete button click - show confirmation dialog
  const handleDeleteClick = (sessionId: string): void => {
    setSessionToDelete(sessionId);
    setDeleteDialogOpen(true);
  };
  
  // Confirm deletion
  const confirmDelete = (): void => {
    if (sessionToDelete) {
      onDelete(sessionToDelete);
      setSessionToDelete(null);
      setDeleteDialogOpen(false);
    }
  };
  
  // Cancel deletion
  const cancelDelete = (): void => {
    setSessionToDelete(null);
    setDeleteDialogOpen(false);
  };

  // Render session list for a given array (used in both tabs)
  const renderSessionList = (list: Session[]) => (
    <div className="space-y-0">
      {list.map((session, index) => (
        <div key={session.sessionId}>
          <div className="flex items-center justify-between py-4 px-1 hover:bg-gray-800 rounded-md transition-colors">
            <div className="flex-1">
              <div className="mb-1.5 font-medium text-gray-100">
                session: <span className="text-blue-400">&quot;{session.name}&quot;</span>
                {session.path && (
                  <span className="text-gray-500 text-sm ml-2">path: {session.path}</span>
                )}
              </div>
              <div className="text-sm text-gray-400">
                last activity: <span className="text-gray-300">{formatDate(session.lastActivity)}</span>
              </div>
            </div>
            <div className="flex gap-2 ml-4">
              <Button
                variant="destructive"
                size="sm"
                onClick={() => handleDeleteClick(session.sessionId)}
                className="bg-red-600 hover:bg-red-700 text-white border-0 rounded-sm"
              >
                delete
              </Button>
              <Button
                variant="default"
                size="sm"
                onClick={() => {
                  const isConnected = connectedSessionIds?.has(session.sessionId);
                  if (!isConnected) {
                    handleConnect(session.sessionId);
                  }
                }}
                disabled={connectedSessionIds?.has(session.sessionId)}
                className={`${connectedSessionIds?.has(session.sessionId) ? 'bg-gray-700 text-gray-400 cursor-not-allowed border-gray-600' : 'bg-green-600 hover:bg-green-700 text-white border-0 rounded-sm'}`}
              >
                {connectedSessionIds?.has(session.sessionId) ? 'connected' : 'connect'}
              </Button>
            </div>
          </div>
          {index < list.length - 1 && <Separator className="bg-gray-700" />}
        </div>
      ))}
    </div>
  );

  return (
    <>
      {/* Main Available Sessions Dialog */}
      <Dialog open={open} onOpenChange={onCancel}>
        <DialogContent className="max-w-[800px] sm:max-w-[800px] bg-gray-900 border-gray-700 text-gray-100">
          <DialogHeader>
            <DialogTitle className="text-gray-100 text-xl font-semibold">Available Sessions</DialogTitle>
          </DialogHeader>
          
          <Separator className="bg-gray-700" />
          
          {/* Content – path ke basis par 2 tabs: Mitre Attack, Mitre Atlas; session list scrollable */}
          <div className="w-full">
            {loading ? (
              <div className="py-8 text-center text-gray-400">Loading sessions...</div>
            ) : sessions.length === 0 ? (
              <div className="py-8 text-center text-gray-400">No available sessions</div>
            ) : (
              <Tabs value={activePathTab} onValueChange={setActivePathTab} className="w-full">
                <TabsList className="grid w-full grid-cols-2 bg-gray-800 border border-gray-700 p-1 rounded-lg mb-3">
                  <TabsTrigger
                    value={PATH_MITRE_ATTACK}
                    className="data-[state=active]:bg-gray-700 data-[state=active]:text-gray-100 text-gray-400"
                  >
                    {getPathRootDisplayName(PATH_MITRE_ATTACK)} {mitreAttackSessions.length > 0 && `(${mitreAttackSessions.length})`}
                  </TabsTrigger>
                  <TabsTrigger
                    value={PATH_MITRE_ATLAS}
                    className="data-[state=active]:bg-gray-700 data-[state=active]:text-gray-100 text-gray-400"
                  >
                    {getPathRootDisplayName(PATH_MITRE_ATLAS)} {mitreAtlasSessions.length > 0 && `(${mitreAtlasSessions.length})`}
                  </TabsTrigger>
                </TabsList>
                <TabsContent value={PATH_MITRE_ATTACK} className="mt-0 focus-visible:outline-none">
                  {mitreAttackSessions.length === 0 ? (
                    <div className="py-8 text-center text-gray-400">No sessions for Attack Infra</div>
                  ) : (
                    <ScrollArea className="h-[320px] w-full rounded-md border border-gray-700/50 pr-2 [&>[data-radix-scroll-area-viewport]]:rounded-md">
                      {renderSessionList(mitreAttackSessions)}
                    </ScrollArea>
                  )}
                </TabsContent>
                <TabsContent value={PATH_MITRE_ATLAS} className="mt-0 focus-visible:outline-none">
                  {mitreAtlasSessions.length === 0 ? (
                    <div className="py-8 text-center text-gray-400">No sessions for Attack Ai</div>
                  ) : (
                    <ScrollArea className="h-[320px] w-full rounded-md border border-gray-700/50 pr-2 [&>[data-radix-scroll-area-viewport]]:rounded-md">
                      {renderSessionList(mitreAtlasSessions)}
                    </ScrollArea>
                  )}
                </TabsContent>
              </Tabs>
            )}
          </div>
          
          <Separator className="bg-gray-700" />
          
          {/* Footer */}
          <DialogFooter>
            <Button 
              variant="outline"
              onClick={onCancel}
              className="border-gray-600 text-gray-300 bg-gray-800"
            >
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent className="max-w-[450px] bg-gray-900 border-gray-700 text-gray-100">
          <DialogHeader>
            <DialogTitle className="text-gray-100 text-xl font-semibold">Delete Session</DialogTitle>
            <DialogDescription className="text-center text-gray-400">
              Are you sure you want to delete this session?
              <br />
              <span className="text-red-400 font-medium">This action cannot be undone.</span>
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="sm:justify-center">
            <Button 
              variant="outline"
              onClick={cancelDelete}
              className="border-gray-600 text-gray-300 bg-gray-800 hover:bg-gray-800 hover:text-gray-100"
            >
              Cancel
            </Button>
            <Button 
              variant="destructive"
              onClick={confirmDelete}
              className="bg-red-600 hover:bg-red-700 text-white border-0 rounded-sm"
            >
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
    </>
  );
};

export default AvailableSession;

