/**
 * @template T
 * @typedef {object} Envelope
 * @property {boolean} success
 * @property {string} message
 * @property {T} data
 */

/**
 * @template T
 * @typedef {object} Paged
 * @property {T[]} items
 * @property {number} totalCount
 * @property {number} pageIndex
 * @property {number} pageSize
 * @property {number} totalPages
 */

export {};
