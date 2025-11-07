import io from 'socket.io-client';

class SocketService {
  socket: any;
  connected: boolean;

  constructor() {
    this.socket = null;
    this.connected = false;
  }

  /**
   * Connect to the Socket.IO server
   * @returns Socket.IO instance
   */
  connect(): any {
    const serverUrl = 'http://localhost:3000';
    // const serverUrl = 'http://192.168.23.167:3000';

    this.socket = io(serverUrl) as unknown as any;

    this.socket.on('connect', () => {
      console.log('Connected to server');
      this.connected = true;
    });

    this.socket.on('disconnect', () => {
      console.log('Disconnected from server');
      this.connected = false;
    });

    this.socket.on('connect_error', (error: Error) => {
      console.error('Connection error:', error);
    });

    return this.socket;
  }

  /**
   * Request to create a new terminal
   * @param name - User-provided name for the terminal
   */
  createTerminal(name: string): void {
    if (this.socket && this.connected) {
      this.socket.emit('create_terminal', { name });
    } else {
      console.error('Socket not connected');
    }
  }

  /**
   * Send user input to the terminal
   * @param sessionId - Terminal session ID
   * @param data - User input data
   */
  sendInput(sessionId: string, data: string): void {
    if (this.socket && this.connected) {
      this.socket.emit('terminal_input', { sessionId, data });
    } else {
      console.error('Socket not connected');
    }
  }

  /**
   * Notify server about terminal resize
   * @param sessionId - Terminal session ID
   * @param cols - Number of columns
   * @param rows - Number of rows
   */
  resizeTerminal(sessionId: string, cols: number, rows: number): void {
    if (this.socket && this.connected) {
      this.socket.emit('resize_terminal', { sessionId, cols, rows });
    } else {
      console.error('Socket not connected');
    }
  }

  /**
   * Request available terminal sessions
   */
  getSessions(): void {
    if (this.socket && this.connected) {
      this.socket.emit('get_sessions');
    } else {
      console.error('Socket not connected');
    }
  }

  /**
   * Request connection to an existing terminal session
   * @param sessionId - Terminal session ID
   */
  connectToSession(sessionId: string): void {
    if (this.socket && this.connected) {
      this.socket.emit('connect_session', { sessionId });
    } else {
      console.error('Socket not connected');
    }
  }

  /**
   * Request deletion of a terminal session
   * @param sessionId - Terminal session ID to delete
   */
  deleteSession(sessionId: string): void {
    if (this.socket && this.connected) {
      this.socket.emit('delete_session', { sessionId });
    } else {
      console.error('Socket not connected');
    }
  }

  /**
   * Request directory listing from the server
   * @param dirPath - Directory path to list (default: home directory)
   */
  listDirectory(dirPath: string = '~/'): void {
    if (this.socket && this.connected) {
      this.socket.emit('list_directory', { dirPath });
    } else {
      console.error('Socket not connected');
    }
  }

  /**
   * Request file details from the server
   * @param filePath - Path to the file
   */
  getFileDetails(filePath: string): void {
    if (this.socket && this.connected) {
      this.socket.emit('get_file_details', { filePath });
    } else {
      console.error('Socket not connected');
    }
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


