export interface Report {
  id: number;
  status: number;
}

export interface MyReport extends Omit<Report, "status"> {
  kind: "review" | "automatic";
  reason: number;
  description?: string | null;
  status: number | null;
  createdAt: string;
  handledAt?: string | null;
  placeName?: string | null;
  placeSlug?: string | null;
  reviewRemoved: boolean;
}
