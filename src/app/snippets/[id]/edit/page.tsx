"use client";

import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useSnippet } from "@/hooks/useSnippet";
import SnippetForm from "@/components/SnippetForm";
import LoadingScreen from "@/ui/LoadingScreen";
import { notFound } from "next/navigation";

export default function EditSnippetPage() {
  const params = useParams();
  const router = useRouter();
  const id = typeof params.id === "string" ? params.id : null;

  const { data: snippet, isLoading, isError, error } = useSnippet(id);

  if (!id) {
    notFound();
  }

  if (isLoading) {
    return <LoadingScreen message="Loading snippet..." />;
  }

  if (isError || !snippet) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950">
      <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
          Back to Snippet Vault
        </Link>

        <h1 className="mb-8 text-2xl font-bold tracking-tight text-stone-900 dark:text-stone-50">
          Edit snippet
        </h1>

        <SnippetForm
          key={snippet._id}
          snippetToEdit={snippet}
          onCancelEdit={() => router.push("/")}
          onEditComplete={() => router.push("/")}
        />
      </div>
    </div>
  );
}
