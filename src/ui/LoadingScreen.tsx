import LoadingSpinner from "./LoadingSpinner";

interface LoadingScreenProps {
  message?: string;
}

export default function LoadingScreen({ message }: LoadingScreenProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-stone-50 dark:bg-stone-950">
      <LoadingSpinner message={message} size="md" />
    </div>
  );
}
