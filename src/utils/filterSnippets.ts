import type { Snippet } from "@/types/snippet";

export function filterSnippetsBySearch(
  snippets: Snippet[],
  search: string
): Snippet[] {
  if (!search?.trim()) return snippets;
  const q = search.trim().toLowerCase();
  return snippets.filter(
    (s) =>
      s.title.toLowerCase().includes(q) ||
      s.content.toLowerCase().includes(q)
  );
}
