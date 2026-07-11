/**
 * StormShield — Validation Middleware Unit Tests
 * 
 * Tests the input validation and sanitization middleware rules
 * using the Vitest test runner.
 */

import { describe, it, expect, vi } from 'vitest';
import { validatePlanRequest, validateChatRequest } from './validate.js';

describe('validatePlanRequest Middleware', () => {
  it('should pass valid profile inputs and sanitize fields', () => {
    const req = {
      body: {
        profile: {
          location: '  Mumbai Andheri  ',
          housingType: 'ground_floor',
          familyMembers: '2 adults',
          commuteMode: 'public_transit',
        },
        language: 'hi',
      },
    };
    const res = {};
    const next = vi.fn();

    validatePlanRequest(req, res, next);

    expect(next).toHaveBeenCalled();
    expect(req.body.profile.location).toBe('Mumbai Andheri');
    expect(req.body.profile.housingType).toBe('ground_floor');
    expect(req.body.language).toBe('hi');
  });

  it('should return 400 if location is missing or too short', () => {
    const req = {
      body: {
        profile: {
          location: ' ',
          housingType: 'ground_floor',
          familyMembers: '2 adults',
          commuteMode: 'public_transit',
        },
      },
    };
    const res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn(),
    };
    const next = vi.fn();

    validatePlanRequest(req, res, next);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({
        success: false,
        error: expect.stringContaining('Location is required'),
      })
    );
    expect(next).not.toHaveBeenCalled();
  });

  it('should return 400 if housing type is invalid', () => {
    const req = {
      body: {
        profile: {
          location: 'Mumbai',
          housingType: 'underwater_cave',
          familyMembers: '2 adults',
          commuteMode: 'public_transit',
        },
      },
    };
    const res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn(),
    };
    const next = vi.fn();

    validatePlanRequest(req, res, next);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({
        success: false,
        error: expect.stringContaining('Invalid housing type'),
      })
    );
  });
});

describe('validateChatRequest Middleware', () => {
  it('should return 400 if message is empty', () => {
    const req = {
      body: {
        message: ' ',
        profile: {
          location: 'Mumbai',
        },
      },
    };
    const res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn(),
    };
    const next = vi.fn();

    validateChatRequest(req, res, next);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({
        success: false,
        error: expect.stringContaining('Message is required'),
      })
    );
  });
});
