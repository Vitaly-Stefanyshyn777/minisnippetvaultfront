export type SnippetType = "note" | "link" | "command";

export interface Snippet {
  _id: string;
  title: string;
  content: string;
  tags: string[];
  type: SnippetType;
}

export interface CreateSnippetInput {
  title: string;
  content: string;
  tags: string[];
  type: SnippetType;
}

export interface UpdateSnippetInput {
  title?: string;
  content?: string;
  tags?: string[];
  type?: SnippetType;
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

export interface SnippetsQueryParams {
  page?: number;
  limit?: number;
  q?: string;
  tag?: string | string[];
}
