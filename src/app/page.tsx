import SnippetForm from "@/components/SnippetForm";
import SnippetSection from "@/components/SnippetSection";

export default function Page() {
  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-stone-900 dark:text-stone-50">
            Snippet Vault
          </h1>
          <p className="mt-1 text-stone-600 dark:text-stone-400">
            Store and manage your code snippets, notes, and links.
          </p>
        </header>

        <div className="mb-10">
          <SnippetForm />
        </div>

        <SnippetSection />
      </div>
    </div>
  );
}
