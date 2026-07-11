/**
 * StormShield — EmergencyKit Component Tests
 * 
 * Verifies component rendering, grouping by category,
 * and toggle events for alternative item substitutes.
 */

import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import EmergencyKit from './EmergencyKit';

afterEach(() => {
  cleanup();
});

describe('EmergencyKit Component', () => {
  const mockKit = {
    items: [
      { name: 'First Aid Kit', category: 'medical' as const, estimatedCost: 350, substitute: 'Basic bandage box' },
      { name: 'Bottled Water', category: 'food' as const, estimatedCost: 100, substitute: 'Boiled water stored in clean flasks' },
    ],
    totalEstimatedCost: 4500,
  };

  it('should render the kit header and total estimated cost in Indian Rupees', () => {
    render(<EmergencyKit kit={mockKit} />);

    expect(screen.getByText(/Emergency Kit Builder/i)).toBeTruthy();
    expect(screen.getByText('Estimated Total')).toBeTruthy();
    expect(screen.getByText('₹4,500')).toBeTruthy();
  });

  it('should group and render items by their categories', () => {
    render(<EmergencyKit kit={mockKit} />);

    // Check category title renderings
    expect(screen.getByText(/Medical/i)).toBeTruthy();
    expect(screen.getByText(/Food/i)).toBeTruthy();

    // Check item name renderings
    expect(screen.getByText('First Aid Kit')).toBeTruthy();
    expect(screen.getByText('Bottled Water')).toBeTruthy();
  });

  it('should show substitute alternative guidelines when toggle is clicked', () => {
    render(<EmergencyKit kit={mockKit} />);

    // Initially substitute text is not shown
    expect(screen.queryByText(/Basic bandage box/i)).toBeNull();

    // Find the toggle button
    const toggleBtn = screen.getByLabelText('Show alternative for First Aid Kit');
    expect(toggleBtn).toBeTruthy();

    // Click to show alternative
    fireEvent.click(toggleBtn);
    expect(screen.getByText(/Basic bandage box/i)).toBeTruthy();

    // Button aria-label should update dynamically
    expect(screen.getByLabelText('Hide alternative for First Aid Kit')).toBeTruthy();

    // Click again to hide
    fireEvent.click(toggleBtn);
    expect(screen.queryByText(/Basic bandage box/i)).toBeNull();
  });
});
