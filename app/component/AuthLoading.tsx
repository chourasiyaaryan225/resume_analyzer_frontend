
"use client";

type AuthLoadingProps = {
  message?: string;
};

function AuthLogo() {
  return (
    <div className="auth-logo">
      <svg
        viewBox="0 0 48 48"
        width="44"
        height="44"
        fill="none"
        aria-label="Resume Analyzer"
      >
        <rect
          x="7"
          y="4"
          width="27"
          height="37"
          rx="5"
          fill="var(--secondary)"
          stroke="var(--primary)"
          strokeWidth="2"
        />

        <path
          d="M14 15H27M14 22H27M14 29H23"
          stroke="var(--primary)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        <circle
          cx="35"
          cy="34"
          r="9"
          fill="var(--background)"
          stroke="var(--primary)"
          strokeWidth="2"
          className="auth-logo-circle"
        />

        <path
          d="M31.5 34L34 36.5L38.5 31.5"
          stroke="var(--primary)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export default function AuthLoading({
  message = "Verifying your session...",
}: AuthLoadingProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-4">
      <AuthLogo />

      <div className="text-center">
        <h2 className="text-lg font-semibold text-text-primary">
          Resume Analyzer
        </h2>

        <p className="mt-1 text-sm text-text-secondary" role="status">
          {message}
        </p>
      </div>

      <div className="h-1 w-32 overflow-hidden rounded-full bg-border">
        <div className="auth-loading-progress h-full w-1/2 rounded-full bg-primary" />
      </div>
    </div>
  );
}
