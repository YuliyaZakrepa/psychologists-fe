import { api } from "@/lib/api/api";
import type { Psychologist } from "@/types/psychologist";

export type FavoritesResponse = {
  status: number;
  data: Psychologist[];
  pagination: {
    page: number;
    perPage: number;
    totalItems: number;
    totalPages: number;
    hasNextPage: boolean;
    [key: string]: unknown;
  };
};

export async function getFavorites(params: {
  page?: number;
  filter?: string;
}): Promise<FavoritesResponse> {
  const { data } = await api.get<FavoritesResponse>("/favorites", { params });
  return data;
}
export async function getFavoriteIds(): Promise<string[]> {
  const { data } = await api.get<{ data: string[] }>("/favorites/ids");
  return data.data;
}
export async function addFavorite(id: string) {
  await api.post(`/favorites/${id}`);
}

export async function removeFavorite(id: string) {
  await api.delete(`/favorites/${id}`);
}
