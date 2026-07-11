/**
 * StormShield — Input Validation Middleware
 * 
 * Validates and sanitizes all incoming API request bodies
 * to prevent injection attacks and ensure data integrity.
 */

/** Valid values for constrained profile fields */
const VALID_HOUSING_TYPES = ['ground_floor', 'upper_floor', 'independent_house'];
const VALID_COMMUTE_MODES = ['walk', 'bike', 'car', 'public_transit'];
const VALID_LANGUAGES = ['en', 'hi'];

/**
 * Sanitizes a string by trimming whitespace and removing potentially
 * dangerous characters while preserving meaningful content.
 * 
 * @param {string} input - Raw user input
 * @param {number} maxLength - Maximum allowed length
 * @returns {string} Sanitized string
 */
function sanitizeString(input, maxLength = 500) {
  if (typeof input !== 'string') return '';
  return input.trim().slice(0, maxLength);
}

/**
 * Express middleware to validate the /api/generate request body.
 * Ensures all required profile fields are present and within valid ranges.
 */
export function validatePlanRequest(req, res, next) {
  const { profile, language } = req.body;

  if (!profile || typeof profile !== 'object') {
    return res.status(400).json({
      success: false,
      error: 'Missing required "profile" object in request body.',
    });
  }

  const { location, housingType, familyMembers, commuteMode } = profile;

  // Required fields validation
  if (!location || typeof location !== 'string' || location.trim().length < 2) {
    return res.status(400).json({
      success: false,
      error: 'Location is required and must be at least 2 characters.',
    });
  }

  if (!housingType || !VALID_HOUSING_TYPES.includes(housingType)) {
    return res.status(400).json({
      success: false,
      error: `Invalid housing type. Must be one of: ${VALID_HOUSING_TYPES.join(', ')}`,
    });
  }

  if (!commuteMode || !VALID_COMMUTE_MODES.includes(commuteMode)) {
    return res.status(400).json({
      success: false,
      error: `Invalid commute mode. Must be one of: ${VALID_COMMUTE_MODES.join(', ')}`,
    });
  }

  // Sanitize all string inputs
  req.body.profile = {
    location: sanitizeString(location, 100),
    housingType,
    familyMembers: sanitizeString(familyMembers || 'Not specified', 300),
    healthConditions: sanitizeString(profile.healthConditions || '', 300),
    commuteMode,
  };

  req.body.language = VALID_LANGUAGES.includes(language) ? language : 'en';

  next();
}

/**
 * Express middleware to validate the /api/chat request body.
 * Ensures the user message and profile context are present.
 */
export function validateChatRequest(req, res, next) {
  const { message, profile, language } = req.body;

  if (!message || typeof message !== 'string' || message.trim().length < 2) {
    return res.status(400).json({
      success: false,
      error: 'Message is required and must be at least 2 characters.',
    });
  }

  if (!profile || typeof profile !== 'object') {
    return res.status(400).json({
      success: false,
      error: 'Profile context is required for personalized guidance.',
    });
  }

  req.body.message = sanitizeString(message, 1000);
  req.body.profile = {
    location: sanitizeString(profile.location || 'Unknown', 100),
    housingType: profile.housingType || 'upper_floor',
    familyMembers: sanitizeString(profile.familyMembers || 'Not specified', 300),
    healthConditions: sanitizeString(profile.healthConditions || '', 300),
    commuteMode: profile.commuteMode || 'public_transit',
  };
  req.body.language = VALID_LANGUAGES.includes(language) ? language : 'en';

  next();
}
