import { ApiAxios } from "@/app/utils/axios";
import {
  Faculty,
  FacultyFilters,
  FacultiesResponse,
  ApiFacultiesResponse,
  ApiFacultyResponse,
  ApiDeleteResponse,
} from "../types";
import { FacultyFormData } from "../schema/facultyFormSchema";

export async function fetchFaculties(
  filters: Partial<FacultyFilters>,
): Promise<FacultiesResponse> {
  const params: Record<string, string | number> = {};
  if (filters.page) params.page = filters.page;
  if (filters.limit) params.limit = filters.limit;
  if (filters.search) params.search = filters.search;
  if (filters.sortBy) params.sortBy = filters.sortBy;
  if (filters.sortOrder) params.sortOrder = filters.sortOrder;

  const { data } = await ApiAxios.get<ApiFacultiesResponse>("/faculties", {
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

export async function fetchFacultyById(id: string) {
  const { data } = await ApiAxios.get<ApiFacultyResponse>(`/faculties/${id}`);
  return data.data;
}

export async function deleteFaculty(
  id: string,
): Promise<{ success: boolean; message: string }> {
  const { data } = await ApiAxios.delete<ApiDeleteResponse>(`/faculties/${id}`);
  return { success: !data.error, message: data.message };
}

export async function createFaculty(
  data: FacultyFormData,
): Promise<{ faculty: Faculty; message: string }> {
  const { data: result } = await ApiAxios.post<ApiFacultyResponse>(
    "/faculties",
    data,
  );

  return {
    faculty: result.data,
    message: result.message,
  };
}

export async function updateFaculty(
  id: string,
  data: FacultyFormData,
): Promise<{ faculty: Faculty; message: string }> {
  const { data: result } = await ApiAxios.patch<ApiFacultyResponse>(
    `/faculties/${id}`,
    data,
  );

  return {
    faculty: result.data,
    message: result.message,
  };
}
