import io from 'socket.io-client';
import { getApiBaseUrl } from '../services/ApiPath';
import { store } from '@/redux/store/store';
import type { RootState } from '@/redux/store/store';

class SocketService {
  socket: any;
  connected: boolean;
  private lastConnectSessionId?: string | null;
  private lastConnectAt?: number;

  constructor() {
    this.socket = null;
    this.connected = false;
    this.lastConnectSessionId = null;
    this.lastConnectAt = 0;
  }

  /**
   * Get existing socket or create a new one.
   * Always returns a socket instance (Socket.IO will buffer events until connected).
   */
  private getOrCreateSocket(): any {
    if (!this.socket) {
      this.connect();
    }
    return this.socket;
  }

  /**
   * Connect to the Socket.IO server
   * @returns Socket.IO instance
   */
  connect(): any {
    // Reuse existing socket if already created
    if (this.socket) {
      return this.socket;
    }
    const fullUrl = getApiBaseUrl();
    const serverUrl = new URL(fullUrl).origin;

    // const serverUrl = 'http://192.168.23.167:3000';

    this.socket = io(serverUrl) as unknown as any;

    this.socket.on('connect', () => {
      // console.log('Connected to server');
      this.connected = true;
    });

    this.socket.on('disconnect', () => {
      // console.log('Disconnected from server');
      this.connected = false;
      this.lastConnectSessionId = null;
      this.lastConnectAt = 0;
    });

    this.socket.on('connect_error', (error: Error) => {
      console.error('Connection error:', error);
    });

    return this.socket;
  }

  /**
   * Request to create a new terminal
   * @param name - User-provided name for the terminal
   * @param path - Optional top-level path (e.g. "mitreAttack")
   */
  createTerminal(name: string, path?: string): void {
    const socket = this.getOrCreateSocket();
    const trimmedName = name.trim();

    if (path) {
      console.log('[SocketService] Creating terminal with payload:', {
        name: trimmedName,
        path,
      });
    } else {
      console.log('[SocketService] Creating terminal with payload:', {
        name: trimmedName,
      });
    }

    socket.emit('create_terminal', {
      name: trimmedName,
      ...(path ? { path } : {}),
    });
  }

  /**
   * Send user input to the terminal
   * @param sessionId - Terminal session ID
   * @param data - User input data
   */
  sendInput(sessionId: string, data: string): void {
    const socket = this.getOrCreateSocket();

    const state = store.getState() as RootState;
    const { user } = state.auth;

    const profile =
      typeof window !== 'undefined'
        ? localStorage.getItem('selectedProfileId') || ''
        : '';

    const clientPath =
      typeof window !== 'undefined'
        ? window.location.pathname.replace(/^\/+/, '')
        : '';

    const username = user
      ? [user.firstName, user.lastName].filter(Boolean).join(' ')
      : '';

    const metadata = {
      profile,
      clientPath,
      username,
    };
    
    console.log('[SocketService] terminal_input payload:', {
      sessionId,
      data,
      metadata,
    });

    socket.emit('terminal_input', { sessionId, data, metadata });
  }

  /**
   * Notify server about terminal resize
   * @param sessionId - Terminal session ID
   * @param cols - Number of columns
   * @param rows - Number of rows
   */
  resizeTerminal(sessionId: string, cols: number, rows: number): void {
    const socket = this.getOrCreateSocket();
    socket.emit('resize_terminal', { sessionId, cols, rows });
  }

  /**
   * Request available terminal sessions
   */
  // getSessions(): void {
  //   if (this.socket && this.connected) {
  //     this.socket.emit('get_sessions');
  //   } else {
  //     console.error('Socket not connected');
  //   }
  // }
  getSessions(framework?:string): void {
    const socket = this.getOrCreateSocket();
    socket.emit('get_sessions',{ framework: framework || 'mitreAttack' });
  }

  /**
   * Request connection to an existing terminal session
   * @param sessionId - Terminal session ID
   */
  connectToSession(sessionId: string): void {
    const socket = this.getOrCreateSocket();
    const now = Date.now();
    const isDuplicate =
      this.lastConnectSessionId === sessionId &&
      this.lastConnectAt !== undefined &&
      now - (this.lastConnectAt || 0) < 1500; // 1.5s debounce window

    if (isDuplicate) {
      return;
    }

    this.lastConnectSessionId = sessionId;
    this.lastConnectAt = now;
    socket.emit('connect_session', { sessionId });
  }

  /**
   * Request deletion of a terminal session
   * @param sessionId - Terminal session ID to delete
   */
  deleteSession(sessionId: string): void {
    const socket = this.getOrCreateSocket();
    socket.emit('delete_session', { sessionId });
  }

  /**
   * Request directory listing from the server
   * @param dirPath - Directory path to list (default: home directory)
   */
  listDirectory(dirPath: string = '~/'): void {
    const socket = this.getOrCreateSocket();
    socket.emit('list_directory', { dirPath });
  }

  /**
   * Request file details from the server
   * @param filePath - Path to the file
   */
  getFileDetails(filePath: string): void {
    const socket = this.getOrCreateSocket();
    socket.emit('get_file_details', { filePath });
  }

  /**
   * Disconnect from the server
   */
  disconnect(): void {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      this.connected = false;
    }
  }
}

// Create a singleton instance
const socketService = new SocketService();
export default socketService;



