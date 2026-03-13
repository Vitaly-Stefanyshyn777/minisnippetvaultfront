"use client";

import SnippetFilters from "@/components/SnippetFilters";
import SnippetList from "@/components/SnippetList";
import Pagination from "@/components/Pagination";
import LoadingSpinner from "@/ui/LoadingSpinner";
import ErrorAlert from "@/ui/ErrorAlert";
import { useHomePage } from "@/hooks/useHomePage";

export default function SnippetSection() {
  const {
    search,
    onSearchChange,
    selectedTags,
    onTagToggle,
    onClearFilters,
    availableTags,
    paginatedSnippets,
    totalFiltered,
    currentPage,
    limit,
    useClientSideSearch,
    page,
    isLoading,
    isError,
    error,
    hasActiveFilters,
    onPageChange,
    onDelete,
  } = useHomePage();

  return (
    <section>
      <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-lg font-semibold text-stone-800 dark:text-stone-200">
          Your snippets
        </h2>
        {!isLoading && !isError && (
          <SnippetFilters
            search={search}
            onSearchChange={onSearchChange}
            selectedTags={selectedTags}
            onTagToggle={onTagToggle}
            onClearFilters={onClearFilters}
            availableTags={availableTags}
          />
        )}
      </div>

      {isLoading && (
        <LoadingSpinner message="Loading snippets..." className="py-8" />
      )}

      {isError && (
        <ErrorAlert
          error={error}
          fallbackMessage="Failed to load snippets."
        />
      )}

      {!isLoading && !isError && (
        <>
          <SnippetList
            snippets={paginatedSnippets}
            totalCount={totalFiltered}
            hasActiveFilters={hasActiveFilters}
            onDelete={onDelete}
          />
          {totalFiltered > 0 && (
            <div className="mt-6">
              <Pagination
                page={useClientSideSearch ? page : currentPage}
                limit={limit}
                total={totalFiltered}
                onPageChange={onPageChange}
              />
            </div>
          )}
        </>
      )}
    </section>
  );
}
