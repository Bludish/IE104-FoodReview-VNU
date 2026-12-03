import { json, request } from "../../shared/api/http";
import type { Paged } from "../../shared/api/apiTypes";
import type { Report, MyReport } from "./reportTypes";

export const reportsApi = {
  report: (id: number, reason: number, description: string) =>
    request<Report>(`/reviews/${id}/report`, {
      method: "POST",
      body: json({ reviewId: id, reason, description }),
    }),
  myReports: (page: number, signal?: AbortSignal) =>
    request<Paged<MyReport>>(`/my-reports?page=${page}`, { signal }),
  reportAutomatic: (id: string, reason: number, description: string) =>
    request<number>(`/my-reports/automatic/${encodeURIComponent(id)}`, {
      method: "POST",
      body: json({ reason, description }),
    }),
};
