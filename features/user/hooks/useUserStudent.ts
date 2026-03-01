import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  fetchUserStudents,
  fetchUserStudentById,
  createUserStudent,
  updateUserStudent,
  deleteUserStudent,
} from "../services/userStudentApi";
import { userStudentKeys } from "./userStudentKeys";
import type {
  UserStudent,
  UserStudentFormData,
  UserStudentFilters,
} from "../types/userStudent";

export function useFetchUserStudents(filters: Partial<UserStudentFilters> = {}) {
  return useQuery({
    queryKey: userStudentKeys.list(filters),
    queryFn: () => fetchUserStudents(filters),
  });
}

export function useFetchUserStudentById(id: string | null) {
  return useQuery({
    queryKey: userStudentKeys.detail(id || ""),
    queryFn: () => fetchUserStudentById(id!),
    enabled: !!id,
  });
}

export function useCreateUserStudent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: UserStudentFormData) => createUserStudent(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userStudentKeys.all });
    },
  });
}

export function useUpdateUserStudent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UserStudentFormData }) =>
      updateUserStudent(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userStudentKeys.all });
    },
  });
}

export function useDeleteUserStudent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteUserStudent(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userStudentKeys.all });
    },
  });
}
