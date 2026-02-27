import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createLecturer,
  createUserLecturer,
  deleteLecturer,
  fetchFacultyOptions,
  fetchLecturerById,
  fetchLecturers,
  fetchStudyProgramOptions,
  fetchUserOptions,
  updateLecturer,
  CreateUserLecturerPayload,
} from "../services/lecturerApi";
import { LecturerFormData } from "../schema/lecturerFormSchema";
import {
  FacultyOption,
  Lecturer,
  LecturerDetail,
  LecturerFilters,
  LecturersResponse,
  StudyProgramOption,
  UserOption,
} from "../types";

export const lecturerKeys = {
  all: ["lecturers"] as const,
  lists: () => [...lecturerKeys.all, "list"] as const,
  list: (filters: Partial<LecturerFilters>) =>
    [...lecturerKeys.lists(), filters] as const,
  details: () => [...lecturerKeys.all, "detail"] as const,
  detail: (id: string) => [...lecturerKeys.details(), id] as const,
  studyPrograms: () => [...lecturerKeys.all, "study-program-options"] as const,
  faculties: () => [...lecturerKeys.all, "faculty-options"] as const,
  users: () => [...lecturerKeys.all, "user-options"] as const,
};

export function useFetchLecturers(filters: Partial<LecturerFilters>) {
  return useQuery<LecturersResponse>({
    queryKey: lecturerKeys.list(filters),
    queryFn: () => fetchLecturers(filters),
  });
}

export function useFetchLecturerById(id: string | null) {
  return useQuery<LecturerDetail>({
    queryKey: lecturerKeys.detail(id || ""),
    queryFn: () => fetchLecturerById(id!),
    enabled: !!id,
  });
}

export function useFetchStudyProgramOptions(filters?: {
  search?: string;
  facultyId?: string;
  enabled?: boolean;
}) {
  return useQuery<StudyProgramOption[]>({
    queryKey: [...lecturerKeys.studyPrograms(), filters] as const,
    queryFn: () =>
      fetchStudyProgramOptions({
        search: filters?.search,
        facultyId: filters?.facultyId,
      }),
    enabled: filters?.enabled ?? true,
  });
}

export function useFetchFacultyOptions(enabled = true) {
  return useQuery<FacultyOption[]>({
    queryKey: lecturerKeys.faculties(),
    queryFn: fetchFacultyOptions,
    enabled,
  });
}

export function useFetchUserOptions(search?: string, enabled = true) {
  return useQuery<UserOption[]>({
    queryKey: [...lecturerKeys.users(), search || ""] as const,
    queryFn: () => fetchUserOptions(search),
    enabled,
  });
}

export function useCreateLecturer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (
      data: LecturerFormData,
    ): Promise<{ lecturer: Lecturer; message: string }> => createLecturer(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: lecturerKeys.all });
    },
  });
}

export function useUpdateLecturer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: LecturerFormData;
    }): Promise<{ lecturer: Lecturer; message: string }> =>
      updateLecturer(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: lecturerKeys.all });
    },
  });
}

export function useDeleteLecturer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteLecturer,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: lecturerKeys.all });
    },
  });
}

export function useCreateUserLecturer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (
      data: CreateUserLecturerPayload,
    ): Promise<{ lecturer: Lecturer; message: string }> =>
      createUserLecturer(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: lecturerKeys.all });
    },
  });
}
