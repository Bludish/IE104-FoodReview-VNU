import { query, request } from "../../shared/api/http";
import type { Paged } from "../../shared/api/apiTypes";
import type { Area, Category, Place, PlaceDetail } from "./placeTypes";

export const placesApi = {
  areas: (signal?: AbortSignal) => request<Area[]>("/areas", { signal }),
  categories: (signal?: AbortSignal) =>
    request<Category[]>("/categories", { signal }),
  places: (
    params: Record<string, string | number | undefined>,
    signal?: AbortSignal,
  ) => request<Paged<Place>>(`/places?${query(params)}`, { signal }),
  place: (slug: string, signal?: AbortSignal) =>
    request<PlaceDetail>(`/places/slug/${encodeURIComponent(slug)}`, {
      signal,
    }),
};
