/// <reference types="vitest/globals" />
/// <reference types="@testing-library/jest-dom" />

import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '../../../helpers/test-utils';
import userEvent from '@testing-library/user-event';
import FileSystem from '@/components/Kali-terminal/FileSystem';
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
    listDirectory: vi.fn(),
  },
}));

describe('FileSystem Component - Unit Test', () => {
  const mockDirectoryContents = {
    items: [
      { name: 'Documents', path: '~/Documents', isDirectory: true },
      { name: 'file.txt', path: '~/file.txt', isDirectory: false, size: 1024 },
    ],
    parentPath: '~',
  };

  beforeEach(() => {
    vi.clearAllMocks();
    (socketService as any).socket = {
      on: vi.fn(),
      off: vi.fn(),
      emit: vi.fn(),
    };
    (socketService as any).connect = vi.fn();
    (socketService as any).listDirectory = vi.fn();
  });

  it('should render file system drawer', () => {
    render(<FileSystem />);
    
    expect(screen.getByText(/file system/i)).toBeInTheDocument();
  });

  it('should display current path', () => {
    render(<FileSystem />);
    
    expect(screen.getByText(/~\//i)).toBeInTheDocument();
  });

  it('should load directory on mount', () => {
    render(<FileSystem />);
    
    expect(socketService.listDirectory).toHaveBeenCalledWith('~/');
  });

  it('should display directory contents when received', async () => {
    render(<FileSystem />);
    
    // Simulate socket response
    const socket = (socketService as any).socket;
    const handleDirectoryListed = socket.on.mock.calls.find(
      (call: any[]) => call[0] === 'directory_listed'
    )?.[1];

    if (handleDirectoryListed) {
      handleDirectoryListed(mockDirectoryContents);
    }

    await waitFor(() => {
      expect(screen.getByText('Documents')).toBeInTheDocument();
      expect(screen.getByText('file.txt')).toBeInTheDocument();
    });
  });

  it('should navigate to directory on click', async () => {
    const user = userEvent.setup();
    render(<FileSystem />);
    
    // Simulate directory listing
    const socket = (socketService as any).socket;
    const handleDirectoryListed = socket.on.mock.calls.find(
      (call: any[]) => call[0] === 'directory_listed'
    )?.[1];

    if (handleDirectoryListed) {
      handleDirectoryListed(mockDirectoryContents);
    }

    await waitFor(() => {
      expect(screen.getByText('Documents')).toBeInTheDocument();
    });

    // Click on directory
    const documentsItem = screen.getByText('Documents');
    await user.click(documentsItem);

    // Should navigate to that directory
    await waitFor(() => {
      expect(socketService.listDirectory).toHaveBeenCalledWith('~/Documents');
    });
  });

  it('should navigate to parent directory', async () => {
    const user = userEvent.setup();
    render(<FileSystem />);
    
    // Simulate directory listing with parent
    const socket = (socketService as any).socket;
    const handleDirectoryListed = socket.on.mock.calls.find(
      (call: any[]) => call[0] === 'directory_listed'
    )?.[1];

    if (handleDirectoryListed) {
      handleDirectoryListed(mockDirectoryContents);
    }

    await waitFor(() => {
      const upButton = screen.getByRole('button', { name: /up/i });
      expect(upButton).toBeInTheDocument();
    });

    const upButton = screen.getByRole('button', { name: /up/i });
    await user.click(upButton);

    // Should navigate to parent
    await waitFor(() => {
      expect(socketService.listDirectory).toHaveBeenCalledWith('~');
    });
  });

  it('should format file size correctly', async () => {
    render(<FileSystem />);
    
    const socket = (socketService as any).socket;
    const handleDirectoryListed = socket.on.mock.calls.find(
      (call: any[]) => call[0] === 'directory_listed'
    )?.[1];

    if (handleDirectoryListed) {
      handleDirectoryListed(mockDirectoryContents);
    }

    await waitFor(() => {
      // File size should be displayed
      expect(screen.getByText(/1 KB/i)).toBeInTheDocument();
    });
  });

  it('should show loading state', () => {
    render(<FileSystem />);
    
    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });

  it('should show error message on error', async () => {
    render(<FileSystem />);
    
    const socket = (socketService as any).socket;
    const handleError = socket.on.mock.calls.find(
      (call: any[]) => call[0] === 'error'
    )?.[1];

    if (handleError) {
      handleError({ message: 'Access denied' });
    }

    await waitFor(() => {
      expect(screen.getByText(/access denied/i)).toBeInTheDocument();
    });
  });
});

