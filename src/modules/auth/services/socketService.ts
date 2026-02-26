import io from 'socket.io-client';
import { API_BASE_URL_AUTH } from '../../../redux/services/ApiPath';

/**
 * Auth Socket Service - Dedicated socket service for user authentication and presence management
 * This service handles:
 * - User online/offline status
 * - Real-time user presence tracking
 * - Authentication-based socket connections
 */
class AuthSocketService {
  private socket: any;
  private isConnected: boolean;

  constructor() {
    this.socket = null;
    this.isConnected = false;
  }

  /**
   * Connect to the Socket.IO server with JWT authentication
   * @param token - JWT token for authentication
   * @returns Socket.IO instance
   */
  connect(token: string): any {
    // Reuse existing socket if already connected
    if (this.socket && this.socket.connected) {
      // console.log('🔄 Auth socket already connected');
      return this.socket;
    }

    // Disconnect old socket if exists but not connected
    if (this.socket) {
      this.socket.disconnect();
    }

    const fullUrl = API_BASE_URL_AUTH;
    const serverUrl = new URL(fullUrl).origin;
    // const serverUrl = 'http://192.168.23.167:3000';
    
    // console.log('🔌 Connecting auth socket with token...');
    
    this.socket = io(serverUrl, {
      auth: {
        token: token
      },
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionAttempts: 5
    }) as unknown as any;

    this.socket.on('connect', () => {
      // console.log('✅ Auth Socket connected successfully');
      this.isConnected = true;
    });

    this.socket.on('disconnect', () => {
      // console.log('❌ Auth Socket disconnected');
      this.isConnected = false;
    });

    this.socket.on('connect_error', (error: Error) => {
      console.error('🚫 Auth Socket connection error:', error.message);
      this.isConnected = false;
    });

    this.socket.on('authentication-error', (data: any) => {
      console.error('🔐 Authentication error:', data);
      this.disconnect();
    });

    return this.socket;
  }

  /**
   * Disconnect from the server
   */
  disconnect(): void {
    if (this.socket) {
      // console.log('🔌 Disconnecting auth socket...');
      this.socket.disconnect();
      this.socket = null;
      this.isConnected = false;
    }
  }

  /**
   * Get the current socket instance
   */
  getSocket(): any {
    return this.socket;
  }

  /**
   * Check if socket is connected
   */
  isSocketConnected(): boolean {
    return this.isConnected && this.socket?.connected;
  }

  /**
   * Register event listener
   * @param event - Event name
   * @param handler - Event handler function
   */
  on(event: string, handler: (...args: any[]) => void): void {
    if (this.socket) {
      this.socket.on(event, handler);
    }
  }

  /**
   * Unregister event listener
   * @param event - Event name
   * @param handler - Event handler function
   */
  off(event: string, handler?: (...args: any[]) => void): void {
    if (this.socket) {
      if (handler) {
        this.socket.off(event, handler);
      } else {
        this.socket.off(event);
      }
    }
  }

  /**
   * Emit an event to the server
   * @param event - Event name
   * @param data - Data to send
   */
  emit(event: string, data?: any): void {
    if (this.socket && this.isConnected) {
      this.socket.emit(event, data);
    } else {
      console.warn('⚠️ Cannot emit - socket not connected');
    }
  }
}

// Create a singleton instance
const authSocketService = new AuthSocketService();
export default authSocketService;

