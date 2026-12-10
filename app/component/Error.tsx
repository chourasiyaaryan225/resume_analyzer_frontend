
"use client";

import { AlertCircle } from "lucide-react";

type ErrorMessageProps = {
  heading?: string;
  message: string;
};

export default function ErrorMessage({
  heading = "Something went wrong",
  message,
}: ErrorMessageProps) {
  return (
    <div
      role="alert"
      className="flex min-h-[300px] flex-col items-center justify-center px-4 py-8 text-center"
    >
      {/* Error Icon */}
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl border border-red-200 bg-red-50 text-red-600">
        <AlertCircle size={27} strokeWidth={1.8} />
      </div>

      {/* Error Content */}
      <div className="w-full max-w-md">
        <p className="text-xs font-medium text-red-600">
          Request unsuccessful
        </p>

        <h2 className="mt-1.5 text-lg font-semibold text-text-primary sm:text-xl">
          {heading}
        </h2>

        <p className="mt-2 text-sm leading-6 text-text-secondary break-words">
          {message}
        </p>
      </div>
    </div>
  );
}
