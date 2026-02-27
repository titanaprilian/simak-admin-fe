import { ApiAxios } from "@/app/utils/axios";
import {
  ApiDeleteResponse,
  ApiFacultyOptionsResponse,
  ApiLecturerResponse,
  ApiLecturersResponse,
  ApiStudyProgramOptionsResponse,
  ApiUserOptionsResponse,
  FacultyOption,
  Lecturer,
  LecturerDetail,
  LecturerFilters,
  LecturersResponse,
  StudyProgramOption,
  UserOption,
} from "../types";
import { LecturerFormData } from "../schema/lecturerFormSchema";

export async function fetchLecturers(
  filters: Partial<LecturerFilters>,
): Promise<LecturersResponse> {
  const params: Record<string, string | number> = {};

  if (filters.page) params.page = filters.page;
  if (filters.limit) params.limit = filters.limit;
  if (filters.search) params.search = filters.search;
  if (filters.studyProgramId && filters.studyProgramId !== "all") {
    params.studyProgramId = filters.studyProgramId;
  }

  const { data } = await ApiAxios.get<ApiLecturersResponse>("/lecturers", {
    params,
  });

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

export async function fetchLecturerById(id: string): Promise<LecturerDetail> {
  const { data } = await ApiAxios.get<ApiLecturerResponse>(`/lecturers/${id}`);
  return data.data;
}

export async function fetchStudyProgramOptions(
  filters?: {
    search?: string;
    facultyId?: string;
  },
): Promise<StudyProgramOption[]> {
  const params: Record<string, string> = {};
  if (filters?.search) params.search = filters.search;
  if (filters?.facultyId) params.facultyId = filters.facultyId;

  const { data } = await ApiAxios.get<ApiStudyProgramOptionsResponse>(
    "/study-programs/options",
    { params },
  );

  return data.data;
}

export async function fetchFacultyOptions(): Promise<FacultyOption[]> {
  const { data } = await ApiAxios.get<ApiFacultyOptionsResponse>(
    "/faculties/options",
  );

  return data.data;
}

export async function fetchUserOptions(search?: string): Promise<UserOption[]> {
  const params: Record<string, string> = {};
  if (search) params.search = search;

  const { data } = await ApiAxios.get<ApiUserOptionsResponse>("/users/options", {
    params,
  });

  return data.data;
}

export async function deleteLecturer(
  id: string,
): Promise<{ success: boolean; message: string }> {
  const { data } = await ApiAxios.delete<ApiDeleteResponse>(`/lecturers/${id}`);

  return {
    success: !data.error,
    message: data.message,
  };
}

function buildPayload(data: LecturerFormData) {
  return {
    userId: data.userId,
    fullName: data.fullName,
    gender: data.gender,
    studyProgramId: data.studyProgramId,
    nidn: data.nidn?.trim() ? data.nidn.trim() : undefined,
  };
}

export async function createLecturer(
  data: LecturerFormData,
): Promise<{ lecturer: Lecturer; message: string }> {
  const { data: result } = await ApiAxios.post<ApiLecturerResponse>(
    "/lecturers",
    buildPayload(data),
  );

  return {
    lecturer: result.data,
    message: result.message,
  };
}

export async function updateLecturer(
  id: string,
  data: LecturerFormData,
): Promise<{ lecturer: Lecturer; message: string }> {
  const { data: result } = await ApiAxios.patch<ApiLecturerResponse>(
    `/lecturers/${id}`,
    buildPayload(data),
  );

  return {
    lecturer: result.data,
    message: result.message,
  };
}

export interface CreateUserLecturerPayload {
  loginId: string;
  email: string;
  password: string;
  roleId: string;
  isActive: boolean;
  lecturerFullName: string;
  lecturerGender: "MALE" | "FEMALE";
  lecturerStudyProgramId: string;
  lecturerNidn?: string;
}

export async function createUserLecturer(
  data: CreateUserLecturerPayload,
): Promise<{ lecturer: Lecturer; message: string }> {
  const { data: result } = await ApiAxios.post<ApiLecturerResponse>("/user-lecturers", {
    loginId: data.loginId,
    email: data.email,
    password: data.password,
    roleId: data.roleId,
    isActive: data.isActive,
    lecturerFullName: data.lecturerFullName,
    lecturerGender: data.lecturerGender,
    lecturerStudyProgramId: data.lecturerStudyProgramId,
    lecturerNidn: data.lecturerNidn || undefined,
  });

  return {
    lecturer: result.data,
    message: result.message,
  };
}
