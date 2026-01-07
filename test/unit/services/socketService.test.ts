import { describe, it, expect, vi, beforeEach } from 'vitest';
import socketService from '@/redux/services/socketService';

// Mock socket.io-client
const mockSocket = {
  on: vi.fn((event, callback) => {
    if (event === 'connect') {
      // Immediately call connect callback to set connected = true
      setTimeout(() => callback(), 0);
    }
    return mockSocket;
  }),
  off: vi.fn(),
  emit: vi.fn(),
  disconnect: vi.fn(),
};

vi.mock('socket.io-client', () => ({
  default: vi.fn(() => mockSocket),
}));

describe('SocketService - Unit Test', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    // Reset socket service
    (socketService as any).socket = null;
    (socketService as any).connected = false;
  });

  it('should connect to socket server', async () => {
    const socket = socketService.connect();
    
    expect(socket).toBeDefined();
    // Wait for connect event to fire
    await new Promise(resolve => setTimeout(resolve, 10));
    expect(socketService.connected).toBe(true);
  });

  it('should create terminal', async () => {
    socketService.connect();
    await new Promise(resolve => setTimeout(resolve, 10));
    socketService.createTerminal('Test Terminal');
    
    expect(mockSocket.emit).toHaveBeenCalledWith('create_terminal', { name: 'Test Terminal' });
  });

  it('should send input to terminal', async () => {
    socketService.connect();
    await new Promise(resolve => setTimeout(resolve, 10));
    socketService.sendInput('session-123', 'ls -la');
    
    expect(mockSocket.emit).toHaveBeenCalledWith('terminal_input', {
      sessionId: 'session-123',
      data: 'ls -la',
    });
  });

  it('should resize terminal', async () => {
    socketService.connect();
    await new Promise(resolve => setTimeout(resolve, 10));
    socketService.resizeTerminal('session-123', 100, 30);
    
    expect(mockSocket.emit).toHaveBeenCalledWith('resize_terminal', {
      sessionId: 'session-123',
      cols: 100,
      rows: 30,
    });
  });

  it('should get available sessions', async () => {
    socketService.connect();
    await new Promise(resolve => setTimeout(resolve, 10));
    socketService.getSessions();
    
    expect(mockSocket.emit).toHaveBeenCalledWith('get_sessions');
  });

  it('should connect to existing session', async () => {
    socketService.connect();
    await new Promise(resolve => setTimeout(resolve, 10));
    socketService.connectToSession('session-123');
    
    expect(mockSocket.emit).toHaveBeenCalledWith('connect_session', {
      sessionId: 'session-123',
    });
  });

  it('should delete session', async () => {
    socketService.connect();
    await new Promise(resolve => setTimeout(resolve, 10));
    socketService.deleteSession('session-123');
    
    expect(mockSocket.emit).toHaveBeenCalledWith('delete_session', {
      sessionId: 'session-123',
    });
  });

  it('should list directory', async () => {
    socketService.connect();
    await new Promise(resolve => setTimeout(resolve, 10));
    socketService.listDirectory('/home/user');
    
    expect(mockSocket.emit).toHaveBeenCalledWith('list_directory', {
      dirPath: '/home/user',
    });
  });

  it('should get file details', async () => {
    socketService.connect();
    await new Promise(resolve => setTimeout(resolve, 10));
    socketService.getFileDetails('/path/to/file.txt');
    
    expect(mockSocket.emit).toHaveBeenCalledWith('get_file_details', {
      filePath: '/path/to/file.txt',
    });
  });

  it('should disconnect from server', () => {
    socketService.connect();
    socketService.disconnect();
    
    expect(mockSocket.disconnect).toHaveBeenCalled();
    expect(socketService.socket).toBeNull();
    expect(socketService.connected).toBe(false);
  });

  it('should not emit when socket not connected', () => {
    // Don't connect
    socketService.createTerminal('Test');
    
    // Should not emit
    expect(mockSocket.emit).not.toHaveBeenCalled();
  });
});

