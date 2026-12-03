import type { User } from "../account/accountTypes";

export interface Review {
  id: number;
  placeId: number;
  placeName: string;
  placeSlug?: string | null;
  rating: number;
  content: string;
  status: number;
  author: Pick<User, "id" | "displayName" | "avatarUrl">;
  createdAt: string;
  updatedAt: string;
  images: { id: number; imageUrl: string; altText?: string }[];
}

export type ReviewReaction = "like" | "love" | "laugh" | "wow" | "sad" | "angry";

export interface ReactionSummary {
  mine: ReviewReaction | null;
  counts: Partial<Record<ReviewReaction, number>>;
}

export interface ReviewInput {
  rating: number;
  content: string;
  imageUrls: string[];
}

export interface ReviewReply {
  id: number;
  authorId: number;
  authorName: string;
  content: string;
  createdAt: string;
}
