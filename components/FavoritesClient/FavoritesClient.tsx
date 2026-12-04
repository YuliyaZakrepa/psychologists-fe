"use client";

import { useState } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { getFavorites } from "@/lib/api/favorites";
import { DEFAULT_FILTER, type FilterValue } from "@/types/constants";
import PsychologistCard from "@/components/PsychologistCard/PsychologistCard";
import FilterPanel from "@/components/FilterPanel/FilterPanel";
import Button from "@/components/Button/Button";
import css from "./FavoritesClient.module.css";

export default function FavoritesClient() {
  const [filter, setFilter] = useState<FilterValue>(DEFAULT_FILTER);

  const {
    data,
    isLoading,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ["favorites", filter],
    queryFn: ({ pageParam }) => getFavorites({ page: pageParam, filter }),
    initialPageParam: 1,
    getNextPageParam: (last) =>
      last.pagination.page < last.pagination.totalPages
        ? last.pagination.page + 1
        : undefined,
  });

  const favorites = data?.pages.flatMap((p) => p.data) ?? [];

  return (
    <div className={css.wrapper}>
      <FilterPanel value={filter} onChange={setFilter} />

      {isLoading && <p className={css.message}>Loading...</p>}
      {isError && <p className={css.message}>Something went wrong</p>}

      {!isLoading && !isError && favorites.length === 0 && (
        <div className={css.empty}>
          <h2 className={css.emptyTitle}>No favorites yet</h2>
          <p className={css.emptyText}>
            Add psychologists to your favorites and they will appear here.
          </p>
        </div>
      )}

      {favorites.length > 0 && (
        <ul className={css.list}>
          {favorites.map((p) => (
            <PsychologistCard key={p.id} psychologist={p} />
          ))}
        </ul>
      )}

      {hasNextPage && (
        <Button
          type="button"
          className={css.loadMore}
          onClick={() => fetchNextPage()}
          disabled={isFetchingNextPage}
        >
          {isFetchingNextPage ? "Loading..." : "Load more"}
        </Button>
      )}
    </div>
  );
}
