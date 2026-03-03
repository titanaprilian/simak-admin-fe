export type TermType = "GANJIL" | "GENAP";

export interface AcademicTerm {
  id: string;
  academicYear: string;
  termType: TermType;
  termOrder: number;
  startDate: string;
  endDate: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AcademicTermOption {
  id: string;
  label: string;
  isActive: boolean;
}

export interface AcademicTermListResponse {
  data: AcademicTerm[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
  message: string;
}

export interface AcademicTermSingleResponse {
  data: AcademicTerm;
  message: string;
}

export interface AcademicTermFilters {
  page?: number;
  limit?: number;
  search?: string;
  isActive?: boolean;
}

export interface ApiAcademicTermOptionsResponse {
  data: AcademicTermOption[];
  message: string;
}

export interface ApiErrorResponse {
  error: boolean;
  message: string;
}

export interface ApiDeleteResponse extends ApiErrorResponse {
  data?: AcademicTerm;
}
