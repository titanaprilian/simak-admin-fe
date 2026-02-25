import { ApiErrorResponse } from "@/lib/types";

export interface StudyProgram {
  id: string;
  facultyId: string;
  code: string;
  name: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface FacultyOption {
  id: string;
  code: string;
  name: string;
}

export interface ApiStudyProgramsResponse extends ApiErrorResponse {
  data: StudyProgram[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface ApiStudyProgramResponse extends ApiErrorResponse {
  data: StudyProgram;
}

export interface ApiFacultyOptionsResponse extends ApiErrorResponse {
  data: FacultyOption[];
}

export interface ApiDeleteResponse extends ApiErrorResponse {
  data: null;
}

export interface StudyProgramsResponse {
  data: StudyProgram[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface StudyProgramFilters {
  search: string;
  facultyId: string;
  page: number;
  limit: number;
  sortBy: string;
  sortOrder: "asc" | "desc";
}

export type StudyProgramDialogMode = "add" | "edit" | "view";

export interface StudyProgramDialogState {
  isOpen: boolean;
  mode: StudyProgramDialogMode;
  selectedStudyProgram: StudyProgram | null;
}
