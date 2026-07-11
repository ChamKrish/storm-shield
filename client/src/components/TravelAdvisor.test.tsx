/**
 * StormShield — TravelAdvisor Component Tests
 * 
 * Verifies component rendering, risk level displays, safety tips,
 * and emergency contact card links.
 */

import { describe, it, expect, cleanup, afterEach } from 'vitest';
import { render, screen, cleanup as rtlCleanup } from '@testing-library/react';
import TravelAdvisor from './TravelAdvisor';

afterEach(() => {
  rtlCleanup();
});

describe('TravelAdvisor Component', () => {
  const mockAdvisory = {
    riskLevel: 'high' as const,
    summary: 'Heavy waterlogging on Western Express Highway.',
    tips: ['Avoid waterlogged areas', 'Drive slowly in low gear'],
    alternateCommute: 'Use Mumbai local trains or Metro Line 7.',
  };

  const mockContacts = {
    national: [
      { name: 'NDRF Helpline', number: '011-24363260' },
      { name: 'Emergency', number: '112' },
    ],
    tips: ['Keep mobile phone fully charged'],
  };

  it('should render risk level banner and summary text', () => {
    render(<TravelAdvisor advisory={mockAdvisory} contacts={mockContacts} />);

    expect(screen.getByText(/High Risk — Travel Advisory/i)).toBeTruthy();
    expect(screen.getByText('Heavy waterlogging on Western Express Highway.')).toBeTruthy();
  });

  it('should render alternative commute recommendation', () => {
    render(<TravelAdvisor advisory={mockAdvisory} contacts={mockContacts} />);

    expect(screen.getByText('Recommended Alternative:')).toBeTruthy();
    expect(screen.getByText('Use Mumbai local trains or Metro Line 7.')).toBeTruthy();
  });

  it('should render listed safety tips', () => {
    render(<TravelAdvisor advisory={mockAdvisory} contacts={mockContacts} />);

    expect(screen.getByText('Avoid waterlogged areas')).toBeTruthy();
    expect(screen.getByText('Drive slowly in low gear')).toBeTruthy();
  });

  it('should render active emergency contact links with tel: protocol', () => {
    render(<TravelAdvisor advisory={mockAdvisory} contacts={mockContacts} />);

    const ndrfLink = screen.getByLabelText('Call NDRF Helpline at 011-24363260');
    expect(ndrfLink).toBeTruthy();
    expect(ndrfLink.getAttribute('href')).toBe('tel:011-24363260');

    const emergencyLink = screen.getByLabelText('Call Emergency at 112');
    expect(emergencyLink).toBeTruthy();
    expect(emergencyLink.getAttribute('href')).toBe('tel:112');
  });
});
