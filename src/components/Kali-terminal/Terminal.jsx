/**
 * Terminal Component
 * 
 * Renders and manages the xterm.js terminal interface
 */
import React, { useEffect, useRef } from 'react';
import { Terminal as XTerm } from 'xterm';
import { FitAddon } from 'xterm-addon-fit';
import 'xterm/css/xterm.css';
import socketService from '../../services/socketService';
import './Terminal.css';

const Terminal = ({ sessionId, initialOutput }) => {
  // Refs for DOM element and xterm instance
  const terminalRef = useRef(null);
  const xtermRef = useRef(null);
  const fitAddonRef = useRef(null);

  useEffect(() => {
    // Initialize xterm.js when component mounts
    const initTerminal = () => {
      // Create and configure xterm instance
      xtermRef.current = new XTerm({
        cursorBlink: true,
        fontFamily: 'monospace',
        fontSize: 14,
        theme: {
          background: '#1e1e1e',
          foreground: '#f0f0f0',
          cursor: '#ffffff'
        }
      });

      // Create FitAddon for proper terminal sizing
      fitAddonRef.current = new FitAddon();
      xtermRef.current.loadAddon(fitAddonRef.current);

      // Open terminal in the DOM
      xtermRef.current.open(terminalRef.current);
      
      // Write initial output if provided (for reconnected sessions)
      if (initialOutput) {
        xtermRef.current.write(initialOutput);
      }

      // Handle user input
      xtermRef.current.onData((data) => {
        socketService.sendInput(sessionId, data);
      });

      // Fit terminal to container size with a slight delay
      // This helps prevent dimension issues when container isn't fully rendered
      setTimeout(() => {
        try {
          fitAddonRef.current.fit();
          const dimensions = {
            cols: xtermRef.current.cols,
            rows: xtermRef.current.rows
          };
          
          // Notify server about terminal dimensions
          socketService.resizeTerminal(sessionId, dimensions.cols, dimensions.rows);
          
          console.log(`Terminal dimensions: ${dimensions.cols}x${dimensions.rows}`);
        } catch (error) {
          console.error('Error fitting terminal:', error);
        }
      }, 100);
    };

    // Ensure terminal is initialized only once
    if (!xtermRef.current) {
      initTerminal();
    }

    // Handle window resize
    const handleResize = () => {
      if (fitAddonRef.current) {
        try {
          // Refit terminal to container on window resize
          fitAddonRef.current.fit();
          
          // Get new dimensions
          const dimensions = {
            cols: xtermRef.current.cols,
            rows: xtermRef.current.rows
          };
          
          // Notify server about terminal dimensions
          socketService.resizeTerminal(sessionId, dimensions.cols, dimensions.rows);
        } catch (error) {
          console.error('Error resizing terminal:', error);
        }
      }
    };

    // Add window resize listener
    window.addEventListener('resize', handleResize);

    // Set up event listener for terminal output from server
    const handleTerminalOutput = ({ sessionId: outputSessionId, data }) => {
      // Only process output for our session
      if (outputSessionId === sessionId && xtermRef.current) {
        xtermRef.current.write(data);
      }
    };

    // Register socket event listener
    socketService.socket.on('terminal_output', handleTerminalOutput);

    // Cleanup when component unmounts
    return () => {
      window.removeEventListener('resize', handleResize);

      if(socketService.socket){
        socketService.socket.off('terminal_output', handleTerminalOutput);
      }
      
      // Dispose xterm instance
      if (xtermRef.current) {
        xtermRef.current.dispose();
        xtermRef.current = null;
      }
    };
  }, [sessionId, initialOutput]);

  // Method to write data directly to terminal (for external use)
  const writeToTerminal = (data) => {
    if (xtermRef.current) {
      xtermRef.current.write(data);
    }
  };

  return (
    <div className="terminal-container">
      <div ref={terminalRef} className="terminal-instance" />
    </div>
  );
};

export default Terminal;