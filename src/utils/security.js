/**
 * Security utilities for input sanitization and validation
 */

// Sanitize text input to prevent XSS
export const sanitizeText = (text, maxLength = 1000) => {
  if (!text || typeof text !== 'string') return '';
  
  // Remove potentially dangerous characters and trim
  let sanitized = text
    .trim()
    .replace(/[<>]/g, '') // Remove < and > to prevent HTML injection
    .substring(0, maxLength);
  
  return sanitized;
};

// Validate and sanitize name
export const sanitizeName = (name, maxLength = 100) => {
  if (!name || typeof name !== 'string') return '';
  
  // Allow only alphanumeric, spaces, and common name characters
  let sanitized = name
    .trim()
    .replace(/[^a-zA-Z0-9\s\-'\.]/g, '') // Remove special characters except common name chars
    .replace(/\s+/g, ' ') // Normalize whitespace
    .substring(0, maxLength);
  
  return sanitized;
};

// Validate latitude (-90 to 90)
export const validateLatitude = (lat) => {
  const num = typeof lat === 'string' ? parseFloat(lat) : lat;
  return !isNaN(num) && num >= -90 && num <= 90;
};

// Validate longitude (-180 to 180)
export const validateLongitude = (lng) => {
  const num = typeof lng === 'string' ? parseFloat(lng) : lng;
  return !isNaN(num) && num >= -180 && num <= 180;
};

// Validate coordinates
export const validateCoordinates = (lat, lng) => {
  return validateLatitude(lat) && validateLongitude(lng);
};

// Sanitize and validate numeric input
export const sanitizeNumber = (value, min = 0, max = Number.MAX_SAFE_INTEGER) => {
  const num = typeof value === 'string' ? parseInt(value, 10) : value;
  if (isNaN(num)) return null;
  return Math.max(min, Math.min(max, num));
};

// Validate slots available (1 to 50)
export const validateSlots = (slots) => {
  const num = sanitizeNumber(slots, 1, 50);
  return num !== null && num >= 1 && num <= 50;
};

// Validate cost share (0 to 10000)
export const validateCostShare = (cost) => {
  const num = sanitizeNumber(cost, 0, 10000);
  return num !== null && num >= 0;
};

// Validate description length
export const validateDescription = (description, maxLength = 500) => {
  if (!description) return true; // Optional field
  return typeof description === 'string' && description.length <= maxLength;
};

// Validate ground name
export const validateGroundName = (name, maxLength = 100) => {
  if (!name || typeof name !== 'string') return false;
  const sanitized = sanitizeName(name, maxLength);
  return sanitized.length >= 2 && sanitized.length <= maxLength;
};

// Sanitize sport selection (prevent injection)
export const sanitizeSport = (sport) => {
  if (!sport || typeof sport !== 'string') return '';
  // Only allow alphanumeric and spaces
  return sport.replace(/[^a-zA-Z0-9\s]/g, '').trim();
};

// Validate date/time input
export const validateDateTime = (dateTimeString) => {
  if (!dateTimeString) return false;
  const date = new Date(dateTimeString);
  return !isNaN(date.getTime()) && date > new Date();
};

