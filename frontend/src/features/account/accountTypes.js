/**
 * @typedef {object} User
 * @property {number} id
 * @property {string} email
 * @property {string} displayName
 * @property {string} [avatarUrl]
 * @property {string} role
 * @property {string} [createdAt]
 * @property {number} [totalReviews]
 * @property {number} [totalFavorites]
 */

/**
 * @typedef {User & object} AuthResponse
 * @property {string} token
 */

export {};
