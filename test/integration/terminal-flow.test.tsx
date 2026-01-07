import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '../helpers/test-utils';
import userEvent from '@testing-library/user-event';
import WebTerminal from '@/components/Kali-terminal/WebTerminal';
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
    createTerminal: vi.fn(),
    getSessions: vi.fn(),
    connectToSession: vi.fn(),
    deleteSession: vi.fn(),
  },
}));

describe('Terminal Flow - Integration Test', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    (socketService as any).socket = {
      on: vi.fn(),
      off: vi.fn(),
      emit: vi.fn(),
    };
    (socketService as any).connect = vi.fn().mockReturnValue((socketService as any).socket);
  });

  it('should complete terminal creation flow', async () => {
    const user = userEvent.setup();
    render(<WebTerminal />);

    // Click new terminal button
    const newTerminalButton = screen.getByRole('button', { name: /new terminal/i });
    await user.click(newTerminalButton);

    // Should show modal or create terminal
    expect(socketService.createTerminal).toHaveBeenCalled();
  });

  it('should handle terminal session lifecycle', async () => {
    render(<WebTerminal />);

    // Simulate terminal created event
    const socket = (socketService as any).socket;
    const handleTerminalCreated = socket.on.mock.calls.find(
      (call: any[]) => call[0] === 'terminal_created'
    )?.[1];

    if (handleTerminalCreated) {
      handleTerminalCreated({
        sessionId: 'session-123',
        name: 'Test Terminal',
      });
    }

    await waitFor(() => {
      expect(screen.getByText(/test terminal/i)).toBeInTheDocument();
    });

    // Simulate session connected
    const handleSessionConnected = socket.on.mock.calls.find(
      (call: any[]) => call[0] === 'session_connected'
    )?.[1];

    if (handleSessionConnected) {
      handleSessionConnected({
        sessionId: 'session-123',
        name: 'Test Terminal',
        lastCommand: 'ls',
        lastOutput: 'file1.txt\nfile2.txt',
      });
    }

    // Terminal should be connected and displayed
    await waitFor(() => {
      expect(screen.queryByText(/connecting/i)).not.toBeInTheDocument();
    });
  });

  it('should handle available sessions flow', async () => {
    const user = userEvent.setup();
    render(<WebTerminal />);

    // Click available sessions button
    const availableSessionsButton = screen.getByRole('button', { name: /available sessions/i });
    await user.click(availableSessionsButton);

    // Should fetch sessions
    expect(socketService.getSessions).toHaveBeenCalled();
  });
});

