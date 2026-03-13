"use client";

import Link from "next/link";
import type { Snippet } from "@/types/snippet";
import { SNIPPET_TYPE_STYLES } from "@/constants/snippet";

interface SnippetCardProps {
  snippet: Snippet;
  onDelete?: (snippet: Snippet) => void;
}

export default function SnippetCard({ snippet, onDelete }: SnippetCardProps) {
  const typeStyle =
    SNIPPET_TYPE_STYLES[snippet.type ?? "note"] ?? SNIPPET_TYPE_STYLES.note;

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
