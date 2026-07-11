/**
 * StormShield — PhasePanel Component Tests
 * 
 * Verifies rendering of checklist items, progress calculation,
 * and localStorage updates on state changes.
 */

import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import PhasePanel from './PhasePanel';

afterEach(() => {
  cleanup();
  localStorage.clear();
});

describe('PhasePanel Component', () => {
  const mockPhase = {
    title: 'Pre-Monsoon Preparation',
    description: 'Get ready for rains',
    checklist: [
      { id: '1', task: 'Clean roof drains', priority: 'high' as const, category: 'home' as const },
      { id: '2', task: 'Buy flashlight', priority: 'medium' as const, category: 'supplies' as const },
    ],
  };

  it('should render phase title, description, progress ring and checklist items', () => {
    render(<PhasePanel phase={mockPhase} phaseKey="before" />);

    expect(screen.getByText('Pre-Monsoon Preparation')).toBeTruthy();
    expect(screen.getByText('Get ready for rains')).toBeTruthy();
    expect(screen.getByText('Clean roof drains')).toBeTruthy();
    expect(screen.getByText('Buy flashlight')).toBeTruthy();
    expect(screen.getByText('0%')).toBeTruthy(); // Initial progress is 0%
  });

  it('should update progress and localStorage when toggling items', () => {
    render(<PhasePanel phase={mockPhase} phaseKey="before" />);

    const checkbox = screen.getAllByRole('checkbox')[0];
    expect((checkbox as HTMLInputElement).checked).toBe(false);

    // Toggle checked
    fireEvent.click(checkbox);
    expect((checkbox as HTMLInputElement).checked).toBe(true);
    expect(screen.getByText('50%')).toBeTruthy(); // 1 out of 2 tasks checked

    // Verify localStorage persistence
    const stored = localStorage.getItem('stormshield-checklist-before');
    expect(stored).toBe(JSON.stringify(['1']));
  });
});
