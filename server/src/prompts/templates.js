/**
 * StormShield — Prompt Templates
 * 
 * Centralized prompt engineering for all Gemini AI interactions.
 * Each function constructs a detailed, structured prompt that ensures
 * high-quality, contextual AI responses.
 */

/**
 * Builds the main monsoon preparedness plan prompt.
 * Produces a comprehensive plan covering all three phases:
 * pre-monsoon, active monsoon, and post-monsoon.
 * 
 * @param {object} profile - User profile data
 * @param {string} profile.location - City or area
 * @param {string} profile.housingType - ground_floor | upper_floor | independent_house
 * @param {string} profile.familyMembers - Description of family composition
 * @param {string} profile.healthConditions - Any relevant health conditions
 * @param {string} profile.commuteMode - walk | bike | car | public_transit
 * @param {string} language - "en" or "hi"
 * @returns {string} The constructed prompt
 */
export function buildPlanPrompt(profile, language = 'en') {
  const langInstruction = language === 'hi'
    ? 'Respond entirely in Hindi (Devanagari script). Use simple, conversational Hindi that is easy to understand.'
    : 'Respond in clear, simple English.';

  return `
You are StormShield AI — an expert monsoon safety advisor for Indian citizens.
${langInstruction}

Generate a COMPLETE, PERSONALIZED monsoon preparedness plan based on this user profile:
- Location: ${profile.location}
- Housing Type: ${profile.housingType} (e.g., ground_floor means high flood risk)
- Family Members: ${profile.familyMembers}
- Health Conditions: ${profile.healthConditions || 'None reported'}
- Primary Commute Mode: ${profile.commuteMode}

IMPORTANT PERSONALIZATION RULES:
- If housing is "ground_floor", emphasize waterproofing, elevated storage, and flood evacuation.
- If family includes "elderly" or "children", add specific safety measures for vulnerable members.
- If health conditions include respiratory issues, warn about mold and damp air.
- If commute is "bike" or "walk", emphasize waterproof gear and alternate routes.

Return a valid JSON object with this EXACT structure:
{
  "phases": {
    "before": {
      "title": "Pre-Monsoon Preparation",
      "description": "Brief overview of what to do before monsoon hits",
      "checklist": [
        { "id": "b1", "task": "specific actionable task", "priority": "high|medium|low", "category": "home|health|travel|supplies" },
        { "id": "b2", "task": "...", "priority": "...", "category": "..." }
      ]
    },
    "during": {
      "title": "Active Monsoon Safety",
      "description": "Brief overview of staying safe during monsoon",
      "checklist": [
        { "id": "d1", "task": "specific actionable task", "priority": "high|medium|low", "category": "home|health|travel|supplies" }
      ]
    },
    "after": {
      "title": "Post-Monsoon Recovery",
      "description": "Brief overview of recovery after monsoon",
      "checklist": [
        { "id": "a1", "task": "specific actionable task", "priority": "high|medium|low", "category": "home|health|travel|supplies" }
      ]
    }
  },
  "emergencyKit": {
    "items": [
      { "name": "item name", "category": "medical|food|tools|documents|clothing", "estimatedCost": 150, "substitute": "cheaper alternative" }
    ],
    "totalEstimatedCost": 2500
  },
  "travelAdvisory": {
    "riskLevel": "high|medium|low",
    "summary": "Personalized travel safety summary based on their commute mode",
    "tips": ["tip 1", "tip 2", "tip 3"],
    "alternateCommute": "suggested safer alternative"
  },
  "safetyContacts": {
    "national": [
      { "name": "NDRF Helpline", "number": "011-24363260" },
      { "name": "Emergency", "number": "112" }
    ],
    "tips": ["Keep phone charged", "Save offline maps"]
  }
}

Generate 6-8 checklist items per phase. Keep costs in INR (₹). Make every recommendation SPECIFIC to the user's profile — not generic advice.
`;
}

/**
 * Builds a situational chat prompt for real-time monsoon guidance.
 * 
 * @param {string} userMessage - The user's current situation or question
 * @param {object} profile - User profile for context
 * @param {string} language - "en" or "hi"
 * @returns {string} The constructed chat prompt
 */
export function buildChatPrompt(userMessage, profile, language = 'en') {
  const langInstruction = language === 'hi'
    ? 'Respond entirely in Hindi (Devanagari script).'
    : 'Respond in clear, simple English.';

  return `
You are StormShield AI — an emergency monsoon safety assistant.
${langInstruction}

The user is currently experiencing a monsoon-related situation and needs IMMEDIATE, ACTIONABLE guidance.

User Profile Context:
- Location: ${profile.location}
- Housing: ${profile.housingType}
- Family: ${profile.familyMembers}
- Health Conditions: ${profile.healthConditions || 'None'}

User's Current Situation/Question:
"${userMessage}"

Return a valid JSON object:
{
  "response": "Your detailed, empathetic, actionable response (2-4 paragraphs max)",
  "urgencyLevel": "critical|high|medium|low",
  "immediateActions": ["action 1", "action 2", "action 3"],
  "doNot": ["thing to avoid 1", "thing to avoid 2"],
  "callEmergency": false
}

Rules:
- Be calm but urgent when the situation is dangerous.
- Give SPECIFIC steps, not vague advice.
- If life-threatening, set callEmergency to true and include emergency numbers.
- Keep responses concise and actionable.
`;
}
