import React, { useState, useEffect } from 'react';
import Terminal from './Terminal.tsx';
import NewTerminalModal from './NewTerminalModal.tsx';
import AvailableSession from './AvailableSession';
import FileSystem from './FileSystem';
import socketService from '../../redux/services/socketService.ts';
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
  // State for active terminal session
  const [activeSession, setActiveSession] = useState<ActiveSession | null>(null);

  // UI state for modals and panels
  const [showNewTerminalModal, setShowNewTerminalModal] = useState<boolean>(false);
  const [showAvailableSessions, setShowAvailableSessions] = useState<boolean>(false);
  const [showFileSystem, setShowFileSystem] = useState<boolean>(false);

  // Connect to socket server when component mounts
  useEffect(() => {
    const socket = socketService.connect();

    // Listen for created terminal events
    socket.on('terminal_created', ({ sessionId, name }: TerminalCreatedEvent) => {
      console.log(`Terminal created: ${sessionId} (${name})`);

      // Set this as the active session
      setActiveSession({
        id: sessionId,
        name: name,
        lastOutput: ''
      });

      // Hide the modal
      setShowNewTerminalModal(false);
    });

    // Listen for session deleted events
    socket.on('session_deleted', ({ sessionId }: SessionDeletedEvent) => {
      console.log(`Session deleted: ${sessionId}`);

      // If the deleted session is the active one, clear it
      setActiveSession((prevSession) => {
        if (prevSession && prevSession.id === sessionId) {
          return null;
        }
        return prevSession;
      });
    });

    // Listen for session connection events
    socket.on('session_connected', ({ sessionId, name, lastCommand, lastOutput }: SessionConnectedEvent) => {
      console.log(`Connected to session: ${sessionId} (${name})`);

      // Set this as the active session
      setActiveSession({
        id: sessionId,
        name: name,
        lastCommand: lastCommand,
        lastOutput: lastOutput || ''
      });

      // Hide the available sessions panel
      setShowAvailableSessions(false);
    });

    // Error handling
    socket.on('error', ({ message }: SocketErrorEvent) => {
      console.error('Socket error:', message);
      alert(`Error: ${message}`);
    });

    // Clean up socket connection when component unmounts
    return () => {
      socketService.disconnect();
    };
  }, []);

  // Handler for New Terminal button
  const handleNewTerminal = (): void => {
    setShowNewTerminalModal(true);
  };

  // Handler for creating a terminal with name
  const handleCreateTerminal = (name: string): void => {
    socketService.createTerminal(name || 'Terminal');
  };

  // Handler for Available Session button
  const handleAvailableSession = (): void => {
    setShowAvailableSessions(true);
  };

  // Handler for connecting to a session
  const handleConnectSession = (sessionId: string): void => {
    socketService.connectToSession(sessionId);
  };

  // Handler for deleting a session
  const handleDeleteSession = (sessionId: string): void => {
    socketService.deleteSession(sessionId);
  };

  // Handler for File System button
  const handleFileSystem = (): void => {
    setShowFileSystem(!showFileSystem);
  };

  return (
    <div className="flex flex-col h-[90vh] w-full bg-gray-100">
      {/* Header with title and buttons */}
      <div className="flex flex-col bg-[#2d2d2d] border-b border-gray-700 px-5 py-3">
        <div className="flex gap-2 text-gray-300 font-normal">
          <Button
            variant="outline"
            onClick={handleNewTerminal}
            className="bg-[#3a3a3a] hover:bg-[#454545] text-gray-200 border-gray-600"
          >
            NEW TERMINAL
          </Button>
          <Button
            variant="outline"
            onClick={handleAvailableSession}
            className="bg-[#3a3a3a] hover:bg-[#454545] text-gray-200 border-gray-600"
          >
            AVAILABLE SESSION
          </Button>
          <Button
            variant="outline"
            onClick={handleFileSystem}
            className="bg-[#3a3a3a] hover:bg-[#454545] text-gray-200 border-gray-600"
          >
            FILE SYSTEM
          </Button>
        </div>
      </div>

      {/* Terminal content area */}
      <div className="flex-1 overflow-hidden bg-[#0c0c0c] relative">
        {activeSession && activeSession.id ? (
          <Terminal sessionId={activeSession.id} initialOutput={activeSession.lastOutput} />
        ) : (
          <div className="flex justify-center items-center h-full text-[#00ff00] text-center p-5 bg-[#0c0c0c]">
            <div className="max-w-md">
              <p className="text-lg mb-4">
                Welcome to Kali Linux Terminal
              </p>
              <p className="text-sm text-gray-400">
                Select "NEW TERMINAL" to create a new session or "AVAILABLE SESSION" to connect to an existing one.
              </p>
            </div>
          </div>
        )}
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
        />
      )}

      {/* File System Panel */}
      {showFileSystem && <FileSystem onClose={() => setShowFileSystem(false)} />}
    </div>
  );
};

export default WebTerminal;

