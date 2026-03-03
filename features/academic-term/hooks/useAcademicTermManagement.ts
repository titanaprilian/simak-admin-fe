import { useState, useCallback, useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  fetchAcademicTerms,
  fetchAcademicTermById,
  createAcademicTerm,
  updateAcademicTerm,
  deleteAcademicTerm,
  fetchAcademicTermOptions,
} from "../services/academicTermApi";
import type { AcademicTermFilters, AcademicTerm } from "../types/academicTerm";

interface ApiError {
  response?: {
    data?: {
      message?: string;
      issues?: Array<{ field: string; message: string }>;
    };
  };
}

const handleApiError = (error: Error) => {
  const err = error as ApiError;
  const issues = err.response?.data?.issues;

  if (issues && issues.length > 0) {
    issues.forEach((issue) => {
      toast.error(`${issue.field}: ${issue.message}`);
    });
  } else {
    toast.error(err.response?.data?.message || error.message);
  }
};

export const academicTermKeys = {
  all: ["academic-terms"] as const,
  list: (params: AcademicTermFilters) =>
    [...academicTermKeys.all, "list", params] as const,
  detail: (id: string) => [...academicTermKeys.all, "detail", id] as const,
  options: () => [...academicTermKeys.all, "options"] as const,
};

export function useFetchAcademicTerms(filters: AcademicTermFilters = {}) {
  return useQuery({
    queryKey: academicTermKeys.list(filters),
    queryFn: () => fetchAcademicTerms(filters),
  });
}

export function useFetchAcademicTermById(id: string | null) {
  return useQuery({
    queryKey: academicTermKeys.detail(id || ""),
    queryFn: () => fetchAcademicTermById(id!),
    enabled: !!id,
  });
}

export function useFetchAcademicTermOptions() {
  return useQuery({
    queryKey: academicTermKeys.options(),
    queryFn: () => fetchAcademicTermOptions(),
  });
}

export function useCreateAcademicTerm() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: {
      academicYear: string;
      termType: "GANJIL" | "GENAP";
      termOrder: number | undefined;
      startDate: string;
      endDate: string;
      isActive: boolean;
    }) => createAcademicTerm(payload),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: academicTermKeys.all });
      toast.success(response.message);
    },
    onError: (error: Error) => {
      handleApiError(error);
    },
  });
}

export function useUpdateAcademicTerm() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: {
      id: string;
      data: Partial<{
        academicYear: string;
        termType: "GANJIL" | "GENAP";
        termOrder: number;
        startDate: string;
        endDate: string;
        isActive: boolean;
      }>;
    }) => updateAcademicTerm(payload.id, payload.data),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: academicTermKeys.all });
      toast.success(response.message);
    },
    onError: (error: Error) => {
      handleApiError(error);
    },
  });
}

export function useDeleteAcademicTerm() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteAcademicTerm(id),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: academicTermKeys.all });
      toast.success(response.message);
    },
    onError: (error: Error) => {
      handleApiError(error);
    },
  });
}

export function useAcademicTermFilters(
  initialFilters?: Partial<AcademicTermFilters>,
) {
  const [search, setSearch] = useState(initialFilters?.search || "");
  const [isActive, setIsActive] = useState<boolean | undefined>(
    initialFilters?.isActive,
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

  const resetFilters = useCallback(() => {
    setSearch("");
    setIsActive(undefined);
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

type AcademicTermDialogMode = "create" | "edit" | "view";

interface AcademicTermDialogState {
  isOpen: boolean;
  mode: AcademicTermDialogMode;
  selectedAcademicTerm: AcademicTerm | null;
}

export function useAcademicTermDialog() {
  const [state, setState] = useState<AcademicTermDialogState>({
    isOpen: false,
    mode: "create",
    selectedAcademicTerm: null,
  });

  const openAdd = () => {
    setState({
      isOpen: true,
      mode: "create",
      selectedAcademicTerm: null,
    });
  };

  const openEdit = (academicTerm: AcademicTerm) => {
    setState({
      isOpen: true,
      mode: "edit",
      selectedAcademicTerm: academicTerm,
    });
  };

  const openView = (academicTerm: AcademicTerm) => {
    setState({
      isOpen: true,
      mode: "view",
      selectedAcademicTerm: academicTerm,
    });
  };

  const close = () => {
    setState({
      isOpen: false,
      mode: "create",
      selectedAcademicTerm: null,
    });
  };

  return {
    isOpen: state.isOpen,
    mode: state.mode,
    selectedAcademicTerm: state.selectedAcademicTerm,
    openAdd,
    openEdit,
    openView,
    close,
  };
}

export const useAcademicTermDeleteDialog = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedAcademicTerm, setSelectedAcademicTerm] =
    useState<AcademicTerm | null>(null);

  const openDelete = useCallback((academicTerm: AcademicTerm) => {
    setSelectedAcademicTerm(academicTerm);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setSelectedAcademicTerm(null);
  }, []);

  return {
    isOpen,
    selectedAcademicTerm,
    openDelete,
    close,
  };
};
