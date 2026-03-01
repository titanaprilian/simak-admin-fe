export interface StudyProgram {
  id: string;
  name: string;
  code?: string;
}

export interface Lecturer {
  id: string;
  name: string;
}

export interface AcademicClass {
  id: string;
  name: string;
  enrollmentYear: number;
  capacity: number;
  studyProgram: StudyProgram;
  advisorLecturer?: Lecturer | null;
  createdAt: string;
  updatedAt: string;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface AcademicClassListResponse {
  data: AcademicClass[];
  meta: {
    pagination: PaginationMeta;
  };
  message: string;
}

export interface AcademicClassSingleResponse {
  data: AcademicClass;
  message: string;
}

export interface AcademicClassFilters {
  page?: number;
  limit?: number;
  search?: string;
  studyProgramId?: string;
  yearSearch?: string;
}

export interface StudyProgramOption {
  id: string;
  name: string;
  code?: string;
}

export interface LecturerOption {
  id: string;
  name: string;
}

export interface ApiStudyProgramOptionsResponse {
  data: StudyProgramOption[];
  message: string;
}

export interface ApiLecturerOptionsResponse {
  data: LecturerOption[];
  message: string;
}

export interface BulkCreateAcademicClassPayload {
  studyProgramId: string;
  enrollmentYear: number;
  totalClasses: number;
  capacity: number;
}

export interface ApiErrorResponse {
  error: boolean;
  message: string;
}

export interface ApiDeleteResponse extends ApiErrorResponse {
  data?: AcademicClass;
}
