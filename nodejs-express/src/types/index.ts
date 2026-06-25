export interface AppConfig {
  port: number;
  nodeEnv: string;
  apiPrefix: string;
  databaseUrl: string;
  jwtSecret: string;
}

export interface PaginationOptions {
  page: number;
  limit: number;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ApiSuccessResponse<T> {
  success: true;
  data: T;
  pagination?: PaginationMeta;
}

export interface ApiErrorResponse {
  success: false;
  message: string;
  stack?: string;
}

export type ID = number;
