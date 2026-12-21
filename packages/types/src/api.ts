/** api.ts - shapes shared by all API calls. */
export interface ApiErrorBody {
  message?: string;
  code?: string;
  fieldErrors?: Record<string, string>;
}

export interface Paginated<T> {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
}
