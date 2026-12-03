/** @typedef {import("../account/accountTypes.js").User} User */

/**
 * @typedef {object} Review
 * @property {number} id
 * @property {number} placeId
 * @property {string} placeName
 * @property {string | null} [placeSlug]
 * @property {number} rating
 * @property {string} content
 * @property {number} status
 * @property {Pick<User, "id" | "displayName" | "avatarUrl">} author
 * @property {string} createdAt
 * @property {string} updatedAt
 * @property {{ id: number; imageUrl: string; altText?: string }[]} images
 */

/** @typedef {"like" | "love" | "laugh" | "wow" | "sad" | "angry"} ReviewReaction */

/**
 * @typedef {object} ReactionSummary
 * @property {ReviewReaction | null} mine
 * @property {Partial<Record<ReviewReaction, number>>} counts
 */

/**
 * @typedef {object} ReviewInput
 * @property {number} rating
 * @property {string} content
 * @property {string[]} imageUrls
 */

/**
 * @typedef {object} ReviewReply
 * @property {number} id
 * @property {number} authorId
 * @property {string} authorName
 * @property {string} content
 * @property {string} createdAt
 */

export {};
