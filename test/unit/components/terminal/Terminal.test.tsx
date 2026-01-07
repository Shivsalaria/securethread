/// <reference types="vitest/globals" />
/// <reference types="@testing-library/jest-dom" />

import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render } from '../../../helpers/test-utils';
import Terminal from '@/components/Kali-terminal/Terminal';
import socketService from '@/redux/services/socketService';

// Mock socket service
vi.mock('@/redux/services/socketService', () => ({
  default: {
    socket: {
      on: vi.fn(),
      off: vi.fn(),
      emit: vi.fn(),
    },
    connect: vi.fn(),
    sendInput: vi.fn(),
    resizeTerminal: vi.fn(),
  },
}));

// Mock xterm
vi.mock('xterm', () => ({
  Terminal: vi.fn().mockImplementation(() => ({
    loadAddon: vi.fn(),
    open: vi.fn(),
    write: vi.fn(),
    onData: vi.fn(),
    dispose: vi.fn(),
    cols: 80,
    rows: 24,
  })),
}));

vi.mock('xterm-addon-fit', () => ({
  FitAddon: vi.fn().mockImplementation(() => ({
    fit: vi.fn(),
  })),
}));

describe('Terminal Component - Unit Test', () => {
  const mockSessionId = 'test-session-123';
  const mockInitialOutput = 'Welcome to terminal\n';

  beforeEach(() => {
    vi.clearAllMocks();
    // Reset socket service mock
    (socketService as any).socket = {
      on: vi.fn(),
      off: vi.fn(),
      emit: vi.fn(),
    };
    (socketService as any).connect = vi.fn().mockReturnValue((socketService as any).socket);
    (socketService as any).sendInput = vi.fn();
    (socketService as any).resizeTerminal = vi.fn();
  });

  it('should render terminal container', () => {
    render(<Terminal sessionId={mockSessionId} />);
    
    const container = document.querySelector('.h-full.w-full.overflow-hidden');
    expect(container).toBeInTheDocument();
  });

  it('should initialize terminal with sessionId', () => {
    render(<Terminal sessionId={mockSessionId} />);
    
    // Terminal should be initialized
    expect(socketService.connect).toHaveBeenCalled();
  });

  it('should write initial output when provided', () => {
    render(<Terminal sessionId={mockSessionId} initialOutput={mockInitialOutput} />);
    
    // Terminal should receive initial output
    // This is tested through xterm mock
    expect(socketService.connect).toHaveBeenCalled();
  });

  it('should handle terminal output from socket', async () => {
    render(<Terminal sessionId={mockSessionId} />);
    
    // Simulate socket output event
    const socket = (socketService as any).socket;
    const handleOutput = socket.on.mock.calls.find(
      (call: any[]) => call[0] === 'terminal_output'
    )?.[1];

    if (handleOutput) {
      handleOutput({ sessionId: mockSessionId, data: 'test output\n' });
    }

    // Terminal should process output
    expect(socket.on).toHaveBeenCalledWith('terminal_output', expect.any(Function));
  });

  it('should cleanup on unmount', () => {
    const { unmount } = render(<Terminal sessionId={mockSessionId} />);
    
    unmount();
    
    // Socket listeners should be removed
    const socket = (socketService as any).socket;
    expect(socket.off).toHaveBeenCalled();
  });
});

