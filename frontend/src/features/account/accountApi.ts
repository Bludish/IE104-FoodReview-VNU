import { json, request } from "../../shared/api/http";
import type { Place } from "../places/placeTypes";
import type { User, AuthResponse } from "./accountTypes";

export const accountApi = {
  login: (email: string, password: string) =>
    request<AuthResponse>("/auth/login", {
      method: "POST",
      body: json({ email, password }),
    }),
  register: (email: string, password: string, displayName: string) =>
    request<AuthResponse>("/auth/register", {
      method: "POST",
      body: json({ email, password, displayName }),
    }),
  me: (signal?: AbortSignal) => request<User>("/auth/me", { signal }),
  profile: (displayName: string, avatarUrl?: string) =>
    request<User>("/auth/profile", {
      method: "PUT",
      body: json({ displayName, avatarUrl }),
    }),
  favorites: (signal?: AbortSignal) =>
    request<Place[]>("/favorites", { signal }),
  toggleFavorite: (id: number) =>
    request<{ isFavorite: boolean }>(`/places/${id}/favorite`, {
      method: "POST",
    }),
};
