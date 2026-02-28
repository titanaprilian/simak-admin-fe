import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createStudyProgram,
  deleteStudyProgram,
  fetchEducationalProgramOptions,
  fetchFacultyOptions,
  fetchStudyProgramById,
  fetchStudyPrograms,
  updateStudyProgram,
} from "../services/studyProgramApi";
import { StudyProgramFormData } from "../schema/studyProgramFormSchema";
import {
  FacultyOption,
  StudyProgram,
  StudyProgramFilters,
  StudyProgramsResponse,
  EducationalProgramOption,
} from "../types";

export const studyProgramKeys = {
  all: ["study-programs"] as const,
  lists: () => [...studyProgramKeys.all, "list"] as const,
  list: (filters: Partial<StudyProgramFilters>) =>
    [...studyProgramKeys.lists(), filters] as const,
  details: () => [...studyProgramKeys.all, "detail"] as const,
  detail: (id: string) => [...studyProgramKeys.details(), id] as const,
  faculties: () => [...studyProgramKeys.all, "faculty-options"] as const,
  educationalPrograms: () =>
    [...studyProgramKeys.all, "educational-program-options"] as const,
};

export function useFetchStudyPrograms(filters: Partial<StudyProgramFilters>) {
  return useQuery<StudyProgramsResponse>({
    queryKey: studyProgramKeys.list(filters),
    queryFn: () => fetchStudyPrograms(filters),
  });
}

export function useFetchStudyProgramById(id: string | null) {
  return useQuery<StudyProgram>({
    queryKey: studyProgramKeys.detail(id || ""),
    queryFn: () => fetchStudyProgramById(id!),
    enabled: !!id,
  });
}

export function useFetchFacultyOptions() {
  return useQuery<FacultyOption[]>({
    queryKey: studyProgramKeys.faculties(),
    queryFn: fetchFacultyOptions,
  });
}

export function useFetchEducationalProgramOptions() {
  return useQuery<EducationalProgramOption[]>({
    queryKey: studyProgramKeys.educationalPrograms(),
    queryFn: fetchEducationalProgramOptions,
  });
}

export function useCreateStudyProgram() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (
      data: StudyProgramFormData,
    ): Promise<{ studyProgram: StudyProgram; message: string }> =>
      createStudyProgram(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: studyProgramKeys.all });
    },
  });
}

export function useUpdateStudyProgram() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: StudyProgramFormData;
    }): Promise<{ studyProgram: StudyProgram; message: string }> =>
      updateStudyProgram(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: studyProgramKeys.all });
    },
  });
}

export function useDeleteStudyProgram() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteStudyProgram,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: studyProgramKeys.all });
    },
  });
}
