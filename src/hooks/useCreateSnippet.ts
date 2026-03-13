import { useMutation, useQueryClient } from "@tanstack/react-query";
import { snippetsApi } from "@/api/snippets";
import type { CreateSnippetInput } from "@/types/snippet";
import { SNIPPETS_QUERY_KEY } from "./useSnippets";
import { SNIPPET_TAGS_QUERY_KEY } from "./useSnippetTags";

export function useCreateSnippet() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateSnippetInput) => snippetsApi.create(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SNIPPETS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: SNIPPET_TAGS_QUERY_KEY });
    },
  });
}
