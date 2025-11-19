import React, { useState, useEffect, useCallback } from 'react';
import { X, Plus, List, FolderOpen } from 'lucide-react';
import Terminal from './Terminal';
import NewTerminalModal from './NewTerminalModal';
import AvailableSession from './AvailableSession';
import FileSystem from './FileSystem';
import socketService from '../../redux/services/socketService';
import { Button } from '../ui/button';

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

const WebTerminal: React.FC = () => {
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

  // Connect to socket server when component mounts
  useEffect(() => {
    const socket = socketService.connect();

    // Listen for created terminal events
    const handleTerminalCreated = ({ sessionId, name }: TerminalCreatedEvent) => {
      console.log(`Terminal created: ${sessionId} (${name})`);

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
      console.log(`Session deleted: ${sessionId}`);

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
      console.log(`Connected to session: ${sessionId} (${name})`);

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
      console.error('Socket error:', message);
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
    socketService.createTerminal(name || 'Terminal');
  }, []);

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

  // Handler for File System button
  const handleFileSystem = useCallback((): void => {
    setShowFileSystem(!showFileSystem);
  }, [showFileSystem]);

  return (
    <div className="flex flex-col h-full w-full bg-gray-100">
      {/* Header with title and buttons */}
      <div className="flex flex-col bg-[#2d2d2d] border-b border-gray-700">
        {/* Top action row */}
        <div className="flex gap-2 px-4 py-2 bg-[#2d2d2d]">
          <Button
            variant="outline"
            onClick={handleNewTerminal}
            className="bg-[#3a3a3a] hover:bg-[#454545] text-gray-200 border-gray-600"
          >
            <Plus className="inline-block w-4 h-4 mr-1" />
            NEW TERMINAL
          </Button>
          <Button
            variant="outline"
            onClick={handleAvailableSession}
            className="bg-[#3a3a3a] hover:bg-[#454545] text-gray-200 border-gray-600"
          >
            <List className="inline-block w-4 h-4 mr-1" />
            AVAILABLE SESSION
          </Button>
          <Button
            variant="outline"
            onClick={handleFileSystem}
            className="bg-[#3a3a3a] hover:bg-[#454545] text-gray-200 border-gray-600"
          >
            <FolderOpen className="inline-block w-4 h-4 mr-1" />
            FILE SYSTEM
          </Button>
        </div>

        {/* Tabs row */}
        <div className="flex items-center bg-[#1e1e1e] px-2 overflow-x-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-800">
          {sessions.length === 0 ? (
            <div className="text-gray-500 text-sm py-2 px-4">No active sessions</div>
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
                    border-r border-gray-700 select-none
                    ${isActive 
                      ? 'bg-[#0c0c0c] text-[#00ff00] shadow-lg' 
                      : 'bg-[#2d2d2d] text-gray-300 hover:bg-[#353535]'
                    }
                  `}
                  title={isConnected ? 'Connected' : 'Connecting...'}
                >
                  {/* Terminal Icon/Indicator */}
                  <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-[#00ff00]' : 'bg-gray-500 animate-pulse'}`} />
                  
                  {/* Session Name */}
                  <span className="text-xs font-mono whitespace-nowrap">
                    {s.name}
                  </span>
                  
                  {/* Connecting Status */}
                  {!isConnected && (
                    <span className="text-[10px] text-gray-500 animate-pulse">
                      connecting...
                    </span>
                  )}
                  
                  {/* Close Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteSession(s.id);
                    }}
                    className={`
                      ml-1 p-0.5 rounded hover:bg-red-600/20 
                      ${isActive ? 'text-[#00ff00] hover:text-red-400' : 'text-gray-400 hover:text-red-400'}
                      transition-colors
                    `}
                    aria-label="Close session"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                  
                  {/* Active Tab Indicator Line */}
                  {isActive && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#00ff00]" />
                  )}
                </div>
              );
            })
          )}
          
          {/* Add New Tab Button */}
          <button
            onClick={handleNewTerminal}
            className="flex items-center justify-center p-2 text-gray-400 hover:text-gray-200 hover:bg-[#2d2d2d] transition-colors min-w-[40px]"
            title="New Terminal"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Terminal content area */}
      <div className="flex-1 overflow-hidden bg-[#0c0c0c] relative">
        {activeSessionId ? (
          connectedSessionIds.has(activeSessionId) ? (
            <Terminal
              sessionId={activeSessionId}
              initialOutput={sessions.find((s) => s.id === activeSessionId)?.lastOutput || ''}
            />
          ) : (
            <div className="flex justify-center items-center h-full text-[#00ff00] text-center p-5 bg-[#0c0c0c]">
              <div className="max-w-md">
                <div className="animate-spin w-12 h-12 border-4 border-[#00ff00] border-t-transparent rounded-full mx-auto mb-4" />
                <p className="text-lg mb-2">Connecting to session…</p>
                <p className="text-sm text-gray-400">Please wait while we establish the connection.</p>
              </div>
            </div>
          )
        ) : (
          <div className="flex justify-center items-center h-full text-[#00ff00] text-center p-5 bg-[#0c0c0c]">
            <div className="max-w-md border border-[#00ff00]/30 rounded-lg p-8 bg-[#0c0c0c]/50">
              <div className="text-6xl mb-4">🐉</div>
              <p className="text-xl mb-4 font-mono">
                Welcome to Kali Linux Terminal
              </p>
              <p className="text-sm text-gray-400 mb-6">
                Click "NEW TERMINAL" to create a session or "AVAILABLE SESSION" to connect to an existing one.
              </p>
              <div className="flex gap-3 justify-center">
                <button
                  onClick={handleNewTerminal}
                  className="px-4 py-2 bg-[#00ff00]/10 border border-[#00ff00] text-[#00ff00] rounded hover:bg-[#00ff00]/20 transition-colors"
                >
                  New Terminal
                </button>
                <button
                  onClick={() => setShowAvailableSessions(true)}
                  className="px-4 py-2 bg-transparent border border-gray-600 text-gray-400 rounded hover:bg-gray-800 transition-colors"
                >
                  Available Sessions
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Status Bar */}
      <div className="flex items-center justify-between bg-[#1e1e1e] border-t border-gray-800 px-4 py-1 text-xs text-gray-400">
        <div className="flex items-center gap-4">
          <span>Sessions: {sessions.length}</span>
          <span>Active: {activeSessionId ? sessions.find(s => s.id === activeSessionId)?.name : 'None'}</span>
        </div>
        <div className="flex items-center gap-4">
          <span>Kali Linux 2025.1</span>
          <span className="text-[#00ff00]">●</span>
        </div>
      </div>

      {/* New Terminal Modal */}
      {showNewTerminalModal && (
        <NewTerminalModal onSubmit={handleCreateTerminal} onCancel={() => setShowNewTerminalModal(false)} />
      )}

      {/* Available Sessions Panel */}
      {showAvailableSessions && (
        <AvailableSession
          open={true}
          onConnect={handleConnectSession}
          onDelete={handleDeleteSession}
          onCancel={() => setShowAvailableSessions(false)}
          connectedSessionIds={connectedSessionIds}
        />
      )}

      {/* File System Panel */}
      {showFileSystem && <FileSystem onClose={() => setShowFileSystem(false)} />}
    </div>
  );
};

export default React.memo(WebTerminal);
