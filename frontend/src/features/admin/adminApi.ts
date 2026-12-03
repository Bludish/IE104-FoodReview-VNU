import { json, request } from "../../shared/api/http";
import type { Paged } from "../../shared/api/apiTypes";
import type { Place } from "../places/placeTypes";
import type { AdminUser, AdminReview, AdminReport } from "./adminTypes";

export const adminApi = {
  adminReports: async (signal?: AbortSignal) => {
    const [reviews, automatic] = await Promise.all([
      request<AdminReport[]>("/admin/reports", { signal }),
      request<AdminReport[]>("/admin/reports/automatic", { signal }),
    ]);
    return [
      ...reviews.map((item) => ({ ...item, kind: "review" as const })),
      ...automatic.map((item) => ({ ...item, kind: "automatic" as const })),
    ].sort((a, b) => Number(a.status !== 0) - Number(b.status !== 0) ||
      Date.parse(b.createdAt) - Date.parse(a.createdAt));
  },
  resolveReport: (kind: "review" | "automatic", id: number, status: 1 | 2, hideReview = false) =>
    request<boolean>(`/admin/reports/${kind === "automatic" ? "automatic/" : ""}${id}/resolve`, {
      method: "PUT",
      body: json({ status, hideReview }),
    }),
  adminUsers: (signal?: AbortSignal) => request<AdminUser[]>("/admin/users", { signal }),
  setAdminUserStatus: (id: number, status: number) =>
    request<boolean>(`/admin/users/${id}/status`, { method: "PUT", body: json({ status }) }),
  adminPlaces: (signal?: AbortSignal) => request<Place[]>("/admin/places", { signal }),
  setAdminPlaceStatus: (id: number, status: number) =>
    request<boolean>(`/admin/places/${id}/status`, { method: "PUT", body: json({ status }) }),
  adminReviews: (page: number, signal?: AbortSignal) =>
    request<Paged<AdminReview>>(`/admin/reviews?page=${page}`, { signal }),
  setAdminReviewStatus: (id: number, status: number) =>
    request<boolean>(`/admin/reviews/${id}/visibility`, { method: "PUT", body: json(status) }),
};
