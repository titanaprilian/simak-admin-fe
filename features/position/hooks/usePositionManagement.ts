"use client";

import { useState, useCallback, useEffect } from "react";
import { toast } from "sonner";
import {
  useFetchPositions,
  useCreatePosition,
  useUpdatePosition,
  useDeletePosition,
} from "./usePosition";
import type { Position, PositionFilters, ScopeType } from "../types/position";
import type { PositionFormData } from "../schema/positionFormSchema";

export function usePositionFilters(initialFilters?: Partial<PositionFilters>) {
  const [search, setSearch] = useState(initialFilters?.search || "");
  const [scopeType, setScopeType] = useState<string>(
    initialFilters?.scopeType || "all",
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
  }, [scopeType]);

  const resetFilters = useCallback(() => {
    setSearch("");
    setScopeType("all");
    setPage(1);
    setLimit(10);
  }, []);

  return {
    search,
    setSearch,
    scopeType,
    setScopeType,
    page,
    setPage,
    limit,
    setLimit,
    debouncedSearch,
    resetFilters,
  };
}

type PositionDialogMode = "add" | "edit" | "view";

interface PositionDialogState {
  isOpen: boolean;
  mode: PositionDialogMode;
  selectedPosition: Position | null;
}

export function usePositionDialog() {
  const [state, setState] = useState<PositionDialogState>({
    isOpen: false,
    mode: "add",
    selectedPosition: null,
  });

  const openAdd = () => {
    setState({
      isOpen: true,
      mode: "add",
      selectedPosition: null,
    });
  };

  const openEdit = (position: Position) => {
    setState({
      isOpen: true,
      mode: "edit",
      selectedPosition: position,
    });
  };

  const openView = (position: Position) => {
    setState({
      isOpen: true,
      mode: "view",
      selectedPosition: position,
    });
  };

  const close = () => {
    setState({
      isOpen: false,
      mode: "add",
      selectedPosition: null,
    });
  };

  return {
    isOpen: state.isOpen,
    mode: state.mode,
    selectedPosition: state.selectedPosition,
    openAdd,
    openEdit,
    openView,
    close,
  };
}

export const usePositionDeleteDialog = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedPosition, setSelectedPosition] = useState<Position | null>(
    null,
  );

  const openDelete = useCallback((position: Position) => {
    setSelectedPosition(position);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setSelectedPosition(null);
  }, []);

  return {
    isOpen,
    selectedPosition,
    openDelete,
    close,
  };
};

export function usePositionManagement() {
  const filters = usePositionFilters();
  const dialog = usePositionDialog();
  const deleteDialog = usePositionDeleteDialog();

  const scopeTypeFilter =
    filters.scopeType === "all" ? undefined : (filters.scopeType as ScopeType);

  const positionsQuery = useFetchPositions({
    search: filters.debouncedSearch,
    scopeType: scopeTypeFilter,
    page: filters.page,
    limit: filters.limit,
  });

  const createPositionMutation = useCreatePosition();
  const updatePositionMutation = useUpdatePosition();
  const deletePositionMutation = useDeletePosition();

  const handleSubmit = async (data: PositionFormData) => {
    try {
      if (dialog.mode === "add") {
        const result = await createPositionMutation.mutateAsync({
          name: data.name,
          scopeType: data.scopeType,
          isSingleSeat: data.isSingleSeat,
        });
        toast.success(result.message);
        dialog.close();
        filters.setPage(1);
      } else if (dialog.mode === "edit" && dialog.selectedPosition) {
        const result = await updatePositionMutation.mutateAsync({
          id: dialog.selectedPosition.id,
          payload: {
            name: data.name,
            scopeType: data.scopeType,
            isSingleSeat: data.isSingleSeat,
          },
        });
        toast.success(result.message);
        dialog.close();
      }
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      toast.error(err.response?.data?.message || "An error occurred");
    }
  };

  const handleDeletePosition = async (id: string) => {
    try {
      const result = await deletePositionMutation.mutateAsync(id);
      toast.success(result.message);
      deleteDialog.close();
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      toast.error(err.response?.data?.message || "An error occurred");
    }
  };

  const pagination = positionsQuery.data?.pagination;

  return {
    filters,
    positions: positionsQuery.data?.data || [],
    positionsLoading: positionsQuery.isLoading,
    pagination,
    dialog,
    deleteDialog,
    handleSubmit,
    deletePosition: (position: Position) => deleteDialog.openDelete(position),
    handleDeletePosition,
    createPositionLoading: createPositionMutation.isPending,
    updatePositionLoading: updatePositionMutation.isPending,
    deletePositionLoading: deletePositionMutation.isPending,
  };
}
