import { ApiAxios } from "@/app/utils/axios";
import {
  ApiDeleteResponse,
  ApiEducationalProgramOptionsResponse,
  ApiFacultyOptionsResponse,
  ApiStudyProgramResponse,
  ApiStudyProgramsResponse,
  EducationalProgramOption,
  FacultyOption,
  StudyProgram,
  StudyProgramFilters,
  StudyProgramsResponse,
} from "../types";
import { StudyProgramFormData } from "../schema/studyProgramFormSchema";

export async function fetchStudyPrograms(
  filters: Partial<StudyProgramFilters>,
): Promise<StudyProgramsResponse> {
  const params: Record<string, string | number> = {};

  if (filters.page) params.page = filters.page;
  if (filters.limit) params.limit = filters.limit;
  if (filters.search) params.search = filters.search;
  if (filters.facultyId && filters.facultyId !== "all") {
    params.facultyId = filters.facultyId;
  }
  if (filters.sortBy) params.sortBy = filters.sortBy;
  if (filters.sortOrder) params.sortOrder = filters.sortOrder;

  const { data } = await ApiAxios.get<ApiStudyProgramsResponse>(
    "/study-programs",
    { params },
  );

  return {
    data: data.data,
    pagination: {
      page: data.pagination.page,
      limit: data.pagination.limit,
      total: data.pagination.total,
      totalPages: data.pagination.totalPages,
    },
  };
}

export async function fetchStudyProgramById(id: string): Promise<StudyProgram> {
  const { data } = await ApiAxios.get<ApiStudyProgramResponse>(
    `/study-programs/${id}`,
  );

  return data.data;
}

export async function fetchFacultyOptions(): Promise<FacultyOption[]> {
  const { data } = await ApiAxios.get<ApiFacultyOptionsResponse>(
    "/faculties/options",
  );

  return data.data;
}

export async function fetchEducationalProgramOptions(): Promise<EducationalProgramOption[]> {
  const { data } = await ApiAxios.get<ApiEducationalProgramOptionsResponse>(
    "/educational-programs/options",
  );

  return data.data;
}

export async function deleteStudyProgram(
  id: string,
): Promise<{ success: boolean; message: string }> {
  const { data } = await ApiAxios.delete<ApiDeleteResponse>(
    `/study-programs/${id}`,
  );

  return {
    success: !data.error,
    message: data.message,
  };
}

export async function createStudyProgram(
  data: StudyProgramFormData,
): Promise<{ studyProgram: StudyProgram; message: string }> {
  const payload = {
    facultyId: data.facultyId,
    educationalProgramId: data.educationalProgramId,
    code: data.code,
    name: data.name,
    description: data.description || undefined,
  };

  const { data: result } = await ApiAxios.post<ApiStudyProgramResponse>(
    "/study-programs",
    payload,
  );

  return {
    studyProgram: result.data,
    message: result.message,
  };
}

export async function updateStudyProgram(
  id: string,
  data: StudyProgramFormData,
): Promise<{ studyProgram: StudyProgram; message: string }> {
  const payload = {
    facultyId: data.facultyId,
    educationalProgramId: data.educationalProgramId,
    code: data.code,
    name: data.name,
    description: data.description || undefined,
  };

  const { data: result } = await ApiAxios.patch<ApiStudyProgramResponse>(
    `/study-programs/${id}`,
    payload,
  );

  return {
    studyProgram: result.data,
    message: result.message,
  };
}
