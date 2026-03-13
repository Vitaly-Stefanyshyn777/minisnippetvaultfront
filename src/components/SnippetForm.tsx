"use client";

import { useSnippetForm } from "@/hooks/useSnippetForm";
import InputField from "@/ui/InputField";
import TextAreaField from "@/ui/TextAreaField";
import SelectField from "@/ui/SelectField";
import type { Snippet, SnippetType } from "@/types/snippet";

const TYPE_OPTIONS: { value: SnippetType; label: string }[] = [
  { value: "note", label: "Note" },
  { value: "link", label: "Link" },
  { value: "command", label: "Command" },
];

interface SnippetFormProps {
  snippetToEdit?: Snippet | null;
  onCancelEdit?: () => void;
  onEditComplete?: () => void;
}

export default function SnippetForm({
  snippetToEdit,
  onCancelEdit,
  onEditComplete,
}: SnippetFormProps) {
  const {
    formRef,
    title,
    setTitle,
    content,
    setContent,
    tags,
    setTags,
    type,
    setType,
    isEditMode,
    isPending,
    isSuccess,
    isError,
    resetForm,
    handleSubmit,
  } = useSnippetForm(snippetToEdit, onEditComplete);

  return (
    <div
      ref={formRef}
      className="rounded-2xl border border-stone-200/80 bg-white shadow-lg shadow-stone-200/50 dark:border-stone-700/50 dark:bg-stone-900/50 dark:shadow-stone-950/30"
    >
      <div className="border-b border-stone-200/80 px-6 py-4 dark:border-stone-700/50">
        <h2 className="text-lg font-semibold text-stone-800 dark:text-stone-100">
          {isEditMode ? "Edit snippet" : "New snippet"}
        </h2>
        <p className="mt-0.5 text-sm text-stone-500 dark:text-stone-400">
          {isEditMode
            ? "Update the snippet and save changes."
            : "Add a new code snippet, note, or link."}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="p-6">
        {isError && (
          <div className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-300">
            {isEditMode ? "Failed to update snippet." : "Failed to create snippet."}
          </div>
        )}
        {isSuccess && (
          <div className="mb-4 rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
            {isEditMode
              ? "Snippet updated successfully!"
              : "Snippet created successfully!"}
          </div>
        )}

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <InputField
              label="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Useful regex pattern"
              required
            />
          </div>
          <div className="sm:col-span-2">
            <TextAreaField
              label="Content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={4}
              placeholder="Paste your snippet content here..."
              required
            />
          </div>
          <div>
            <InputField
              label="Tags"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="javascript, regex, utils"
            />
          </div>
          <div>
            <SelectField
              label="Type"
              value={type}
              onChange={(e) => setType(e.target.value as SnippetType)}
              options={TYPE_OPTIONS}
            />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="submit"
            disabled={isPending}
            className="rounded-lg bg-stone-800 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-stone-700 disabled:opacity-50 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-stone-200"
          >
            {isPending
              ? isEditMode
                ? "Saving..."
                : "Creating..."
              : isEditMode
                ? "Save changes"
                : "Create snippet"}
          </button>
          {isEditMode && onCancelEdit && (
            <button
              type="button"
              onClick={() => {
                resetForm();
                onCancelEdit();
              }}
              className="rounded-lg border border-stone-300 px-5 py-2.5 text-sm font-medium text-stone-700 transition hover:bg-stone-50 dark:border-stone-600 dark:text-stone-300 dark:hover:bg-stone-800/50"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
