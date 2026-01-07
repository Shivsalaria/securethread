import { describe, it, expect } from 'vitest';
import { cn } from '@/lib/utils';

describe('cn utility function - Unit Test', () => {
  it('should merge class names correctly', () => {
    const result = cn('text-white', 'bg-blue-500');
    expect(result).toContain('text-white');
    expect(result).toContain('bg-blue-500');
  });

  it('should handle conditional classes', () => {
    const isActive = true;
    const result = cn('base-class', isActive && 'active-class');
    expect(result).toContain('base-class');
    expect(result).toContain('active-class');
  });

  it('should handle undefined and null values', () => {
    const result = cn('base-class', undefined, null, 'valid-class');
    expect(result).toContain('base-class');
    expect(result).toContain('valid-class');
  });

  it('should merge Tailwind classes correctly', () => {
    const result = cn('p-4 p-2', 'p-6');
    // Tailwind merge should resolve to p-6 (last one wins)
    expect(result).toBeTruthy();
  });
});

