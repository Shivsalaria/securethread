/// <reference types="vitest/globals" />
/// <reference types="@testing-library/jest-dom" />

import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '../../../helpers/test-utils';
import userEvent from '@testing-library/user-event';
import AvailableSession from '@/components/Kali-terminal/AvailableSession';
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
    getSessions: vi.fn(),
  },
}));

describe('AvailableSession Component - Unit Test', () => {
  const mockSessions = [
    {
      sessionId: 'session-1',
      name: 'Terminal 1',
      lastActivity: '2024-01-01T10:00:00Z',
    },
    {
      sessionId: 'session-2',
      name: 'Terminal 2',
      lastActivity: '2024-01-01T11:00:00Z',
    },
  ];

  const mockOnConnect = vi.fn();
  const mockOnCancel = vi.fn();
  const mockOnDelete = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    (socketService as any).socket = {
      on: vi.fn(),
      off: vi.fn(),
      emit: vi.fn(),
    };
    (socketService as any).connect = vi.fn();
    (socketService as any).getSessions = vi.fn();
  });

  it('should render available sessions dialog when open', () => {
    render(
      <AvailableSession
        open={true}
        onConnect={mockOnConnect}
        onCancel={mockOnCancel}
        onDelete={mockOnDelete}
      />
    );

    expect(screen.getByText(/available sessions/i)).toBeInTheDocument();
  });

  it('should not render when closed', () => {
    render(
      <AvailableSession
        open={false}
        onConnect={mockOnConnect}
        onCancel={mockOnCancel}
        onDelete={mockOnDelete}
      />
    );

    expect(screen.queryByText(/available sessions/i)).not.toBeInTheDocument();
  });

  it('should fetch sessions when opened', () => {
    render(
      <AvailableSession
        open={true}
        onConnect={mockOnConnect}
        onCancel={mockOnCancel}
        onDelete={mockOnDelete}
      />
    );

    expect(socketService.getSessions).toHaveBeenCalled();
  });

  it('should display sessions list', async () => {
    render(
      <AvailableSession
        open={true}
        onConnect={mockOnConnect}
        onCancel={mockOnCancel}
        onDelete={mockOnDelete}
      />
    );

    // Simulate socket response
    const socket = (socketService as any).socket;
    const handleAvailableSessions = socket.on.mock.calls.find(
      (call: any[]) => call[0] === 'available_sessions'
    )?.[1];

    if (handleAvailableSessions) {
      handleAvailableSessions(mockSessions);
    }

    await waitFor(() => {
      expect(screen.getByText(/Terminal 1/i)).toBeInTheDocument();
      expect(screen.getByText(/Terminal 2/i)).toBeInTheDocument();
    });
  });

  it('should call onConnect when connect button clicked', async () => {
    const user = userEvent.setup();
    render(
      <AvailableSession
        open={true}
        onConnect={mockOnConnect}
        onCancel={mockOnCancel}
        onDelete={mockOnDelete}
      />
    );

    // Simulate sessions received
    const socket = (socketService as any).socket;
    const handleAvailableSessions = socket.on.mock.calls.find(
      (call: any[]) => call[0] === 'available_sessions'
    )?.[1];

    if (handleAvailableSessions) {
      handleAvailableSessions(mockSessions);
    }

    await waitFor(() => {
      expect(screen.getByText(/Terminal 1/i)).toBeInTheDocument();
    });

    const connectButton = screen.getAllByRole('button', { name: /connect/i })[0];
    await user.click(connectButton);

    expect(mockOnConnect).toHaveBeenCalledWith('session-1');
  });

  it('should show delete confirmation dialog', async () => {
    const user = userEvent.setup();
    render(
      <AvailableSession
        open={true}
        onConnect={mockOnConnect}
        onCancel={mockOnCancel}
        onDelete={mockOnDelete}
      />
    );

    // Simulate sessions received
    const socket = (socketService as any).socket;
    const handleAvailableSessions = socket.on.mock.calls.find(
      (call: any[]) => call[0] === 'available_sessions'
    )?.[1];

    if (handleAvailableSessions) {
      handleAvailableSessions(mockSessions);
    }

    await waitFor(() => {
      expect(screen.getByText(/Terminal 1/i)).toBeInTheDocument();
    });

    const deleteButton = screen.getAllByRole('button', { name: /delete/i })[0];
    await user.click(deleteButton);

    await waitFor(() => {
      expect(screen.getByText(/delete session/i)).toBeInTheDocument();
      expect(screen.getByText(/are you sure/i)).toBeInTheDocument();
    });
  });

  it('should call onDelete when delete confirmed', async () => {
    const user = userEvent.setup();
    render(
      <AvailableSession
        open={true}
        onConnect={mockOnConnect}
        onCancel={mockOnCancel}
        onDelete={mockOnDelete}
      />
    );

    // Simulate sessions received
    const socket = (socketService as any).socket;
    const handleAvailableSessions = socket.on.mock.calls.find(
      (call: any[]) => call[0] === 'available_sessions'
    )?.[1];

    if (handleAvailableSessions) {
      handleAvailableSessions(mockSessions);
    }

    await waitFor(() => {
      expect(screen.getByText(/Terminal 1/i)).toBeInTheDocument();
    });

    // Click delete
    const deleteButton = screen.getAllByRole('button', { name: /delete/i })[0];
    await user.click(deleteButton);

    // Confirm delete
    await waitFor(() => {
      const confirmButton = screen.getByRole('button', { name: /^delete$/i });
      expect(confirmButton).toBeInTheDocument();
    });

    const confirmButton = screen.getByRole('button', { name: /^delete$/i });
    await user.click(confirmButton);

    expect(mockOnDelete).toHaveBeenCalledWith('session-1');
  });

  it('should disable connect button for already connected sessions', async () => {
    const connectedSessionIds = new Set(['session-1']);
    
    render(
      <AvailableSession
        open={true}
        onConnect={mockOnConnect}
        onCancel={mockOnCancel}
        onDelete={mockOnDelete}
        connectedSessionIds={connectedSessionIds}
      />
    );

    // Simulate sessions received
    const socket = (socketService as any).socket;
    const handleAvailableSessions = socket.on.mock.calls.find(
      (call: any[]) => call[0] === 'available_sessions'
    )?.[1];

    if (handleAvailableSessions) {
      handleAvailableSessions(mockSessions);
    }

    await waitFor(() => {
      const connectButtons = screen.getAllByRole('button', { name: /connect|connected/i });
      const firstButton = connectButtons.find(btn => 
        btn.textContent?.toLowerCase().includes('connected')
      );
      expect(firstButton).toBeDisabled();
    });
  });

  it('should show loading state', () => {
    render(
      <AvailableSession
        open={true}
        onConnect={mockOnConnect}
        onCancel={mockOnCancel}
        onDelete={mockOnDelete}
      />
    );

    expect(screen.getByText(/loading sessions/i)).toBeInTheDocument();
  });

  it('should show empty state when no sessions', async () => {
    render(
      <AvailableSession
        open={true}
        onConnect={mockOnConnect}
        onCancel={mockOnCancel}
        onDelete={mockOnDelete}
      />
    );

    // Simulate empty response
    const socket = (socketService as any).socket;
    const handleAvailableSessions = socket.on.mock.calls.find(
      (call: any[]) => call[0] === 'available_sessions'
    )?.[1];

    if (handleAvailableSessions) {
      handleAvailableSessions([]);
    }

    await waitFor(() => {
      expect(screen.getByText(/no available sessions/i)).toBeInTheDocument();
    });
  });
});

