export interface ChatPlace {
  placeId: number;
  name: string;
  slug: string;
  address: string;
  areaName: string;
  categoryName: string;
  priceMin: number;
  priceMax: number;
  averageRating: number;
  latitude?: number | null;
  longitude?: number | null;
  distanceKm?: number | null;
  googleMapsUrl?: string | null;
  similarityScore: number;
  matchedContext: string;
  highlightReviews: string[];
}

export interface ChatResponse {
  reply: string;
  suggestedPlaces: ChatPlace[];
  isGeminiConfigured: boolean;
}
