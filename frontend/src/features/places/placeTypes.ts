import type { Review } from "../reviews/reviewTypes";

export interface Area {
  id: number;
  name: string;
  description?: string;
  parentAreaId?: number;
  placeCount: number;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  icon?: string;
  placeCount: number;
}

export interface Place {
  id: number;
  name: string;
  slug: string;
  description?: string;
  address: string;
  areaId: number;
  areaName: string;
  categoryId: number;
  categoryName: string;
  priceMin: number;
  priceMax: number;
  openingHours?: string;
  coverImageUrl?: string;
  averageRating: number;
  reviewCount: number;
  status: number;
  latitude?: number | null;
  longitude?: number | null;
  distanceKm?: number | null;
  googleMapsUrl?: string | null;
  isDemo?: boolean;
  sourceUrl?: string | null;
}

export interface PlaceDetail extends Place {
  isFavorite: boolean;
  photoSourceUrl?: string | null;
  menuItems: { id: number; name: string; price: number; note?: string }[];
  recentReviews: Review[];
}
