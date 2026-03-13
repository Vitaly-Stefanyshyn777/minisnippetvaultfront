"use client";

import Link from "next/link";
import type { Snippet, SnippetType } from "@/types/snippet";

interface SnippetListProps {
  snippets: Snippet[];
  totalCount?: number;
  hasActiveFilters?: boolean;
  onDelete?: (snippet: Snippet) => void;
}

const TYPE_STYLES: Record<SnippetType, string> = {
  note: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
  link: "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300",
  command: "bg-violet-100 text-violet-800 dark:bg-violet-900/40 dark:text-violet-300",
};

function SnippetCard({
  snippet,
  onDelete,
}: {
  snippet: Snippet;
  onDelete?: (s: Snippet) => void;
}) {
  const typeStyle = TYPE_STYLES[snippet.type ?? "note"] ?? TYPE_STYLES.note;

  return (
    <article className="group rounded-xl border border-stone-200/80 bg-white shadow-sm transition hover:shadow-md dark:border-stone-700/50 dark:bg-stone-900/30">
      <div className="flex items-start justify-between gap-4 p-5">
        <div className="min-w-0 flex-1">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex rounded-md px-2 py-0.5 text-xs font-medium ${typeStyle}`}
            >
              {snippet.type ?? "note"}
            </span>
          </div>
          <h3 className="text-lg font-semibold text-stone-800 dark:text-stone-100">
            {snippet.title}
          </h3>
          <p className="mt-2 whitespace-pre-wrap text-sm text-stone-600 dark:text-stone-400">
            {snippet.content}
          </p>
          {snippet.tags && snippet.tags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {snippet.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-stone-100 px-2 py-0.5 text-xs text-stone-600 dark:bg-stone-700/50 dark:text-stone-400"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="flex shrink-0 gap-1">
          <Link
            href={`/snippets/${snippet._id}/edit`}
            className="rounded-lg p-2 text-stone-500 transition hover:bg-stone-100 hover:text-stone-700 dark:text-stone-400 dark:hover:bg-stone-800 dark:hover:text-stone-200"
            title="Edit"
            aria-label="Edit snippet"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
              <path d="m15 5 4 4" />
            </svg>
          </Link>
          {onDelete && (
            <button
              type="button"
              onClick={() => onDelete(snippet)}
              className="rounded-lg p-2 text-stone-500 transition hover:bg-red-50 hover:text-red-600 dark:text-stone-400 dark:hover:bg-red-950/50 dark:hover:text-red-400"
              title="Delete"
              aria-label="Delete snippet"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 6h18" />
                <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                <line x1="10" x2="10" y1="11" y2="17" />
                <line x1="14" x2="14" y1="11" y2="17" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

const SnippetList = ({
  snippets,
  totalCount,
  hasActiveFilters,
  onDelete,
}: SnippetListProps) => {
  if (!snippets || snippets.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-stone-300 bg-stone-50/50 py-16 text-center dark:border-stone-600 dark:bg-stone-900/20">
        <p className="text-stone-500 dark:text-stone-400">
          {hasActiveFilters
            ? "No snippets match your filters."
            : "No snippets yet. Create your first one above."}
        </p>
      </div>
    );
  }

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {snippets.map((snippet) => (
        <li key={snippet._id}>
          <SnippetCard snippet={snippet} onDelete={onDelete} />
        </li>
      ))}
    </ul>
  );
};

export default SnippetList;
