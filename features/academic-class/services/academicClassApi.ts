import { ApiAxios } from "@/app/utils/axios";
import { API_ENDPOINTS } from "@/app/api/api";
import type {
  AcademicClass,
  AcademicClassListResponse,
  AcademicClassSingleResponse,
  AcademicClassFilters,
  StudyProgramOption,
  LecturerOption,
  ApiStudyProgramOptionsResponse,
  ApiLecturerOptionsResponse,
  BulkCreateAcademicClassPayload,
  ApiDeleteResponse,
} from "../types/academicClass";

export async function fetchAcademicClasses(
  params: AcademicClassFilters = {},
): Promise<AcademicClassListResponse> {
  const queryParams: Record<string, string | number> = {};

  if (params.page) queryParams.page = params.page;
  if (params.limit) queryParams.limit = params.limit;
  if (params.search) queryParams.search = params.search;
  if (params.studyProgramId) queryParams.studyProgramId = params.studyProgramId;
  if (params.yearSearch) queryParams.enrollmentYear = Number(params.yearSearch);

  const { data } = await ApiAxios.get<AcademicClassListResponse>(
    API_ENDPOINTS.ACADEMIC_CLASS.LIST,
    { params: queryParams },
  );
  return data;
}

export async function fetchAcademicClassById(
  id: string,
): Promise<AcademicClass> {
  const { data } = await ApiAxios.get<AcademicClassSingleResponse>(
    API_ENDPOINTS.ACADEMIC_CLASS.GET_BY_ID(id),
  );
  return data.data;
}

export async function createAcademicClass(payload: {
  name: string;
  studyProgramId: string;
  enrollmentYear: number;
  capacity: number;
  advisorLecturerId?: string;
}): Promise<{ academicClass: AcademicClass; message: string }> {
  const { data } = await ApiAxios.post<AcademicClassSingleResponse>(
    API_ENDPOINTS.ACADEMIC_CLASS.CREATE,
    payload,
  );

  return {
    academicClass: data.data,
    message: data.message,
  };
}

export async function updateAcademicClass(
  id: string,
  payload: Partial<{
    name: string;
    studyProgramId: string;
    enrollmentYear: number;
    capacity: number;
    advisorLecturerId: string;
  }>,
): Promise<{ academicClass: AcademicClass; message: string }> {
  const { data } = await ApiAxios.patch<AcademicClassSingleResponse>(
    API_ENDPOINTS.ACADEMIC_CLASS.UPDATE(id),
    payload,
  );

  return {
    academicClass: data.data,
    message: data.message,
  };
}

export async function deleteAcademicClass(
  id: string,
): Promise<{ success: boolean; message: string }> {
  const { data } = await ApiAxios.delete<ApiDeleteResponse>(
    API_ENDPOINTS.ACADEMIC_CLASS.DELETE(id),
  );

  return {
    success: !data.error,
    message: data.message,
  };
}

export async function bulkCreateAcademicClasses(
  payload: BulkCreateAcademicClassPayload,
): Promise<{ academicClasses: AcademicClass[]; message: string }> {
  const { data } = await ApiAxios.post<{
    data: AcademicClass[];
    message: string;
  }>(API_ENDPOINTS.ACADEMIC_CLASS.BULK_CREATE, payload);

  return {
    academicClasses: data.data,
    message: data.message,
  };
}

export async function fetchStudyProgramOptions(): Promise<
  StudyProgramOption[]
> {
  try {
    const { data } = await ApiAxios.get<ApiStudyProgramOptionsResponse>(
      API_ENDPOINTS.ACADEMIC_CLASS.STUDY_PROGRAM_OPTIONS,
    );
    return data.data;
  } catch {
    return [];
  }
}

export async function fetchLecturerOptions(): Promise<LecturerOption[]> {
  try {
    const { data } = await ApiAxios.get<ApiLecturerOptionsResponse>(
      API_ENDPOINTS.ACADEMIC_CLASS.LECTURER_OPTIONS,
    );
    return data.data;
  } catch {
    return [];
  }
}
