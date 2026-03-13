import type { SnippetType } from "@/types/snippet";

export const SNIPPET_TYPE_STYLES: Record<SnippetType, string> = {
  note: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
  link: "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300",
  command: "bg-violet-100 text-violet-800 dark:bg-violet-900/40 dark:text-violet-300",
};
