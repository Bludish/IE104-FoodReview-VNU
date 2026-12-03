import { query, request } from "../../shared/api/http";
export const placesApi = {
  areas: (signal) => request("/areas", { signal }),
  categories: (signal) => request("/categories", { signal }),
  places: (params, signal) => request(`/places?${query(params)}`, { signal }),
  /** @returns {Promise<import("./placeTypes.js").PlaceDetail>} */
  place: (slug, signal) =>
    request(`/places/slug/${encodeURIComponent(slug)}`, {
      signal,
    }),
};
