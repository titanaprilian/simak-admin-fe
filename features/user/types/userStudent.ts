export interface UserStudent {
  id: string;
  name: string;
  email: string;
  phoneNumber: string;
  address: string;
  birthYear: number;
  cityBirth: string;
  gender: "male" | "female";
  generation: number;
  jenis: "reguler" | "reguler_transfer";
  kelas: string;
  semester: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface UserStudentFormData {
  name: string;
  email: string;
  phoneNumber: string;
  address: string;
  birthYear: number;
  cityBirth: string;
  gender: "male" | "female";
  generation: number;
  jenis: "reguler" | "reguler_transfer";
  kelas: string;
  semester: number;
  isActive: boolean;
}

export interface UserStudentFilters {
  search?: string;
  page?: number;
  limit?: number;
  isActive?: boolean;
  semester?: number;
  jenis?: "reguler" | "reguler_transfer";
}

export interface ApiUserStudentResponse {
  data: UserStudent;
  message: string;
  error?: boolean;
}

export interface ApiUserStudentsResponse {
  data: UserStudent[];
  pagination: {
    page: number;
    limit: number;
    total: number;
  };
  message?: string;
  error?: boolean;
}

export interface ApiDeleteResponse {
  message: string;
  error?: boolean;
}
