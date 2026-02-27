import { ApiErrorResponse } from "@/lib/types";

export type LecturerGender = "MALE" | "FEMALE";

export interface Lecturer {
  id: string;
  userId: string;
  nidn?: string | null;
  fullName: string;
  gender: LecturerGender;
  studyProgramId: string;
  createdAt: string;
  updatedAt: string;
}

export interface LecturerDetail extends Lecturer {
  user?: {
    id: string;
    email: string;
  };
  studyProgram?: {
    id: string;
    code: string;
    name: string;
    faculty?: {
      id: string;
      code: string;
      name: string;
    };
  };
}

export interface StudyProgramOption {
  id: string;
  code: string;
  name: string;
}

export interface FacultyOption {
  id: string;
  code: string;
  name: string;
}

export interface UserOption {
  id: string;
  loginId: string;
  email: string;
}

export interface ApiLecturersResponse extends ApiErrorResponse {
  data: Lecturer[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface ApiLecturerResponse extends ApiErrorResponse {
  data: LecturerDetail;
}

export interface ApiStudyProgramOptionsResponse extends ApiErrorResponse {
  data: StudyProgramOption[];
}

export interface ApiFacultyOptionsResponse extends ApiErrorResponse {
  data: FacultyOption[];
}

export interface ApiUserOptionsResponse extends ApiErrorResponse {
  data: UserOption[];
}

export interface ApiDeleteResponse extends ApiErrorResponse {
  data: null;
}

export interface LecturersResponse {
  data: Lecturer[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface LecturerFilters {
  search: string;
  studyProgramId: string;
  page: number;
  limit: number;
}

export type LecturerDialogMode = "add" | "edit" | "view";

export interface LecturerDialogState {
  isOpen: boolean;
  mode: LecturerDialogMode;
  selectedLecturer: Lecturer | null;
}
