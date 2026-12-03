import { json, request } from "../../shared/api/http";
export const reviewsApi = {
  reviews: (placeId, page, signal) =>
    request(
      `/reviews/place/${placeId}?page=${page}&pageSize=5`,
      { signal },
    ),
  myReviews: (page, signal) =>
    request(`/reviews/my?page=${page}&pageSize=5`, { signal }),
  communityReviews: (page, filter, signal) => {
    const options = filter === "photos" ? "&withPhotos=true" : filter === "five" ? "&fiveStars=true" : "";
    return request(`/reviews/community?page=${page}${options}`, { signal });
  },
  createReview: (placeId, body) =>
    request(`/reviews/place/${placeId}`, {
      method: "POST",
      body: json(body),
    }),
  updateReview: (id, body) =>
    request(`/reviews/${id}`, { method: "PUT", body: json(body) }),
  deleteReview: (id) =>
    request(`/reviews/${id}`, { method: "DELETE" }),
  reviewReactions: (target, signal) =>
    request(`/review-reactions/${encodeURIComponent(target)}`, { signal }),
  setReviewReaction: (target, reaction) =>
    request(`/review-reactions/${encodeURIComponent(target)}`, {
      method: "PUT",
      body: json({ reaction }),
    }),
  replies: (id, page, signal) =>
    request(`/review-replies/${encodeURIComponent(id)}?page=${page}`, { signal }),
  createReply: (id, content) =>
    request(`/review-replies/${encodeURIComponent(id)}`, {
      method: "POST",
      body: json({ content }),
    }),
  deleteReply: (id) =>
    request(`/review-replies/${id}`, { method: "DELETE" }),
};
