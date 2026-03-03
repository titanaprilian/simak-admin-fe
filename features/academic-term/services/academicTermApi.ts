import { ApiAxios } from "@/app/utils/axios";
import { API_ENDPOINTS } from "@/app/api/api";
import type {
  AcademicTerm,
  AcademicTermListResponse,
  AcademicTermSingleResponse,
  AcademicTermFilters,
  AcademicTermOption,
  ApiAcademicTermOptionsResponse,
  ApiDeleteResponse,
} from "../types/academicTerm";

export async function fetchAcademicTerms(
  params: AcademicTermFilters = {},
): Promise<AcademicTermListResponse> {
  const queryParams: Record<string, string | number | boolean> = {};

  if (params.page) queryParams.page = params.page;
  if (params.limit) queryParams.limit = params.limit;
  if (params.search) queryParams.search = params.search;
  if (params.isActive !== undefined) queryParams.isActive = params.isActive;

  const { data } = await ApiAxios.get<AcademicTermListResponse>(
    API_ENDPOINTS.ACADEMIC_TERM.LIST,
    { params: queryParams },
  );
  return data;
}

export async function fetchAcademicTermById(id: string): Promise<AcademicTerm> {
  const { data } = await ApiAxios.get<AcademicTermSingleResponse>(
    API_ENDPOINTS.ACADEMIC_TERM.GET_BY_ID(id),
  );
  return data.data;
}

export async function createAcademicTerm(payload: {
  academicYear: string;
  termType: "GANJIL" | "GENAP";
  termOrder: number | undefined;
  startDate: string;
  endDate: string;
  isActive: boolean;
}): Promise<{ academicTerm: AcademicTerm; message: string }> {
  const { data } = await ApiAxios.post<AcademicTermSingleResponse>(
    API_ENDPOINTS.ACADEMIC_TERM.CREATE,
    payload,
  );

  return {
    academicTerm: data.data,
    message: data.message,
  };
}

export async function updateAcademicTerm(
  id: string,
  payload: Partial<{
    academicYear: string;
    termType: "GANJIL" | "GENAP";
    termOrder: number;
    startDate: string;
    endDate: string;
    isActive: boolean;
  }>,
): Promise<{ academicTerm: AcademicTerm; message: string }> {
  const { data } = await ApiAxios.patch<AcademicTermSingleResponse>(
    API_ENDPOINTS.ACADEMIC_TERM.UPDATE(id),
    payload,
  );

  return {
    academicTerm: data.data,
    message: data.message,
  };
}

export async function deleteAcademicTerm(
  id: string,
): Promise<{ success: boolean; message: string }> {
  const { data } = await ApiAxios.delete<ApiDeleteResponse>(
    API_ENDPOINTS.ACADEMIC_TERM.DELETE(id),
  );

  return {
    success: !data.error,
    message: data.message,
  };
}

export async function fetchAcademicTermOptions(): Promise<
  AcademicTermOption[]
> {
  try {
    const { data } = await ApiAxios.get<ApiAcademicTermOptionsResponse>(
      API_ENDPOINTS.ACADEMIC_TERM.OPTIONS,
    );
    return data.data;
  } catch {
    return [];
  }
}
