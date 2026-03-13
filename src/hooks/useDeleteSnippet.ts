import { useMutation, useQueryClient } from "@tanstack/react-query";
import { snippetsApi } from "@/api/snippets";
import { SNIPPETS_QUERY_KEY } from "./useSnippets";
import { SNIPPET_TAGS_QUERY_KEY } from "./useSnippetTags";

export function useDeleteSnippet() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => snippetsApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SNIPPETS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: SNIPPET_TAGS_QUERY_KEY });
    },
  });
}
