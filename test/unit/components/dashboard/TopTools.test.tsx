/// <reference types="vitest/globals" />
/// <reference types="@testing-library/jest-dom" />

import { describe, it, expect } from 'vitest';
import { render, screen } from '../../../helpers/test-utils';
import TopToolsTable from '@/components/dashboard/analytics/TopToolsTable';

describe('TopToolsTable Component - Unit Test', () => {
  const mockTopTools = [
    {
      tool: 'nmap',
      useCount: 25,
      category: 'Reconnaissance',
      lastUsed: '2024-01-01T10:00:00Z',
      paths: ['/reconnaissance/port-scanning'],
    },
    {
      tool: 'metasploit',
      useCount: 15,
      category: 'Exploitation',
      lastUsed: '2024-01-01T09:00:00Z',
      paths: ['/execution/payload-generation'],
    },
  ];

  it('should render top tools table', () => {
    render(<TopToolsTable topTools={mockTopTools} loading={false} />);

    expect(screen.getByText(/top tools/i)).toBeInTheDocument();
  });

  it('should display tool names', () => {
    render(<TopToolsTable topTools={mockTopTools} loading={false} />);

    expect(screen.getByText(/nmap/i)).toBeInTheDocument();
    expect(screen.getByText(/metasploit/i)).toBeInTheDocument();
  });

  it('should display use counts', () => {
    render(<TopToolsTable topTools={mockTopTools} loading={false} />);

    expect(screen.getByText(/25/i)).toBeInTheDocument();
    expect(screen.getByText(/15/i)).toBeInTheDocument();
  });

  it('should display categories', () => {
    render(<TopToolsTable topTools={mockTopTools} loading={false} />);

    expect(screen.getByText(/reconnaissance/i)).toBeInTheDocument();
    expect(screen.getByText(/exploitation/i)).toBeInTheDocument();
  });

  it('should show loading state', () => {
    render(<TopToolsTable topTools={[]} loading={true} />);

    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });

  it('should show empty state when no tools', () => {
    render(<TopToolsTable topTools={[]} loading={false} />);

    expect(screen.getByText(/no tools/i)).toBeInTheDocument();
  });
});

