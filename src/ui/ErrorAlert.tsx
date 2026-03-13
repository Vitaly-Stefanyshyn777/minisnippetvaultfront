interface ErrorAlertProps {
  error: unknown;
  fallbackMessage?: string;
  className?: string;
}

export default function ErrorAlert({
  error,
  fallbackMessage = "Something went wrong.",
  className = "",
}: ErrorAlertProps) {
  const message =
    error instanceof Error ? error.message : fallbackMessage;

  return (
    <div
      className={`rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-300 ${className}`}
    >
      {message}
    </div>
  );
}
