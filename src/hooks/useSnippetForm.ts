import { useState, useRef } from "react";
import { useCreateSnippet } from "@/hooks/useCreateSnippet";
import { useUpdateSnippet } from "@/hooks/useUpdateSnippet";
import type { Snippet, SnippetType } from "@/types/snippet";

export function useSnippetForm(
  snippetToEdit: Snippet | null | undefined,
  onEditComplete?: () => void
) {
  const [title, setTitle] = useState(() => snippetToEdit?.title ?? "");
  const [content, setContent] = useState(() => snippetToEdit?.content ?? "");
  const [tags, setTags] = useState(
    () => snippetToEdit?.tags?.join(", ") ?? ""
  );
  const [type, setType] = useState<SnippetType>(
    () => snippetToEdit?.type ?? "note"
  );
  const formRef = useRef<HTMLDivElement>(null);

  const isEditMode = !!snippetToEdit;
  const createMutation = useCreateSnippet();
  const updateMutation = useUpdateSnippet();

  const resetForm = () => {
    setTitle("");
    setContent("");
    setTags("");
    setType("note");
    createMutation.reset();
    updateMutation.reset();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      title,
      content,
      tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
      type,
    };
    if (isEditMode && snippetToEdit) {
      updateMutation.mutate(
        { id: snippetToEdit._id, input: payload },
        { onSuccess: () => { resetForm(); onEditComplete?.(); } }
      );
    } else {
      createMutation.mutate(payload, { onSuccess: resetForm });
    }
  };

  return {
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
    isPending: createMutation.isPending || updateMutation.isPending,
    isSuccess: createMutation.isSuccess || updateMutation.isSuccess,
    isError: createMutation.isError || updateMutation.isError,
    resetForm,
    handleSubmit,
  };
}
