/// <reference types="vitest/globals" />
/// <reference types="@testing-library/jest-dom" />

import { describe, it, expect } from 'vitest';
import { render, screen } from '../../../helpers/test-utils';
import RecentCommandsList from '@/components/dashboard/analytics/RecentCommandsList';

describe('RecentCommandsList Component - Unit Test', () => {
  const mockRecentCommands = [
    {
      tool: 'nmap',
      cmd: 'nmap -sS 192.168.1.1',
      path: '/reconnaissance/port-scanning',
      category: 'Reconnaissance',
      useCount: 5,
      timestamp: '2024-01-01T10:00:00Z',
    },
    {
      tool: 'curl',
      cmd: 'curl -I https://example.com',
      path: '/reconnaissance/osint',
      category: 'Reconnaissance',
      useCount: 3,
      timestamp: '2024-01-01T09:00:00Z',
    },
  ];

  it('should render recent commands list', () => {
    render(<RecentCommandsList recentCommands={mockRecentCommands} loading={false} />);

    expect(screen.getByText(/recent commands/i)).toBeInTheDocument();
  });

  it('should display command tools', () => {
    render(<RecentCommandsList recentCommands={mockRecentCommands} loading={false} />);

    expect(screen.getByText(/nmap/i)).toBeInTheDocument();
    expect(screen.getByText(/curl/i)).toBeInTheDocument();
  });

  it('should display command text', () => {
    render(<RecentCommandsList recentCommands={mockRecentCommands} loading={false} />);

    expect(screen.getByText(/nmap -sS/i)).toBeInTheDocument();
    expect(screen.getByText(/curl -I/i)).toBeInTheDocument();
  });

  it('should display use counts', () => {
    render(<RecentCommandsList recentCommands={mockRecentCommands} loading={false} />);

    expect(screen.getByText(/5/i)).toBeInTheDocument();
    expect(screen.getByText(/3/i)).toBeInTheDocument();
  });

  it('should show loading state', () => {
    render(<RecentCommandsList recentCommands={[]} loading={true} />);

    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });

  it('should show empty state when no commands', () => {
    render(<RecentCommandsList recentCommands={[]} loading={false} />);

    expect(screen.getByText(/no commands/i)).toBeInTheDocument();
  });
});

