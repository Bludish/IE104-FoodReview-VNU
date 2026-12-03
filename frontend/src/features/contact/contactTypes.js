/** @typedef {"suggestion" | "correction" | "feedback"} ContactTopic */

/**
 * @typedef {object} ContactInput
 * @property {ContactTopic} topic
 * @property {string} [name]
 * @property {string} [email]
 * @property {string} [placeName]
 * @property {string} message
 */

/**
 * @typedef {ContactInput & object} ContactMessage
 * @property {number} id
 * @property {string} createdAt
 */

export {};
