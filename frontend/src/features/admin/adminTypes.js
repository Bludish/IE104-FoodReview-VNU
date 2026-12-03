/** @typedef {import("../reports/reportTypes.js").Report} Report */

/** @typedef {import("../account/accountTypes.js").User} User */

/**
 * @typedef {User & object} AdminUser
 * @property {number} status
 */

/**
 * @typedef {object} AdminReview
 * @property {number} id
 * @property {string} placeName
 * @property {string} authorName
 * @property {string} content
 * @property {number} rating
 * @property {number} status
 * @property {string} createdAt
 */

/**
 * @typedef {Report & object} AdminReport
 * @property {number} [reviewId]
 * @property {string} [reviewContent]
 * @property {string} [reviewAuthorName]
 * @property {string | null} [target]
 * @property {string | null} [placeName]
 * @property {string} reporterName
 * @property {number} reason
 * @property {string | null} [description]
 * @property {string} createdAt
 * @property {string | null} [handledAt]
 */

export {};
