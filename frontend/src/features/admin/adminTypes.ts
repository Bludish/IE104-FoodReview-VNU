import type { Report } from "../reports/reportTypes";
import type { User } from "../account/accountTypes";

export interface AdminUser extends User {
  status: number;
}

export interface AdminReview {
  id: number;
  placeName: string;
  authorName: string;
  content: string;
  rating: number;
  status: number;
  createdAt: string;
}

export interface AdminReport extends Report {
  reviewId?: number;
  reviewContent?: string;
  reviewAuthorName?: string;
  target?: string | null;
  placeName?: string | null;
  reporterName: string;
  reason: number;
  description?: string | null;
  createdAt: string;
  handledAt?: string | null;
}
