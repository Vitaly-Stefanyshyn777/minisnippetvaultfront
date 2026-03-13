import { useMutation, useQueryClient } from "@tanstack/react-query";
import { snippetsApi } from "@/api/snippets";
import type { UpdateSnippetInput } from "@/types/snippet";
import { SNIPPETS_QUERY_KEY } from "./useSnippets";
import { SNIPPET_TAGS_QUERY_KEY } from "./useSnippetTags";

export function useUpdateSnippet() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateSnippetInput }) =>
      snippetsApi.update(id, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SNIPPETS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: SNIPPET_TAGS_QUERY_KEY });
    },
  });
}
