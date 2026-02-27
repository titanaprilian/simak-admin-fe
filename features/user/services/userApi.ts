import { User, UsersResponse, UserFilters, ApiUsersResponse, ApiUserResponse, ApiDeleteResponse, ApiRolesResponse, ApiStudyProgramOptionsResponse, StudyProgramOption, ApiErrorResponse, ApiUserLecturerResponse, UserLecturerDetail } from "../types";
import { UserFormData } from "../schema/userFormSchema";
import { ApiAxios } from "@utils/axios";

export async function fetchUsers(
  filters: Partial<UserFilters>,
): Promise<UsersResponse> {
  const params: Record<string, string | number> = {};
  if (filters.page) params.page = filters.page;
  if (filters.limit) params.limit = filters.limit;
  if (filters.search) params.search = filters.search;
  if (filters.role && filters.role !== "all") params.role = filters.role;

  const { data } = await ApiAxios.get<ApiUsersResponse>("/users", { params });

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

export async function fetchUserById(id: string): Promise<User> {
  const { data } = await ApiAxios.get<ApiUserResponse>(`/users/${id}`);
  return data.data;
}

export async function deleteUser(
  id: string,
): Promise<{ success: boolean; message: string }> {
  const { data } = await ApiAxios.delete<ApiDeleteResponse>(`/users/${id}`);

  return {
    success: !data.error,
    message: data.message,
  };
}

export async function createUser(
  data: UserFormData,
): Promise<{ user: User; message: string }> {
  const { data: result } = await ApiAxios.post<ApiUserResponse>("/users", {
    loginId: data.loginId,
    email: data.email,
    password: data.password,
    roleId: data.roleId,
    isActive: data.status === "active",
  });

  return {
    user: result.data,
    message: result.message,
  };
}

export async function updateUser(
  id: string,
  data: UserFormData,
): Promise<{ user: User; message: string }> {
  const payload: Record<string, unknown> = {
    loginId: data.loginId,
    email: data.email,
    roleId: data.roleId,
    isActive: data.status === "active",
  };

  if (data.password) {
    payload.password = data.password;
  }

  const { data: result } = await ApiAxios.patch<ApiUserResponse>(
    `/users/${id}`,
    payload,
  );

  return {
    user: result.data,
    message: result.message,
  };
}

export async function fetchRoles(): Promise<ApiRolesResponse> {
  const { data } = await ApiAxios.get<ApiRolesResponse>("/rbac/roles/options");
  return data;
}

export async function fetchStudyProgramOptions(): Promise<StudyProgramOption[]> {
  const { data } = await ApiAxios.get<ApiStudyProgramOptionsResponse>(
    "/study-programs/options",
  );
  return data.data;
}

export async function createLecturerProfile(data: {
  userId: string;
  fullName: string;
  gender: "MALE" | "FEMALE";
  studyProgramId: string;
  nidn?: string;
}): Promise<{ message: string }> {
  const { data: result } = await ApiAxios.post<ApiErrorResponse>("/lecturers", {
    userId: data.userId,
    fullName: data.fullName,
    gender: data.gender,
    studyProgramId: data.studyProgramId,
    nidn: data.nidn || undefined,
  });

  return {
    message: result.message,
  };
}

export async function fetchLecturerProfileById(
  id: string,
): Promise<UserLecturerDetail> {
  const { data } = await ApiAxios.get<ApiUserLecturerResponse>(`/lecturers/${id}`);
  return data.data;
}

export async function updateLecturerProfile(
  id: string,
  data: {
    fullName: string;
    gender: "MALE" | "FEMALE";
    studyProgramId: string;
    nidn?: string;
  },
): Promise<{ message: string }> {
  const { data: result } = await ApiAxios.patch<ApiErrorResponse>(
    `/lecturers/${id}`,
    {
      fullName: data.fullName,
      gender: data.gender,
      studyProgramId: data.studyProgramId,
      nidn: data.nidn || undefined,
    },
  );

  return {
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
): Promise<{ user: User; message: string }> {
  const { data: result } = await ApiAxios.post<ApiUserResponse>("/user-lecturers", {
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
    user: result.data,
    message: result.message,
  };
}
