import { useQuery } from "@tanstack/react-query";
import { snippetsApi } from "@/api/snippets";

export const SNIPPET_TAGS_QUERY_KEY = ["snippets", "tags"] as const;

export function useSnippetTags() {
  return useQuery({
    queryKey: SNIPPET_TAGS_QUERY_KEY,
    queryFn: () => snippetsApi.getTags(),
  });
}
