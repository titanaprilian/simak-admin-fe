import { ApiErrorResponse, ApiResponse } from "@/lib/types";

export interface Program {
  id: string;
  code: string;
  name: string;
}

export interface Faculty {
  id: string;
  code: string;
  name: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
  programs?: Program[];
}

export interface FacultyWithPrograms extends Faculty {
  programs: Program[];
}

export interface ApiFacultiesResponse extends ApiErrorResponse {
  data: Faculty[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface ApiFacultyResponse extends ApiErrorResponse {
  data: FacultyWithPrograms;
}

export interface ApiDeleteResponse extends ApiErrorResponse {
  data: null;
}

export interface FacultiesResponse {
  data: Faculty[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface DeleteResponse {
  success: boolean;
  message: string;
}

export interface FacultyFilters {
  search: string;
  page: number;
  limit: number;
  sortBy: string;
  sortOrder: "asc" | "desc";
}

export type FacultyDialogMode = "add" | "edit" | "view";

export interface FacultyDialogState {
  isOpen: boolean;
  mode: FacultyDialogMode;
  selectedFaculty: Faculty | null;
}
