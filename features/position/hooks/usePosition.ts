import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  fetchPositions,
  fetchPositionById,
  createPosition,
  updatePosition,
  deletePosition,
} from "../services/positionApi";
import type { PositionFilters, Position, PositionSingleResponse } from "../types/position";

export const positionKeys = {
  all: ["positions"] as const,
  list: (params: PositionFilters) => [...positionKeys.all, "list", params] as const,
  detail: (id: string) => [...positionKeys.all, "detail", id] as const,
};

export function useFetchPositions(filters: PositionFilters = {}) {
  return useQuery({
    queryKey: positionKeys.list(filters),
    queryFn: () => fetchPositions(filters),
  });
}

export function useFetchPositionById(id: string | null) {
  return useQuery({
    queryKey: positionKeys.detail(id || ""),
    queryFn: () => fetchPositionById(id!),
    enabled: !!id,
  });
}

export function useCreatePosition() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: {
      name: string;
      scopeType: string;
      isSingleSeat?: boolean;
    }) => createPosition(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: positionKeys.all });
    },
  });
}

export function useUpdatePosition() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: Partial<{
        name: string;
        scopeType: string;
        isSingleSeat: boolean;
      }>;
    }) => updatePosition(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: positionKeys.all });
    },
  });
}

export function useDeletePosition() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deletePosition(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: positionKeys.all });
    },
  });
}
