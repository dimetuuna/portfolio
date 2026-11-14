import { describe, expect, it } from 'vitest';
import { cn } from './cn';

describe('cn', () => {
  it('merges conflicting tailwind classes', () => {
    expect(cn('px-2', 'px-4')).toBe('px-4');
  });

  it('keeps non-conflicting conditional classes', () => {
    expect(cn('flex', { 'items-center': true, block: false })).toBe('flex items-center');
  });
});
