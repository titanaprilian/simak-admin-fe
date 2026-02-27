import { ApiAxios } from "@utils/axios";
import { API_ENDPOINTS } from "@/app/api/api";
import type {
  UserStudent,
  UserStudentFormData,
  UserStudentFilters,
  ApiUserStudentResponse,
  ApiUserStudentsResponse,
  ApiDeleteResponse,
} from "../types/userStudent";

export async function fetchUserStudents(
  filters: Partial<UserStudentFilters>
) {
  const { data } = await ApiAxios.get<ApiUserStudentsResponse>(
    API_ENDPOINTS.USER_STUDENTS.LIST,
    { params: filters }
  );
  return data;
}

export async function fetchUserStudentById(id: string) {
  const { data } = await ApiAxios.get<ApiUserStudentResponse>(
    API_ENDPOINTS.USER_STUDENTS.GET_BY_ID(id)
  );
  return data.data;
}

export async function createUserStudent(
  data: UserStudentFormData
): Promise<{ userStudent: UserStudent; message: string }> {
  const result = await ApiAxios.post<ApiUserStudentResponse>(
    API_ENDPOINTS.USER_STUDENTS.CREATE,
    data
  );

  return {
    userStudent: result.data.data,
    message: result.data.message,
  };
}

export async function updateUserStudent(
  id: string,
  data: UserStudentFormData
): Promise<{ userStudent: UserStudent; message: string }> {
  const result = await ApiAxios.patch<ApiUserStudentResponse>(
    API_ENDPOINTS.USER_STUDENTS.UPDATE(id),
    data
  );

  return {
    userStudent: result.data.data,
    message: result.data.message,
  };
}

export async function deleteUserStudent(
  id: string
): Promise<{ success: boolean; message: string }> {
  const { data } = await ApiAxios.delete<ApiDeleteResponse>(
    API_ENDPOINTS.USER_STUDENTS.DELETE(id)
  );

  return {
    success: !data.error,
    message: data.message,
  };
}
