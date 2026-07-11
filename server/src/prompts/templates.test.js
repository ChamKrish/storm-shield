/**
 * StormShield — Prompt Template Unit Tests
 * 
 * Tests the template builder helper functions
 * using the Vitest test runner.
 */

import { describe, it, expect } from 'vitest';
import { buildPlanPrompt, buildChatPrompt } from './templates.js';

describe('buildPlanPrompt Template Builder', () => {
  it('should construct a prompt containing profile location and commute mode in English', () => {
    const profile = {
      location: 'Bengaluru',
      housingType: 'upper_floor',
      familyMembers: '2 adults',
      healthConditions: 'None',
      commuteMode: 'bike',
    };
    const prompt = buildPlanPrompt(profile, 'en');

    expect(prompt).toContain('Bengaluru');
    expect(prompt).toContain('bike');
    expect(prompt).toContain('Respond in clear, simple English.');
  });

  it('should include Hindi instruction if language is set to hi', () => {
    const profile = {
      location: 'Mumbai',
      housingType: 'ground_floor',
      familyMembers: '2 adults',
      healthConditions: 'Asthma',
      commuteMode: 'walk',
    };
    const prompt = buildPlanPrompt(profile, 'hi');

    expect(prompt).toContain('Respond entirely in Hindi');
    expect(prompt).toContain('Asthma');
  });
});

describe('buildChatPrompt Template Builder', () => {
  it('should build a chat prompt with context and user message', () => {
    const profile = {
      location: 'Pune',
      housingType: 'independent_house',
      familyMembers: '4 members',
      healthConditions: '',
      commuteMode: 'car',
    };
    const prompt = buildChatPrompt('Water is logging outside', profile, 'en');

    expect(prompt).toContain('Water is logging outside');
    expect(prompt).toContain('Pune');
    expect(prompt).toContain('independent_house');
  });
});
