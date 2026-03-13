import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-stone-50 px-4 dark:bg-stone-950">
      <div className="text-center">
        <p className="text-6xl font-bold text-stone-300 dark:text-stone-600">
          404
        </p>
        <h1 className="mt-4 text-2xl font-semibold text-stone-800 dark:text-stone-100">
          Page not found
        </h1>
        <p className="mt-2 text-stone-600 dark:text-stone-400">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          href="/"
          className="mt-8 inline-block rounded-lg bg-stone-800 px-6 py-3 text-sm font-medium text-white transition hover:bg-stone-700 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-stone-200"
        >
          Back to Snippet Vault
        </Link>
      </div>
    </div>
  );
}
