export type ScopeType = "FACULTY" | "STUDY_PROGRAM";

export interface Position {
  id: string;
  name: string;
  scopeType: ScopeType;
  isSingleSeat: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PositionListResponse {
  error: boolean;
  code: number;
  message: string;
  data: Position[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface PositionSingleResponse {
  error: boolean;
  code: number;
  message: string;
  data: Position;
}

export interface PositionFilters {
  search?: string;
  page?: number;
  limit?: number;
  scopeType?: ScopeType;
}
