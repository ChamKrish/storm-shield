/**
 * StormShield — ProfileSetup Component Tests
 * 
 * Verifies component rendering, language translation toggling,
 * form state controls, and submit trigger events.
 */

import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import ProfileSetup from './ProfileSetup';

afterEach(() => {
  cleanup();
});

describe('ProfileSetup Component', () => {
  const defaultProps = {
    onSubmit: vi.fn(),
    isLoading: false,
    language: 'en' as const,
    onLanguageChange: vi.fn(),
  };

  it('should render form labels and inputs in English by default', () => {
    render(<ProfileSetup {...defaultProps} />);

    // Check title & description
    expect(screen.getByText('StormShield')).toBeTruthy();
    expect(screen.getByText('Your AI Monsoon Companion')).toBeTruthy();

    // Check form labels
    expect(screen.getByText(/Your City \/ Area/i)).toBeTruthy();
    expect(screen.getByText(/Housing Type/i)).toBeTruthy();
    expect(screen.getByText(/Family Composition/i)).toBeTruthy();
  });

  it('should render form labels in Hindi when language is set to hi', () => {
    render(<ProfileSetup {...defaultProps} language="hi" />);

    // Check Hindi title & labels
    expect(screen.getByText('आपका एआई मानसून साथी')).toBeTruthy();
    expect(screen.getByText(/आपका शहर \/ क्षेत्र/i)).toBeTruthy();
    expect(screen.getByText(/परिवार के सदस्य/i)).toBeTruthy();
  });

  it('should disable submit button when required fields are empty', () => {
    render(<ProfileSetup {...defaultProps} />);
    const submitBtn = screen.getByRole('button', { name: /generate/i });
    expect((submitBtn as HTMLButtonElement).disabled).toBe(true);
  });

  it('should enable submit button when location and family composition are filled', () => {
    render(<ProfileSetup {...defaultProps} />);
    
    const locationInput = screen.getByPlaceholderText('e.g., Mumbai, Andheri West');
    const familyInput = screen.getByPlaceholderText(/e.g., 2 adults, 1 elderly parent/i);
    const submitBtn = screen.getByRole('button', { name: /generate/i });

    // Fill inputs
    fireEvent.change(locationInput, { target: { value: 'Mumbai' } });
    fireEvent.change(familyInput, { target: { value: '2 adults' } });

    // Check that button is now enabled
    expect((submitBtn as HTMLButtonElement).disabled).toBe(false);
  });

  it('should call onSubmit with profile data when form is submitted', () => {
    const onSubmitMock = vi.fn();
    render(<ProfileSetup {...defaultProps} onSubmit={onSubmitMock} />);

    const locationInput = screen.getByPlaceholderText('e.g., Mumbai, Andheri West');
    const familyInput = screen.getByPlaceholderText(/e.g., 2 adults, 1 elderly parent/i);
    const submitBtn = screen.getByRole('button', { name: /generate/i });

    fireEvent.change(locationInput, { target: { value: 'Delhi' } });
    fireEvent.change(familyInput, { target: { value: '3 members' } });
    fireEvent.click(submitBtn);

    expect(onSubmitMock).toHaveBeenCalledWith(
      expect.objectContaining({
        location: 'Delhi',
        familyMembers: '3 members',
        housingType: 'upper_floor',
        commuteMode: 'public_transit',
      })
    );
  });
});
