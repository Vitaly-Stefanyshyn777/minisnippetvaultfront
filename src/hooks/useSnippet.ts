import { useQuery } from "@tanstack/react-query";
import { snippetsApi } from "@/api/snippets";
import { SNIPPETS_QUERY_KEY } from "./useSnippets";

export function useSnippet(id: string | null) {
  return useQuery({
    queryKey: [...SNIPPETS_QUERY_KEY, "detail", id],
    queryFn: () => snippetsApi.getById(id!),
    enabled: !!id,
  });
}
