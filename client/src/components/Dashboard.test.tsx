/**
 * StormShield — Dashboard Component Tests
 * 
 * Verifies tab switching, language toggle callback triggers,
 * reset triggers, and loading overlay states.
 */

import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import Dashboard from './Dashboard';

afterEach(() => {
  cleanup();
});

describe('Dashboard Component', () => {
  const mockPlan = {
    phases: {
      before: { title: 'Pre-Monsoon', description: 'Get ready', checklist: [] },
      during: { title: 'Active Monsoon', description: 'Stay inside', checklist: [] },
      after: { title: 'Post-Monsoon', description: 'Clean up', checklist: [] },
    },
    emergencyKit: { items: [], totalEstimatedCost: 0 },
    travelAdvisory: { riskLevel: 'low' as const, summary: 'Safe', tips: [], alternateCommute: '' },
    safetyContacts: { national: [], tips: [] },
  };

  const mockProfile = {
    location: 'Chennai',
    housingType: 'upper_floor' as const,
    familyMembers: '1 member',
    healthConditions: '',
    commuteMode: 'car' as const,
  };

  const defaultProps = {
    plan: mockPlan,
    profile: mockProfile,
    language: 'en' as const,
    onLanguageChange: vi.fn(),
    onReset: vi.fn(),
    isLoading: false,
  };

  it('should render app name, location badge, and navigation tabs', () => {
    render(<Dashboard {...defaultProps} />);

    expect(screen.getByText(/StormShield/i)).toBeTruthy();
    expect(screen.getByText(/Chennai/i)).toBeTruthy();
    expect(screen.getByText(/Safety Plan/i)).toBeTruthy();
    expect(screen.getByText(/Emergency Kit/i)).toBeTruthy();
  });

  it('should trigger onLanguageChange when language buttons are clicked', () => {
    const onLanguageChangeMock = vi.fn();
    render(<Dashboard {...defaultProps} onLanguageChange={onLanguageChangeMock} />);

    const hindiBtn = screen.getByRole('button', { name: /switch to hindi/i });
    fireEvent.click(hindiBtn);
    expect(onLanguageChangeMock).toHaveBeenCalledWith('hi');
  });

  it('should trigger onReset when reset button is clicked', () => {
    const onResetMock = vi.fn();
    render(<Dashboard {...defaultProps} onReset={onResetMock} />);

    const newPlanBtn = screen.getByRole('button', { name: /new plan/i });
    fireEvent.click(newPlanBtn);
    expect(onResetMock).toHaveBeenCalled();
  });

  it('should show the translation loading overlay when isLoading is true', () => {
    render(<Dashboard {...defaultProps} isLoading={true} />);

    expect(screen.getByText(/Translating content.../i)).toBeTruthy();
  });
});
