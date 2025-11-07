import { io } from 'socket.io-client';

class SocketService {
  constructor() {
    this.socket = null;
    this.connected = false;
  }

  /**
   * Connect to the Socket.IO server
   * @returns {Object} - Socket.IO instance
   */
  connect() {
    // Get server URL from environment or use localhost
    const serverUrl ='http://localhost:3000';
    // const serverUrl ='http://192.168.23.167:3000';
    
    
    // Connect to the server
    this.socket = io(serverUrl);
    
    // Set up connection event listeners
    this.socket.on('connect', () => {
      console.log('Connected to server');
      this.connected = true;
    });

    this.socket.on('disconnect', () => {
      console.log('Disconnected from server');
      this.connected = false;
    });

    this.socket.on('connect_error', (error) => {
      console.error('Connection error:', error);
    });

    return this.socket;
  }

  /**
   * Request to create a new terminal
   * @param {string} name - User-provided name for the terminal
   */
  createTerminal(name) {
    if (this.socket && this.connected) {
      this.socket.emit('create_terminal', { name });
    } else {
      console.error('Socket not connected');
    }
  }

  /**
   * Send user input to the terminal
   * @param {string} sessionId - Terminal session ID
   * @param {string} data - User input data
   */
  sendInput(sessionId, data) {
    if (this.socket && this.connected) {
      this.socket.emit('terminal_input', { sessionId, data });
    } else {
      console.error('Socket not connected');
    }
  }

  /**
   * Notify server about terminal resize
   * @param {string} sessionId - Terminal session ID
   * @param {number} cols - Number of columns
   * @param {number} rows - Number of rows
   */
  resizeTerminal(sessionId, cols, rows) {
    if (this.socket && this.connected) {
      this.socket.emit('resize_terminal', { sessionId, cols, rows });
    } else {
      console.error('Socket not connected');
    }
  }

  /**
   * Request available terminal sessions
   */
  getSessions() {
    if (this.socket && this.connected) {
      this.socket.emit('get_sessions');
    } else {
      console.error('Socket not connected');
    }
  }

  /**
   * Request connection to an existing terminal session
   * @param {string} sessionId - Terminal session ID
   */
  connectToSession(sessionId) {
    if (this.socket && this.connected) {
      this.socket.emit('connect_session', { sessionId });
    } else {
      console.error('Socket not connected');
    }
  }
  
  /**
   * Request deletion of a terminal session
   * @param {string} sessionId - Terminal session ID to delete
   */
  deleteSession(sessionId) {
    if (this.socket && this.connected) {
      this.socket.emit('delete_session', { sessionId });
    } else {
      console.error('Socket not connected');
    }
  }
  
  /**
   * Request directory listing from the server
   * @param {string} dirPath - Directory path to list (default: home directory)
   */
  listDirectory(dirPath = '~/') {
    if (this.socket && this.connected) {
      this.socket.emit('list_directory', { dirPath });
    } else {
      console.error('Socket not connected');
    }
  }
  
  /**
   * Request file details from the server
   * @param {string} filePath - Path to the file
   */
  getFileDetails(filePath) {
    if (this.socket && this.connected) {
      this.socket.emit('get_file_details', { filePath });
    } else {
      console.error('Socket not connected');
    }
  }

  /**
   * Disconnect from the server
   */
  disconnect() {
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

