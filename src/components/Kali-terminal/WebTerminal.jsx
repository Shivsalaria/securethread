import React, { useState, useEffect } from 'react';
import Terminal from './Terminal';
import NewTerminalModal from './NewTerminalModal';
import AvailableSession from './AvailableSession';
import FileSystem from './FileSystem';
import socketService from '../../services/socketService';
import './WebTerminal.css';

const WebTerminal = () => {
  // State for active terminal session
  const [activeSession, setActiveSession] = useState(null);
  
  // UI state for modals and panels
  const [showNewTerminalModal, setShowNewTerminalModal] = useState(false);
  const [showAvailableSessions, setShowAvailableSessions] = useState(false);
  const [showFileSystem, setShowFileSystem] = useState(false);
  
  // Connect to socket server when component mounts
  useEffect(() => {
    const socket = socketService.connect();
    
    // Listen for created terminal events
    socket.on('terminal_created', ({ sessionId, name }) => {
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
    socket.on('session_deleted', ({ sessionId }) => {
      console.log(`Session deleted: ${sessionId}`);
      
      // If the deleted session is the active one, clear it
      if (activeSession && activeSession.id === sessionId) {
        setActiveSession(null);
      }
    });
    
    // Listen for session connection events
    socket.on('session_connected', ({ sessionId, name, lastCommand, lastOutput }) => {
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
    socket.on('error', ({ message }) => {
      console.error('Socket error:', message);
      alert(`Error: ${message}`);
    });
    
    // Clean up socket connection when component unmounts
    return () => {
      socketService.disconnect();
    };
  }, []);
  
  // Handler for New Terminal button
  const handleNewTerminal = () => {
    setShowNewTerminalModal(true);
  };
  
  // Handler for creating a terminal with name
  const handleCreateTerminal = (name) => {
    socketService.createTerminal(name || 'Terminal');
  };
  
  // Handler for Available Session button
  const handleAvailableSession = () => {
    setShowAvailableSessions(true);
  };
  
  // Handler for connecting to a session
  const handleConnectSession = (sessionId) => {
    socketService.connectToSession(sessionId);
  };
  
  // Handler for deleting a session
  const handleDeleteSession = (sessionId) => {
    socketService.deleteSession(sessionId);
  };
  
  // Handler for File System button
  const handleFileSystem = () => {
    setShowFileSystem(!showFileSystem);
  };

  return (
    <div className="web-terminal-container">
      {/* Header with title and buttons */}
      <div className="web-terminal-header">        
        <div className="web-terminal-buttons">
          <button 
            className="terminal-button"
            onClick={handleNewTerminal}
          >
            NEW TERMINAL
          </button>
          
          <button 
            className="terminal-button"
            onClick={handleAvailableSession}
          >
            AVAILABLE SESSION
          </button>
          
          <button 
            className="terminal-button"
            onClick={handleFileSystem}
          >
            FILE SYSTEM
          </button>
        </div>
      </div>
      
      {/* Terminal content area */}
      <div className={`web-terminal-content ${showFileSystem ? 'with-file-system' : ''}`}>
        {activeSession ? (
          // Render active terminal if there is one
          <Terminal 
            sessionId={activeSession.id} 
            initialOutput={activeSession.lastOutput}
          />
        ) : (
          // Empty state when no terminal is active
          <div className="empty-terminal">
            <p>Select "NEW TERMINAL" to create a new session or "AVAILABLE SESSION" to connect to an existing one.</p>
          </div>
        )}
      </div>
      
      {/* New Terminal Modal */}
      {showNewTerminalModal && (
        <NewTerminalModal 
          onSubmit={handleCreateTerminal}
          onCancel={() => setShowNewTerminalModal(false)}
        />
      )}
      
      {/* Available Sessions Panel */}
      {showAvailableSessions && (
        <AvailableSession 
          onConnect={handleConnectSession}
          onDelete={handleDeleteSession}
          onCancel={() => setShowAvailableSessions(false)}
        />
      )}
      
      {/* File System Panel */}
      {showFileSystem && (
        <FileSystem 
          onClose={() => setShowFileSystem(false)}
        />
      )}
    </div>
  );
};

export default WebTerminal;