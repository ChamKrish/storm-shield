/**
 * StormShield — Gemini AI Service
 * 
 * Encapsulates all interactions with the Google Gemini API.
 * Provides structured JSON responses for monsoon preparedness plans.
 */

import { GoogleGenAI } from '@google/genai';

/** Singleton Gemini client instance */
let aiClient = null;

/**
 * Initializes and returns the Gemini AI client.
 * Uses lazy initialization to avoid startup failures if key is missing.
 * 
 * @returns {GoogleGenAI} The initialized Gemini client
 * @throws {Error} If GEMINI_API_KEY is not configured
 */
export function getAIClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is not configured. Set it in your .env file.');
    }
    aiClient = new GoogleGenAI({ apiKey });
  }
  return aiClient;
}

/** Model configuration */
const PRIMARY_MODEL = 'gemini-3.5-flash';
const FALLBACK_MODEL = 'gemini-3.1-flash-lite';

/**
 * Generates a personalized monsoon preparedness plan using Gemini AI.
 * 
 * @param {string} prompt - The fully constructed prompt string
 * @returns {Promise<object>} Parsed JSON response from Gemini
 * @throws {Error} If the API call fails or response is not valid JSON
 */
export async function generateWithGemini(prompt) {
  const ai = getAIClient();

  try {
    const response = await ai.models.generateContent({
      model: PRIMARY_MODEL,
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        temperature: 0.7,
      },
    });
    return JSON.parse(response.text);
  } catch (err) {
    const errText = err.message || '';
    if (errText.includes('429') || errText.includes('quota') || errText.includes('RESOURCE_EXHAUSTED')) {
      console.warn('Primary model quota exceeded, falling back to gemini-3.1-flash-lite...');
      const response = await ai.models.generateContent({
        model: FALLBACK_MODEL,
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          temperature: 0.7,
        },
      });
      return JSON.parse(response.text);
    }
    throw err;
  }
}

/**
 * Generates a situational response for the StormChat feature.
 * Uses a conversational tone with actionable safety guidance.
 * 
 * @param {string} prompt - The chat prompt with user context
 * @returns {Promise<object>} Parsed JSON response from Gemini
 */
export async function chatWithGemini(prompt) {
  const ai = getAIClient();

  try {
    const response = await ai.models.generateContent({
      model: PRIMARY_MODEL,
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        temperature: 0.8,
      },
    });
    return JSON.parse(response.text);
  } catch (err) {
    const errText = err.message || '';
    if (errText.includes('429') || errText.includes('quota') || errText.includes('RESOURCE_EXHAUSTED')) {
      console.warn('Primary model quota exceeded, falling back to gemini-3.1-flash-lite...');
      const response = await ai.models.generateContent({
        model: FALLBACK_MODEL,
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          temperature: 0.8,
        },
      });
      return JSON.parse(response.text);
    }
    throw err;
  }
}
