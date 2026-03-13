import axiosInstance from "@utils/axiosInstance";
import type {
  Snippet,
  CreateSnippetInput,
  UpdateSnippetInput,
  PaginatedResult,
  SnippetsQueryParams,
} from "@/types/snippet";

const SNIPPETS_ENDPOINT = "/api/snippets";

function buildQueryString(params: SnippetsQueryParams): string {
  const search = new URLSearchParams();
  if (params.page != null) search.set("page", String(params.page));
  if (params.limit != null) search.set("limit", String(params.limit));
  if (params.q?.trim()) search.set("q", params.q.trim());
  if (params.tag) {
    const tags = Array.isArray(params.tag) ? params.tag : [params.tag];
    tags.forEach((t) => t && search.append("tag", t));
  }
  const qs = search.toString();
  return qs ? `?${qs}` : "";
}

export const snippetsApi = {
  async getAll(params: SnippetsQueryParams = {}): Promise<PaginatedResult<Snippet>> {
    const query = buildQueryString({
      page: params.page ?? 1,
      limit: params.limit ?? 10,
      q: params.q,
      tag: params.tag,
    });
    const response = await axiosInstance.get<PaginatedResult<Snippet>>(
      `${SNIPPETS_ENDPOINT}${query}`
    );
    return response.data;
  },

  async getById(id: string): Promise<Snippet> {
    const response = await axiosInstance.get(`${SNIPPETS_ENDPOINT}/${id}`);
    const body = response.data;
    return body?.data ?? body;
  },

  async getTags(): Promise<string[]> {
    const result = await this.getAll({ limit: 50 });
    const set = new Set<string>();
    for (const s of result.data) {
      for (const tag of s.tags ?? []) {
        if (tag.trim()) set.add(tag.trim());
      }
    }
    return Array.from(set).sort();
  },

  async create(input: CreateSnippetInput): Promise<Snippet> {
    const response = await axiosInstance.post<{ data: Snippet }>(
      SNIPPETS_ENDPOINT,
      input
    );
    return response.data.data;
  },

  async update(id: string, input: UpdateSnippetInput): Promise<Snippet> {
    const response = await axiosInstance.patch<{ data: Snippet }>(
      `${SNIPPETS_ENDPOINT}/${id}`,
      input
    );
    return response.data.data;
  },

  async delete(id: string): Promise<void> {
    await axiosInstance.delete(`${SNIPPETS_ENDPOINT}/${id}`);
  },
};
