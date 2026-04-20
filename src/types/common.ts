export interface FieldViolation {
  field: string;
  message: string;
}

export interface ApiErrorResponse {
  errorCode: string;
  message: string;
  errors: FieldViolation[];
  timestamp: string;
  requestId: string;
}

export interface PageResponse<T> {
  items: T[];
  currentPage: number;
  totalCount: number;
  pageSize: number;
  totalPages: number;
}
