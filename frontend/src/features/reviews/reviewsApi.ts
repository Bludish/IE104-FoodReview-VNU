import { json, request } from "../../shared/api/http";
import type { Paged } from "../../shared/api/apiTypes";
import type { Review, ReviewReaction, ReactionSummary, ReviewInput, ReviewReply } from "./reviewTypes";

export const reviewsApi = {
  reviews: (placeId: number, page: number, signal?: AbortSignal) =>
    request<Paged<Review>>(
      `/reviews/place/${placeId}?page=${page}&pageSize=5`,
      { signal },
    ),
  myReviews: (page: number, signal?: AbortSignal) =>
    request<Paged<Review>>(`/reviews/my?page=${page}&pageSize=5`, { signal }),
  communityReviews: (page: number, filter: "latest" | "photos" | "five", signal?: AbortSignal) => {
    const options = filter === "photos" ? "&withPhotos=true" : filter === "five" ? "&fiveStars=true" : "";
    return request<Paged<Review>>(`/reviews/community?page=${page}${options}`, { signal });
  },
  createReview: (placeId: number, body: ReviewInput) =>
    request<Review>(`/reviews/place/${placeId}`, {
      method: "POST",
      body: json(body),
    }),
  updateReview: (id: number, body: ReviewInput) =>
    request<Review>(`/reviews/${id}`, { method: "PUT", body: json(body) }),
  deleteReview: (id: number) =>
    request<boolean>(`/reviews/${id}`, { method: "DELETE" }),
  reviewReactions: (target: number | string, signal?: AbortSignal) =>
    request<ReactionSummary>(`/review-reactions/${encodeURIComponent(target)}`, { signal }),
  setReviewReaction: (target: number | string, reaction: ReviewReaction | null) =>
    request<ReactionSummary>(`/review-reactions/${encodeURIComponent(target)}`, {
      method: "PUT",
      body: json({ reaction }),
    }),
  replies: (id: number | string, page: number, signal?: AbortSignal) =>
    request<Paged<ReviewReply>>(`/review-replies/${encodeURIComponent(id)}?page=${page}`, { signal }),
  createReply: (id: number | string, content: string) =>
    request<number>(`/review-replies/${encodeURIComponent(id)}`, {
      method: "POST",
      body: json({ content }),
    }),
  deleteReply: (id: number) =>
    request<boolean>(`/review-replies/${id}`, { method: "DELETE" }),
};
