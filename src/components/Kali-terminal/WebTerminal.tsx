import React, { useState, useEffect, useCallback } from 'react';
import { X, Plus, List, FolderOpen } from 'lucide-react';
import Terminal from './Terminal';
import NewTerminalModal from './NewTerminalModal';
import AvailableSession from './AvailableSession';
import FileSystem from './FileSystem';
import socketService from '../../redux/services/socketService';
import { Button } from '../ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';
import { ActionButtons } from '../common/ActionButtons';
import { useLocation } from 'react-router-dom';
import { APP_VERSION, APP_BRANDING } from '@/constants/app';

// Type definitions
type ActiveSession = {
  id: string;
  name: string;
  lastCommand?: string;
  lastOutput?: string;
};

type TerminalCreatedEvent = {
  sessionId: string;
  name: string;
};

type SessionDeletedEvent = {
  sessionId: string;
};

type SessionConnectedEvent = {
  sessionId: string;
  name: string;
  lastCommand?: string;
  lastOutput?: string;
};

type SocketErrorEvent = {
  message: string;
};

// Derive a human-readable terminal name from the current path.
// Example: "/mitreAtlas/reconnaissance/active-scanning" -> "active scanning"
const deriveDefaultTerminalName = (pathname?: string | null): string => {
  if (!pathname) return '';
  const cleaned = pathname.replace(/^\/+/, '');
  if (!cleaned) return '';
  const segments = cleaned.split('/');
  const last = segments[segments.length - 1];
  if (!last) return '';
  const decoded = decodeURIComponent(last);
  return decoded.replace(/[-_]+/g, ' ');
};

const WebTerminal: React.FC = () => {
  const location = useLocation();
  // Track all opened sessions for tabs
  const [sessions, setSessions] = useState<ActiveSession[]>([]);
  // Track which session tab is active (selected)
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  // Track which session ids are confirmed "connected" by server
  const [connectedSessionIds, setConnectedSessionIds] = useState<Set<string>>(new Set());

  // UI state for modals and panels
  const [showNewTerminalModal, setShowNewTerminalModal] = useState<boolean>(false);
  const [showAvailableSessions, setShowAvailableSessions] = useState<boolean>(false);
  const [showFileSystem, setShowFileSystem] = useState<boolean>(false);
  const [closeActionDrawersSignal, setCloseActionDrawersSignal] = useState(0);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState<boolean>(false);
  const [sessionToDelete, setSessionToDelete] = useState<string | null>(null);

  // Connect to socket server when component mounts
  useEffect(() => {
    const socket = socketService.connect();

    // Listen for created terminal events
    const handleTerminalCreated = ({ sessionId, name }: TerminalCreatedEvent) => {
      // console.log(`Terminal created: ${sessionId} (${name})`);

      // Add a new session tab immediately in "connecting" state
      setSessions((prev) => {
        const exists = prev.some((s) => s.id === sessionId);
        if (exists) return prev;
        return [...prev, { id: sessionId, name, lastOutput: '' }];
      });

      // Focus this new tab
      setActiveSessionId(sessionId);

      // Auto-connect to this session; only render terminal after "session_connected"
      socketService.connectToSession(sessionId);

      // Hide the modal
      setShowNewTerminalModal(false);
    };

    // Listen for session deleted events
    const handleSessionDeleted = ({ sessionId }: SessionDeletedEvent) => {
      // console.log(`Session deleted: ${sessionId}`);

      // Remove from tabs and update active session if needed
      setSessions((prev) => {
        const updated = prev.filter((s) => s.id !== sessionId);
        // If deleted session was active and there are remaining sessions, switch to first one
        setActiveSessionId((currentId) => {
          if (currentId === sessionId) {
            return updated.length > 0 ? updated[0].id : null;
          }
          return currentId;
        });
        return updated;
      });
      
      setConnectedSessionIds((prev) => {
      const copy = new Set(prev);
      copy.delete(sessionId);
      return copy;
    });
    };

    // Listen for session connection events
    const handleSessionConnected = ({ sessionId, name, lastCommand, lastOutput }: SessionConnectedEvent) => {
      // console.log(`Connected to session: ${sessionId} (${name})`);

      // Mark session as connected and update its meta/output
      setConnectedSessionIds((prev) => new Set(prev).add(sessionId));
      setSessions((prev) =>
        prev.map((s) =>
          s.id === sessionId
            ? {
                id: sessionId,
                name,
                lastCommand: lastCommand,
                lastOutput: lastOutput || ''
              }
            : s
        )
      );

      // Hide the available sessions panel
      setShowAvailableSessions(false);
    };

    // Error handling
    const handleError = ({ message }: SocketErrorEvent) => {
      // console.error('Socket error:', message);
      alert(`Error: ${message}`);
    };

    // Register event listeners
    socket.on('terminal_created', handleTerminalCreated);
    socket.on('session_deleted', handleSessionDeleted);
    socket.on('session_connected', handleSessionConnected);
    socket.on('error', handleError);

    // Clean up socket connection when component unmounts
    return () => {
      socket.off('terminal_created', handleTerminalCreated);
      socket.off('session_deleted', handleSessionDeleted);
      socket.off('session_connected', handleSessionConnected);
      socket.off('error', handleError);
      // Don't disconnect here as other components might be using it
      // socketService.disconnect();
    };
  }, []); // Empty dependency array - only run on mount

  // Handler for New Terminal button
  const handleNewTerminal = useCallback((): void => {
    setShowNewTerminalModal(true);
  }, []);

  // Handler for creating a terminal with name
  const handleCreateTerminal = useCallback((name: string): void => {
    const rawName = name || 'Terminal';
    const trimmedName = rawName.trim();

    // Derive path from current URL, e.g.
    // /mitreAttack/mitreHome/mitre-home  -> path = "mitreAttack"
    // /mitreAtlas/atlasHome/atlas-home  -> path = "mitreAtlas"
    let path: string | undefined;
    if (location?.pathname) {
      const cleaned = location.pathname.replace(/^\/+/, '');
      if (cleaned) {
        const [rootSegment] = cleaned.split('/');
        path = rootSegment || undefined;
      }
    }

    if (path) {
      console.log('[WebTerminal] Creating terminal with:', {
        name: trimmedName,
        path,
      });
    } else {
      console.log('[WebTerminal] Creating terminal with:', {
        name: trimmedName,
      });
    }

    socketService.createTerminal(trimmedName, path);
  }, [location?.pathname]);

  // Handler for Available Session button
  const handleAvailableSession = useCallback((): void => {
    setShowAvailableSessions(true);
  }, []);

  // Handler for connecting to a session
  const handleConnectSession = useCallback((sessionId: string): void => {
    // If this session is not already listed as a tab, add a placeholder tab
    setSessions((prev) => {
      const exists = prev.some((s) => s.id === sessionId);
      if (exists) return prev;
      return [
        ...prev,
        { id: sessionId, name: 'Connecting…', lastOutput: '' }
      ];
    });
    // Focus this session
    setActiveSessionId(sessionId);
    // Initiate socket connection to the session
    socketService.connectToSession(sessionId);
    // Hide the available sessions panel immediately for consistent UX
    setShowAvailableSessions(false);
  }, []);

  // Handler for deleting a session
  const handleDeleteSession = useCallback((sessionId: string): void => {
    socketService.deleteSession(sessionId);
  }, []);

  const handleRequestDeleteSession = useCallback((sessionId: string): void => {
    setSessionToDelete(sessionId);
    setDeleteDialogOpen(true);
  }, []);

  const handleConfirmDeleteSession = useCallback((): void => {
    if (!sessionToDelete) return;
    handleDeleteSession(sessionToDelete);
    setSessionToDelete(null);
    setDeleteDialogOpen(false);
  }, [handleDeleteSession, sessionToDelete]);

  const handleCancelDeleteSession = useCallback((): void => {
    setSessionToDelete(null);
    setDeleteDialogOpen(false);
  }, []);

  // Handler for File System button
  const handleFileSystem = useCallback((): void => {
    setShowFileSystem((prev) => {
      const next = !prev;
      if (next) {
        setCloseActionDrawersSignal((sig) => sig + 1);
      }
      return next;
    });
  }, []);

  const handleAnyActionDrawerOpen = useCallback((): void => {
    setShowFileSystem(false);
  }, []);

  const baseClasses = "group flex items-center gap-2 rounded-sm border border-white/5 bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-500/20 hover:text-blue-300";

  return (
    <div className="flex flex-col h-full w-full bg-gradient-to-b from-[#050b18] via-[#040814] to-[#010409] text-slate-100 border border-white/5 rounded-md shadow-[0_30px_120px_rgba(2,6,23,0.75)]">
      {/* Header with title and buttons */}
      <div className="flex flex-col border-b border-white/5 bg-gradient-to-b from-[#060f21]/90 via-[#040a17] to-transparent backdrop-blur">
        {/* Top action row – sirf tab sessions ke data hone par dikhao */}
        <div className="flex flex-wrap gap-2 px-4 py-3">
          <Button
            variant="outline"
            onClick={handleNewTerminal}
            className={baseClasses}
          >
            <Plus className="inline-block w-4 h-4 mr-1" />
            New Terminal
          </Button>
          {connectedSessionIds.size > 0 && (
            <Button
              variant="outline"
              onClick={handleAvailableSession}
              className={baseClasses}
            >
              <List className="inline-block w-4 h-4 mr-1" />
              Available Sessions
            </Button>
          )}
          {connectedSessionIds.size > 0 && (
            <Button
              variant="outline"
              onClick={handleFileSystem}
              className={baseClasses}
            >
              <FolderOpen className="inline-block w-4 h-4 mr-1" />
              File System
            </Button>
          )}
          <ActionButtons
            terminalConnected={connectedSessionIds.size > 0}
            closeAllSignal={closeActionDrawersSignal}
            onAnyDrawerOpen={handleAnyActionDrawerOpen}
          />
        </div>

        {/* Tabs row */}
        <div className="flex items-center bg-[#050b16] px-2 overflow-x-auto scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
          {sessions.length === 0 ? (
            <div className="text-slate-500 text-sm py-2 px-4">No active sessions</div>
          ) : (
            sessions.map((s) => {
              const isActive = s.id === activeSessionId;
              const isConnected = connectedSessionIds.has(s.id);
              return (
                <div
                  key={s.id}
                  onClick={() => handleConnectSession(s.id)}
                  className={`
                    relative flex items-center gap-2 px-4 py-2 cursor-pointer 
                    transition-all duration-200 min-w-fit
                    border-r border-white/5 select-none
                    ${isActive 
                      ? 'bg-[#07142d] text-emerald-200 shadow-lg shadow-emerald-500/20' 
                      : 'bg-[#0f1b33] text-slate-300 hover:bg-[#142545]'
                    }
                  `}
                  title={isConnected ? 'Connected' : 'Connecting...'}
                >
                  {/* Terminal Icon/Indicator */}
                  <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.8)]' : 'bg-slate-500 animate-pulse'}`} />
                  
                  {/* Session Name */}
                  <span className="text-xs font-mono whitespace-nowrap">
                    {s.name}
                  </span>
                  
                  {/* Connecting Status */}
                  {!isConnected && (
                    <span className="text-[10px] text-slate-400 animate-pulse">
                      connecting...
                    </span>
                  )}
                  
                  {/* Close Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRequestDeleteSession(s.id);
                    }}
                    className={`
                      ml-1 p-0.5 rounded hover:bg-red-600/20 
                      ${isActive ? 'text-emerald-200 hover:text-red-400' : 'text-slate-400 hover:text-red-400'}
                      transition-colors
                    `}
                    aria-label="Close session"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                  
                  {/* Active Tab Indicator Line */}
                  {isActive && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-400" />
                  )}
                </div>
              );
            })
          )}
          
          {/* Add New Tab Button */}
          <button
            onClick={handleNewTerminal}
            className="flex items-center justify-center p-2 text-slate-400 hover:text-slate-100 hover:bg-[#142545] transition-colors min-w-[40px]"
            title="New Terminal"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Terminal content area */}
      <div className="flex-1 overflow-hidden bg-[#030915] relative">
        {activeSessionId ? (
          connectedSessionIds.has(activeSessionId) ? (
            <Terminal
              sessionId={activeSessionId}
              initialOutput={sessions.find((s) => s.id === activeSessionId)?.lastOutput || ''}
            />
          ) : (
            <div className="flex justify-center items-center h-full text-emerald-300 text-center p-5 bg-[#030915]">
              <div className="max-w-md border border-emerald-400/30 rounded-md p-8 bg-[#030915]/80 shadow-2xl shadow-emerald-500/10">
                <div className="animate-spin w-12 h-12 border-4 border-emerald-400 border-t-transparent rounded-full mx-auto mb-4" />
                <p className="text-lg mb-2 font-semibold tracking-wide">Connecting to session…</p>
                <p className="text-sm text-slate-400">Please wait while we establish the connection.</p>
              </div>
            </div>
          )
        ) : (
          <div className="flex justify-center items-center h-full text-emerald-300 text-center p-5 bg-[#030915]">
            <div className="max-w-md border border-emerald-400/40 rounded-md p-8 bg-[#030915]/70 shadow-2xl shadow-emerald-500/10">
              <p className="text-xl mb-4 font-mono">
                Welcome to Satlas Terminal
              </p>
              <p className="text-sm text-slate-400 mb-6">
                Click "NEW TERMINAL" to create a session or "AVAILABLE SESSION" to connect to an existing one.
              </p>
              <div className="flex gap-3 justify-center">
                <button
                  onClick={handleNewTerminal}
                  className="px-4 py-2 bg-emerald-500/10 border border-emerald-400 text-emerald-200 rounded-sm hover:bg-emerald-500/20 transition-colors"
                >
                  New Terminal
                </button>
                <button
                  onClick={() => setShowAvailableSessions(true)}
                  className="px-4 py-2 bg-transparent border border-white/20 text-slate-300 rounded-sm hover:bg-white/5 transition-colors"
                >
                  Available Sessions
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Status Bar */}
      <div className="flex items-center justify-between bg-[#050b16] border-t border-white/5 px-4 py-2 text-xs text-slate-400">
        <div className="flex items-center gap-4">
          <span>Sessions: {sessions.length}</span>
          <span>Active: {activeSessionId ? sessions.find(s => s.id === activeSessionId)?.name : 'None'}</span>
        </div>
        <div className="flex items-center gap-4">
          <span title={APP_BRANDING.madeBy}>
            {APP_BRANDING.madeBy}
          </span>
          <span>·</span>
          <span>v{APP_VERSION}</span>
          <span>Kali Linux 2026.1</span>
          <span className="text-emerald-400 drop-shadow-[0_0_6px_rgba(16,185,129,0.9)]">●</span>
        </div>
      </div>

      {/* New Terminal Modal */}
      {showNewTerminalModal && (
        <NewTerminalModal
          onSubmit={handleCreateTerminal}
          onCancel={() => setShowNewTerminalModal(false)}
          defaultName={deriveDefaultTerminalName(location?.pathname)}
          existingSessionNames={sessions.map((session) => session.name)}
        />
      )}

      {showAvailableSessions && (
        <AvailableSession
          open={true}
          onConnect={handleConnectSession}
          onDelete={handleDeleteSession}
          onCancel={() => setShowAvailableSessions(false)}
          connectedSessionIds={connectedSessionIds}
          currentPath={location?.pathname ? location.pathname.replace(/^\/+/, '') : undefined}
        />
      )}

      {/* Delete Confirmation Dialog (for tab close action) */}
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
              onClick={handleCancelDeleteSession}
              className="border-gray-600 text-gray-300 bg-gray-800 hover:bg-gray-800 hover:text-gray-100"
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleConfirmDeleteSession}
              className="bg-red-600 hover:bg-red-700 text-white border-0 rounded-sm"
            >
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* File System Panel */}
      {showFileSystem && <FileSystem onClose={() => setShowFileSystem(false)} />}
    </div>
  );
};

export default React.memo(WebTerminal);
