/**
 * StormShield — API Routes
 * 
 * Defines all API endpoints for the StormShield application.
 * Each route delegates to the Gemini service for AI-powered responses.
 */

import { Router } from 'express';
import { generateWithGemini, chatWithGemini } from '../services/gemini.js';
import { buildPlanPrompt, buildChatPrompt } from '../prompts/templates.js';
import { validatePlanRequest, validateChatRequest } from '../middleware/validate.js';

const router = Router();

/**
 * POST /api/generate
 * 
 * Generates a complete personalized monsoon preparedness plan.
 * Requires a user profile object with location, housing type,
 * family composition, health conditions, and commute mode.
 */
router.post('/generate', validatePlanRequest, async (req, res) => {
  try {
    const { profile, language } = req.body;

    console.log(`[StormShield] Generating plan for ${profile.location} (${profile.housingType})`);

    const prompt = buildPlanPrompt(profile, language);
    const data = await generateWithGemini(prompt);

    res.json({ success: true, ...data });
  } catch (error) {
    console.error('[StormShield] Plan generation error:', error.message);
    res.status(500).json({
      success: false,
      error: 'Failed to generate your preparedness plan. Please try again.',
    });
  }
});

/**
 * POST /api/chat
 * 
 * Handles situational chat messages during active monsoon events.
 * Provides real-time, context-aware safety guidance based on the
 * user's current situation and their stored profile.
 */
router.post('/chat', validateChatRequest, async (req, res) => {
  try {
    const { message, profile, language } = req.body;

    console.log(`[StormShield] Chat query: "${message.substring(0, 50)}..."`);

    const prompt = buildChatPrompt(message, profile, language);
    const data = await chatWithGemini(prompt);

    res.json({ success: true, ...data });
  } catch (error) {
    console.error('[StormShield] Chat error:', error.message);
    res.status(500).json({
      success: false,
      error: 'Failed to process your query. Please try again.',
    });
  }
});

/**
 * GET /api/health
 * 
 * Health check endpoint for monitoring and deployment verification.
 */
router.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'StormShield API',
    timestamp: new Date().toISOString(),
  });
});

export default router;
