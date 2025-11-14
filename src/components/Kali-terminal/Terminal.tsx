// import React, { useEffect, useRef } from 'react';
// import { Terminal as XTerm } from 'xterm';
// import { FitAddon } from 'xterm-addon-fit';
// import 'xterm/css/xterm.css';
// import socketService from '../../redux/services/socketService.ts';

// // Type definitions
// type TerminalProps = {
//   sessionId: string;
//   initialOutput?: string;
// };

// type TerminalOutputEvent = {
//   sessionId: string;
//   data: string;
// };

// const Terminal: React.FC<TerminalProps> = ({ sessionId, initialOutput }) => {
//   // Refs for DOM element and xterm instance
//   const terminalRef = useRef<HTMLDivElement>(null);
//   const xtermRef = useRef<XTerm | null>(null);
//   const fitAddonRef = useRef<FitAddon | null>(null);

//   useEffect(() => {
//     // Initialize xterm.js when component mounts
//     const initTerminal = (): void => {
//       // xtermRef.current = new XTerm({
//       //   cursorBlink: true,
//       //   fontFamily: 'monospace',
//       //   fontSize: 14,
//       //   // fontFamily: "'JetBrains Mono', 'Fira Code', 'Cascadia Mono', 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, 'Ubuntu Mono', 'DejaVu Sans Mono', monospace",
//       //   // fontSize: 13,
//       //   // lineHeight: 1.2,
//       //   // letterSpacing: 0,
//       //   theme: {
//       //     background: '#1e1e1e',
//       //     foreground: '#f0f0f0',
//       //     cursor: '#ffffff'
//       //   }
//       // });

//       xtermRef.current = new XTerm({
//         cursorBlink: true,
//         fontFamily: "'FiraCode Nerd Font', 'Fira Code Nerd Font', 'Fira Code NF', 'MesloLGS NF', 'JetBrainsMono Nerd Font', 'Fira Code', 'Source Code Pro', 'Ubuntu Mono', 'DejaVu Sans Mono', monospace",
//         fontSize: 14,
//         lineHeight: 1.2,
//         letterSpacing: 0,
//         theme: {
//           // Kali Linux GNOME Terminal colors
//           background: '#0c0c0c',
//           foreground: '#00ff00',
//           cursor: '#00ff00',
//           cursorAccent: '#0c0c0c',
//           // selection: 'rgba(0, 255, 0, 0.3)',
//           black: '#000000',
//           red: '#cd0000',
//           green: '#00cd00',
//           yellow: '#cdcd00',
//           blue: '#0000ee',
//           magenta: '#cd00cd',
//           cyan: '#00cdcd',
//           white: '#e5e5e5',
//           brightBlack: '#7f7f7f',
//           brightRed: '#ff0000',
//           brightGreen: '#00ff00',
//           brightYellow: '#ffff00',
//           brightBlue: '#5c5cff',
//           brightMagenta: '#ff00ff',
//           brightCyan: '#00ffff',
//           brightWhite: '#ffffff'
//         }
//       });

//       // Create FitAddon for proper terminal sizing
//       fitAddonRef.current = new FitAddon();
//       xtermRef.current.loadAddon(fitAddonRef.current);

//       // Open terminal in the DOM
//       if (terminalRef.current) {
//         xtermRef.current.open(terminalRef.current);
//       }

//       // Write initial output if provided (for reconnected sessions)
//       if (initialOutput && xtermRef.current) {
//         xtermRef.current.write(initialOutput);
//       }

//       // Handle user input
//       xtermRef.current.onData((data: string) => {
//         socketService.sendInput(sessionId, data);
//       });

//       // Fit terminal to container size with a slight delay
//       // This helps prevent dimension issues when container isn't fully rendered
//       setTimeout(() => {
//         try {
//           if (fitAddonRef.current && xtermRef.current) {
//             fitAddonRef.current.fit();
//             const dimensions = {
//               cols: xtermRef.current.cols,
//               rows: xtermRef.current.rows
//             };

//             // Notify server about terminal dimensions
//             socketService.resizeTerminal(sessionId, dimensions.cols, dimensions.rows);

//             console.log(`Terminal dimensions: ${dimensions.cols}x${dimensions.rows}`);
//           }
//         } catch (error) {
//           console.error('Error fitting terminal:', error);
//         }
//       }, 100);
//     };

//     // Ensure terminal is initialized only once
//     if (!xtermRef.current) {
//       initTerminal();
//     }

//     // Handle window resize
//     const handleResize = (): void => {
//       if (fitAddonRef.current && xtermRef.current) {
//         try {
//           // Refit terminal to container on window resize
//           fitAddonRef.current.fit();

//           // Get new dimensions
//           const dimensions = {
//             cols: xtermRef.current.cols,
//             rows: xtermRef.current.rows
//           };

//           // Notify server about terminal dimensions
//           socketService.resizeTerminal(sessionId, dimensions.cols, dimensions.rows);
//         } catch (error) {
//           console.error('Error resizing terminal:', error);
//         }
//       }
//     };

//     // Add window resize listener
//     window.addEventListener('resize', handleResize);

//     // Set up event listener for terminal output from server
//     const handleTerminalOutput = ({ sessionId: outputSessionId, data }: TerminalOutputEvent): void => {
//       // Only process output for our session
//       if (outputSessionId === sessionId && xtermRef.current) {
//         xtermRef.current.write(data);
//       }
//     };

//     // Ensure socket is connected
//     if (!socketService.socket) {
//       socketService.connect();
//     }

//     // Register socket event listener
//     const socket = socketService.socket;
//     if (socket) {
//       // Avoid duplicate listeners across remounts/tab switches
//       socket.off('terminal_output');
//       socket.on('terminal_output', handleTerminalOutput);
//     } else {
//       console.error('Socket not available in Terminal component');
//     }

//     // Cleanup when component unmounts
//     return () => {
//       window.removeEventListener('resize', handleResize);

//       const socket = socketService.socket;
//       if (socket) {
//         socket.off('terminal_output', handleTerminalOutput);
//       }

//       // Dispose xterm instance
//       if (xtermRef.current) {
//         xtermRef.current.dispose();
//         xtermRef.current = null;
//       }
//     };
//   }, [sessionId, initialOutput]);

//   return (
//     <div className="h-full w-full overflow-hidden p-1.5 bg-[#1e1e1e]">
//       <div ref={terminalRef} className="h-full w-full flex" />
//     </div>
//   );
// };

// export default Terminal;




import React, { useEffect, useRef } from 'react';
import { Terminal as XTerm } from 'xterm';
import { FitAddon } from 'xterm-addon-fit';
import 'xterm/css/xterm.css';
import socketService from '../../redux/services/socketService';

type TerminalProps = {
  sessionId: string;
  initialOutput?: string;
};

type TerminalOutputEvent = {
  sessionId: string;
  data: string;
};

const Terminal: React.FC<TerminalProps> = ({ sessionId, initialOutput }) => {
  const terminalRef = useRef<HTMLDivElement>(null);
  const xtermRef = useRef<XTerm | null>(null);
  const fitAddonRef = useRef<FitAddon | null>(null);

  useEffect(() => {
    // ✅ Initialize xterm.js when component mounts
    const initTerminal = (): void => {
      xtermRef.current = new XTerm({
        cursorBlink: true,
        fontFamily: "'FiraCode Nerd Font', 'Fira Code Nerd Font', 'Fira Code NF', 'MesloLGS NF', 'JetBrainsMono Nerd Font', 'Fira Code', 'Source Code Pro', 'Ubuntu Mono', 'DejaVu Sans Mono', monospace",
        fontSize: 14,
        lineHeight: 1.2,
        letterSpacing: 0,
        // ✅ Performance optimization
        fastScrollModifier: 'shift',
        scrollback: 10000,
        theme: {
          background: '#0c0c0c',
          foreground: '#00ff00',
          cursor: '#00ff00',
          cursorAccent: '#0c0c0c',
          black: '#000000',
          red: '#cd0000',
          green: '#00cd00',
          yellow: '#cdcd00',
          blue: '#0000ee',
          magenta: '#cd00cd',
          cyan: '#00cdcd',
          white: '#e5e5e5',
          brightBlack: '#7f7f7f',
          brightRed: '#ff0000',
          brightGreen: '#00ff00',
          brightYellow: '#ffff00',
          brightBlue: '#5c5cff',
          brightMagenta: '#ff00ff',
          brightCyan: '#00ffff',
          brightWhite: '#ffffff'
        }
      });

      // ✅ Create FitAddon
      fitAddonRef.current = new FitAddon();
      xtermRef.current.loadAddon(fitAddonRef.current);

      // ✅ Open terminal in DOM
      if (terminalRef.current) {
        xtermRef.current.open(terminalRef.current);
      }

      // ✅ Write initial output (for reconnected sessions)
      if (initialOutput && xtermRef.current) {
        xtermRef.current.write(initialOutput);
      }

      // ✅ Handle user input - NO LOCAL ECHO!
      // Server will echo back, so we don't write to terminal here
      xtermRef.current.onData((data: string) => {
        socketService.sendInput(sessionId, data);
      });

      // ✅ Fit terminal with delay
      setTimeout(() => {
        try {
          if (fitAddonRef.current && xtermRef.current) {
            fitAddonRef.current.fit();
            const dimensions = {
              cols: xtermRef.current.cols,
              rows: xtermRef.current.rows
            };

            socketService.resizeTerminal(sessionId, dimensions.cols, dimensions.rows);
            console.log(`[Terminal] Fitted ${sessionId}: ${dimensions.cols}x${dimensions.rows}`);
          }
        } catch (error) {
          console.error('[Terminal] Error fitting terminal:', error);
        }
      }, 100);
    };

    // ✅ Initialize only once
    if (!xtermRef.current) {
      initTerminal();
    }

    // ✅ Window resize handler
    const handleResize = (): void => {
      if (fitAddonRef.current && xtermRef.current) {
        try {
          fitAddonRef.current.fit();
          const dimensions = {
            cols: xtermRef.current.cols,
            rows: xtermRef.current.rows
          };
          socketService.resizeTerminal(sessionId, dimensions.cols, dimensions.rows);
        } catch (error) {
          console.error('[Terminal] Error resizing terminal:', error);
        }
      }
    };

    window.addEventListener('resize', handleResize);

    // ✅ Socket event listener for terminal output
    const handleTerminalOutput = ({ sessionId: outputSessionId, data }: TerminalOutputEvent): void => {
      // Only process output for our session
      if (outputSessionId === sessionId && xtermRef.current) {
        xtermRef.current.write(data);
      }
    };

    // ✅ Ensure socket is connected
    if (!socketService.socket) {
      socketService.connect();
    }

    // ✅ Register socket listener
    const socket = socketService.socket;
    if (socket) {
      // Remove old listener to prevent duplicates
      socket.off('terminal_output', handleTerminalOutput);
      socket.on('terminal_output', handleTerminalOutput);
    } else {
      console.error('[Terminal] Socket not available');
    }

    // ✅ Cleanup on unmount
    return () => {
      window.removeEventListener('resize', handleResize);

      const socket = socketService.socket;
      if (socket) {
        socket.off('terminal_output', handleTerminalOutput);
      }

      // ✅ Dispose xterm instance
      if (xtermRef.current) {
        xtermRef.current.dispose();
        xtermRef.current = null;
      }
    };
  }, [sessionId, initialOutput]);

  return (
    <div className="h-full w-full overflow-hidden p-1.5 bg-[#1e1e1e]">
      <div ref={terminalRef} className="h-full w-full flex" />
    </div>
  );
};

export default Terminal;