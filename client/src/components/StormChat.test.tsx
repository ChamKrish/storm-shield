/**
 * StormShield — StormChat Component Tests
 * 
 * Verifies rendering of chat bubbles, quick prompts, input submission,
 * and mocking of the API response.
 */

import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup, waitFor } from '@testing-library/react';
import StormChat from './StormChat';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('StormChat Component', () => {
  const mockProfile = {
    location: 'Kolkata',
    housingType: 'independent_house' as const,
    familyMembers: '2 members',
    healthConditions: '',
    commuteMode: 'car' as const,
  };

  const defaultProps = {
    profile: mockProfile,
    language: 'en' as const,
  };

  it('should render the chatbot header and initial instructions', () => {
    render(<StormChat {...defaultProps} />);

    expect(screen.getByText(/Storm Chat/i)).toBeTruthy();
    expect(screen.getByText(/Describe your situation/i)).toBeTruthy();
    expect(screen.getByText(/Power is out in my area/i)).toBeTruthy(); // Quick prompt check
  });

  it('should send a query and render response when submitting a message', async () => {
    const mockResponse = {
      success: true,
      response: 'Stay indoors. Avoid touching electrical switches.',
      urgencyLevel: 'high',
      immediateActions: ['Turn off main power source', 'Stay in an elevated place'],
      doNot: ['Do not walk in flooded roads'],
      callEmergency: false,
    };

    // Mock global fetch
    const fetchMock = vi.fn().mockResolvedValue({
      json: () => Promise.resolve(mockResponse),
    });
    vi.stubGlobal('fetch', fetchMock);

    render(<StormChat {...defaultProps} />);

    const inputEl = screen.getByPlaceholderText(/Describe your situation/i);
    const sendBtn = screen.getByRole('button', { name: /send message/i });

    // Type a message and send it
    fireEvent.change(inputEl, { target: { value: 'Water logging outside' } });
    fireEvent.click(sendBtn);

    // Verify user message renders
    expect(screen.getByText('Water logging outside')).toBeTruthy();

    // Wait for the assistant bubble response
    await waitFor(() => {
      expect(screen.getByText('Stay indoors. Avoid touching electrical switches.')).toBeTruthy();
    });

    // Check urgency badge
    expect(screen.getByText('HIGH')).toBeTruthy();

    // Check actions rendered
    expect(screen.getByText('Turn off main power source')).toBeTruthy();
    expect(screen.getByText('Do not walk in flooded roads')).toBeTruthy();
  });
});
