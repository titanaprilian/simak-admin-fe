"use client";

import { useState, useCallback, useEffect } from "react";
import type { UserStudentFilters } from "../types/userStudent";

export function useStudentFilters(
  initialFilters?: Partial<UserStudentFilters>,
) {
  const [search, setSearch] = useState(initialFilters?.search || "");
  const [isActive, setIsActive] = useState<string>(
    initialFilters?.isActive !== undefined
      ? String(initialFilters.isActive)
      : "all",
  );
  const [page, setPage] = useState(initialFilters?.page || 1);
  const [limit, setLimit] = useState(initialFilters?.limit || 5);

  const [debouncedSearch, setDebouncedSearch] = useState(search);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 300);

    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    setPage(1);
  }, [isActive]);

  const resetFilters = useCallback(() => {
    setSearch("");
    setIsActive("all");
    setPage(1);
    setLimit(10);
  }, []);

  return {
    search,
    setSearch,
    isActive,
    setIsActive,
    page,
    setPage,
    limit,
    setLimit,
    debouncedSearch,
    resetFilters,
  };
}
