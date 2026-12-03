export type ApiList<T> = { data: T[] };

export type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
};

export type PaginationMeta = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

export type PaginatedResponse<T, K extends string = "items"> = {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    [P in K]: T[];
  } & {
    meta: PaginationMeta;
  };
};
