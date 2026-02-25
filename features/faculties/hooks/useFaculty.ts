import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createFaculty,
  deleteFaculty,
  fetchFaculties,
  fetchFacultyById,
  updateFaculty,
} from "../services/facultyApi";
import { FacultyFormData } from "../schema/facultyFormSchema";
import { Faculty, FacultyFilters, FacultiesResponse } from "../types";

export const facultyKeys = {
  all: ["faculties"] as const,
  lists: () => [...facultyKeys.all, "list"] as const,
  list: (filters: Partial<FacultyFilters>) =>
    [...facultyKeys.lists(), filters] as const,
  details: () => [...facultyKeys.all, "detail"] as const,
  detail: (id: string) => [...facultyKeys.details(), id] as const,
};

export function useFetchFaculties(filters: Partial<FacultyFilters>) {
  return useQuery<FacultiesResponse>({
    queryKey: facultyKeys.list(filters),
    queryFn: () => fetchFaculties(filters),
  });
}

export function useCreateFaculty() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (
      data: FacultyFormData,
    ): Promise<{ faculty: Faculty; message: string }> => createFaculty(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: facultyKeys.all });
    },
  });
}

export function useUpdateFaculty() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: FacultyFormData;
    }): Promise<{ faculty: Faculty; message: string }> =>
      updateFaculty(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: facultyKeys.all });
    },
  });
}

export function useDeleteFaculty() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteFaculty,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: facultyKeys.all });
    },
  });
}

export function useFetchFacultyById(id: string | null) {
  return useQuery<Faculty>({
    queryKey: facultyKeys.detail(id || ""),
    queryFn: () => fetchFacultyById(id!),
    enabled: !!id,
  });
}
