import { useQuery } from "@tanstack/react-query";
import { snippetsApi } from "@/api/snippets";
import type { SnippetsQueryParams } from "@/types/snippet";

export const SNIPPETS_QUERY_KEY = ["snippets"] as const;

function buildQueryKey(params: SnippetsQueryParams) {
  return [...SNIPPETS_QUERY_KEY, params] as const;
}

export function useSnippets(params: SnippetsQueryParams = {}) {
  const queryParams = {
    page: params.page ?? 1,
    limit: params.limit ?? 12,
    q: params.q,
    tag: params.tag,
  };

  return useQuery({
    queryKey: buildQueryKey(queryParams),
    queryFn: () => snippetsApi.getAll(queryParams),
  });
}
