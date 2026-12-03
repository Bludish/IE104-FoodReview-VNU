/**
 * @typedef {object} ChatPlace
 * @property {number} placeId
 * @property {string} name
 * @property {string} slug
 * @property {string} address
 * @property {string} areaName
 * @property {string} categoryName
 * @property {number} priceMin
 * @property {number} priceMax
 * @property {number} averageRating
 * @property {number | null} [latitude]
 * @property {number | null} [longitude]
 * @property {number | null} [distanceKm]
 * @property {string | null} [googleMapsUrl]
 * @property {number} similarityScore
 * @property {string} matchedContext
 * @property {string[]} highlightReviews
 */

/**
 * @typedef {object} ChatResponse
 * @property {string} reply
 * @property {ChatPlace[]} suggestedPlaces
 * @property {boolean} isGeminiConfigured
 */

export {};
