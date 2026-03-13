import { useState, useEffect, useMemo } from "react";
import { useSnippets } from "@/hooks/useSnippets";
import { useSnippetTags } from "@/hooks/useSnippetTags";
import { useDeleteSnippet } from "@/hooks/useDeleteSnippet";
import { filterSnippetsBySearch } from "@/utils/filterSnippets";
import type { Snippet } from "@/types/snippet";

const PAGE_SIZE = 12;
const SEARCH_DEBOUNCE_MS = 300;
const CLIENT_SEARCH_THRESHOLD = 3;

export function useHomePage() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [search]);

  const useClientSideSearch =
    debouncedSearch.length > 0 &&
    debouncedSearch.length < CLIENT_SEARCH_THRESHOLD;

  const { data, isLoading, isError, error } = useSnippets({
    page: useClientSideSearch ? 1 : page,
    limit: useClientSideSearch ? 50 : PAGE_SIZE,
    q: useClientSideSearch ? undefined : debouncedSearch || undefined,
    tag: selectedTags.length > 0 ? selectedTags : undefined,
  });

  const { data: availableTags = [] } = useSnippetTags();
  const deleteMutation = useDeleteSnippet();

  const rawSnippets = data?.data ?? [];
  const filteredByClient = useMemo(
    () =>
      useClientSideSearch
        ? filterSnippetsBySearch(rawSnippets, debouncedSearch)
        : rawSnippets,
    [rawSnippets, debouncedSearch, useClientSideSearch]
  );

  const totalFiltered = useClientSideSearch
    ? filteredByClient.length
    : (data?.total ?? 0);
  const paginatedSnippets = useClientSideSearch
    ? filteredByClient.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
    : filteredByClient;
  const currentPage = data?.page ?? 1;

  const handleTagToggle = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
    setPage(1);
  };

  const handleClearFilters = () => {
    setSearch("");
    setDebouncedSearch("");
    setSelectedTags([]);
    setPage(1);
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleDelete = (snippet: Snippet) => {
    if (window.confirm(`Delete "${snippet.title}"?`)) {
      deleteMutation.mutate(snippet._id);
    }
  };

  return {
    search,
    onSearchChange: setSearch,
    selectedTags,
    availableTags,
    paginatedSnippets,
    totalFiltered,
    currentPage,
    limit: PAGE_SIZE,
    useClientSideSearch,
    page,
    isLoading,
    isError,
    error,
    hasActiveFilters: !!(debouncedSearch || selectedTags.length > 0),
    onTagToggle: handleTagToggle,
    onClearFilters: handleClearFilters,
    onPageChange: handlePageChange,
    onDelete: handleDelete,
  };
}
