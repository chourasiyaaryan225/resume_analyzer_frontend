
"use client";

interface AuthErrorProps {
  onRetry: () => void;
  isRetrying?: boolean;
}

export default function AuthError({
  onRetry,
  isRetrying = false,
}: AuthErrorProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-8">
      <div className="w-full max-w-md text-center">

        {/* Simple SVG icon */}
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent-coral-soft">
          <svg
            width="30"
            height="30"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--accent-coral)"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 8V12" />
            <path d="M12 16H12.01" />
          </svg>
        </div>

        <h1 className="mt-5 text-xl font-bold text-text-primary sm:text-2xl">
          Something went wrong!
        </h1>

        <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-text-secondary">
            We&apos;re having trouble connecting right now. Please check your
            internet connection and try again in a moment.
        </p>

        <button
          type="button"
          onClick={onRetry}
          disabled={isRetrying}
          className="mt-6 inline-flex cursor-pointer min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <svg
            className={isRetrying ? "animate-spin" : ""}
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20 7v5h-5" />
            <path d="M4 17v-5h5" />
            <path d="M5.6 9a7 7 0 0 1 11.6-2L20 12" />
            <path d="M4 12l2.8 5a7 7 0 0 0 11.6-2" />
          </svg>

          {isRetrying ? "Retrying..." : "Try Again"}
        </button>

      </div>
    </div>
  );
}
