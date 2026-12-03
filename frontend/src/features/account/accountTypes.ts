export interface User {
  id: number;
  email: string;
  displayName: string;
  avatarUrl?: string;
  role: string;
  createdAt?: string;
  totalReviews?: number;
  totalFavorites?: number;
}

export interface AuthResponse extends User {
  token: string;
}
