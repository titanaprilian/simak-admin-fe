import { useState, useCallback, useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  fetchAcademicClasses,
  fetchAcademicClassById,
  createAcademicClass,
  updateAcademicClass,
  deleteAcademicClass,
  bulkCreateAcademicClasses,
  fetchStudyProgramOptions,
  fetchLecturerOptions,
} from "../services/academicClassApi";
import type {
  AcademicClassFilters,
  BulkCreateAcademicClassPayload,
  AcademicClass,
} from "../types/academicClass";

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

export const academicClassKeys = {
  all: ["academic-classes"] as const,
  list: (params: AcademicClassFilters) =>
    [...academicClassKeys.all, "list", params] as const,
  detail: (id: string) => [...academicClassKeys.all, "detail", id] as const,
  studyProgramOptions: () =>
    [...academicClassKeys.all, "study-program-options"] as const,
  lecturerOptions: () =>
    [...academicClassKeys.all, "lecturer-options"] as const,
};

export function useFetchAcademicClasses(filters: AcademicClassFilters = {}) {
  return useQuery({
    queryKey: academicClassKeys.list(filters),
    queryFn: () => fetchAcademicClasses(filters),
  });
}

export function useFetchAcademicClassById(id: string | null) {
  return useQuery({
    queryKey: academicClassKeys.detail(id || ""),
    queryFn: () => fetchAcademicClassById(id!),
    enabled: !!id,
  });
}

export function useFetchStudyProgramOptions() {
  return useQuery({
    queryKey: academicClassKeys.studyProgramOptions(),
    queryFn: () => fetchStudyProgramOptions(),
  });
}

export function useFetchLecturerOptions() {
  return useQuery({
    queryKey: academicClassKeys.lecturerOptions(),
    queryFn: () => fetchLecturerOptions(),
  });
}

export function useCreateAcademicClass() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: {
      name: string;
      studyProgramId: string;
      enrollmentYear: number;
      capacity: number;
      advisorLecturerId?: string;
    }) => createAcademicClass(payload),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: academicClassKeys.all });
      toast.success(response.message);
    },
    onError: (error: Error) => {
      handleApiError(error);
    },
  });
}

export function useUpdateAcademicClass() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: {
      id: string;
      data: Partial<{
        name: string;
        studyProgramId: string;
        enrollmentYear: number;
        capacity: number;
        advisorLecturerId: string;
      }>;
    }) => updateAcademicClass(payload.id, payload.data),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: academicClassKeys.all });
      toast.success(response.message);
    },
    onError: (error: Error) => {
      handleApiError(error);
    },
  });
}

export function useDeleteAcademicClass() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteAcademicClass(id),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: academicClassKeys.all });
      toast.success(response.message);
    },
    onError: (error: Error) => {
      handleApiError(error);
    },
  });
}

export function useBulkCreateAcademicClasses() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: BulkCreateAcademicClassPayload) =>
      bulkCreateAcademicClasses(payload),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: academicClassKeys.all });
      toast.success(response.message);
    },
    onError: (error: Error) => {
      handleApiError(error);
    },
  });
}

export function useAcademicClassFilters(
  initialFilters?: Partial<AcademicClassFilters>,
) {
  const [search, setSearch] = useState(initialFilters?.search || "");
  const [studyProgramId, setStudyProgramId] = useState<string>(
    initialFilters?.studyProgramId || "",
  );
  const [yearSearch, setYearSearch] = useState(
    initialFilters?.yearSearch || "",
  );
  const [page, setPage] = useState(initialFilters?.page || 1);
  const [limit, setLimit] = useState(initialFilters?.limit || 5);

  const [debouncedSearch, setDebouncedSearch] = useState(search);
  const [debouncedYearSearch, setDebouncedYearSearch] = useState(yearSearch);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 300);

    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedYearSearch(yearSearch);
      setPage(1);
    }, 300);

    return () => clearTimeout(timer);
  }, [yearSearch]);

  const resetFilters = useCallback(() => {
    setSearch("");
    setStudyProgramId("");
    setYearSearch("");
    setPage(1);
    setLimit(10);
  }, []);

  return {
    search,
    setSearch,
    studyProgramId,
    setStudyProgramId,
    yearSearch,
    setYearSearch,
    page,
    setPage,
    limit,
    setLimit,
    debouncedSearch,
    debouncedYearSearch,
    resetFilters,
  };
}

type AcademicClassDialogMode = "create" | "edit" | "view";

interface AcademicClassDialogState {
  isOpen: boolean;
  mode: AcademicClassDialogMode;
  selectedAcademicClass: AcademicClass | null;
}

export function useAcademicClassDialog() {
  const [state, setState] = useState<AcademicClassDialogState>({
    isOpen: false,
    mode: "create",
    selectedAcademicClass: null,
  });

  const openAdd = () => {
    setState({
      isOpen: true,
      mode: "create",
      selectedAcademicClass: null,
    });
  };

  const openEdit = (academicClass: AcademicClass) => {
    setState({
      isOpen: true,
      mode: "edit",
      selectedAcademicClass: academicClass,
    });
  };

  const openView = (academicClass: AcademicClass) => {
    setState({
      isOpen: true,
      mode: "view",
      selectedAcademicClass: academicClass,
    });
  };

  const close = () => {
    setState({
      isOpen: false,
      mode: "create",
      selectedAcademicClass: null,
    });
  };

  return {
    isOpen: state.isOpen,
    mode: state.mode,
    selectedAcademicClass: state.selectedAcademicClass,
    openAdd,
    openEdit,
    openView,
    close,
  };
}

export const useAcademicClassDeleteDialog = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedAcademicClass, setSelectedAcademicClass] =
    useState<AcademicClass | null>(null);

  const openDelete = useCallback((academicClass: AcademicClass) => {
    setSelectedAcademicClass(academicClass);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setSelectedAcademicClass(null);
  }, []);

  return {
    isOpen,
    selectedAcademicClass,
    openDelete,
    close,
  };
};

export const useAcademicClassBulkDialog = () => {
  const [isOpen, setIsOpen] = useState(false);

  const open = useCallback(() => {
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
  }, []);

  return {
    isOpen,
    open,
    close,
  };
};
