import { json, request } from "../../shared/api/http";
export const accountApi = {
  login: (email, password) =>
    request("/auth/login", {
      method: "POST",
      body: json({ email, password }),
    }),
  register: (email, password, displayName) =>
    request("/auth/register", {
      method: "POST",
      body: json({ email, password, displayName }),
    }),
  me: (signal) => request("/auth/me", { signal }),
  profile: (displayName, avatarUrl) =>
    request("/auth/profile", {
      method: "PUT",
      body: json({ displayName, avatarUrl }),
    }),
  favorites: (signal) =>
    request("/favorites", { signal }),
  toggleFavorite: (id) =>
    request(`/places/${id}/favorite`, {
      method: "POST",
    }),
};
