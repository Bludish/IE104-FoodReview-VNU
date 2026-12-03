export interface Envelope<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface Paged<T> {
  items: T[];
  totalCount: number;
  pageIndex: number;
  pageSize: number;
  totalPages: number;
}
