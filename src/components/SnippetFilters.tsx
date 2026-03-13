"use client";

import InputField from "@/ui/InputField";

const SearchIcon = () => (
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
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </svg>
);

interface SnippetFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  selectedTags: string[];
  onTagToggle: (tag: string) => void;
  onClearFilters?: () => void;
  availableTags: string[];
}

const SnippetFilters = ({
  search,
  onSearchChange,
  selectedTags,
  onTagToggle,
  onClearFilters,
  availableTags,
}: SnippetFiltersProps) => {
  const hasActiveFilters = search.trim() !== "" || selectedTags.length > 0;

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex-1 sm:max-w-sm">
        <InputField
          type="search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by title or content..."
          icon={<SearchIcon />}
          aria-label="Search snippets"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {availableTags.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium text-stone-600 dark:text-stone-400">
              Tags:
            </span>
            <div className="flex flex-wrap gap-2">
              {availableTags.map((tag) => {
                const isSelected = selectedTags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => onTagToggle(tag)}
                    className={`rounded-full px-3 py-1 text-sm font-medium transition ${
                      isSelected
                        ? "bg-stone-800 text-white dark:bg-stone-100 dark:text-stone-900"
                        : "bg-stone-100 text-stone-700 hover:bg-stone-200 dark:bg-stone-700/50 dark:text-stone-300 dark:hover:bg-stone-600/50"
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>
        )}
        {hasActiveFilters && onClearFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="text-sm font-medium text-stone-600 underline-offset-2 hover:underline dark:text-stone-400"
          >
            Clear filters
          </button>
        )}
      </div>
    </div>
  );
};

export default SnippetFilters;
