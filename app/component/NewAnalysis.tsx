
"use client";

import { useRef, useState, type ChangeEvent } from "react";
import PromotionSection from "./PromotionSection";
import AnalysisLoading from "./AnalysisLoading";
import {
  Paperclip,
  X,
  ArrowUp,
  FileText,
  Loader2,
  AlertCircle,
} from "lucide-react";
import type { NewAnalysisProps } from "../types";

const MAX_FILE_SIZE = 1 * 1024 * 1024;
const MAX_DESCRIPTION_LENGTH = 10000;
const MIN_DESCRIPTION_LENGTH = 20;

const ALLOWED_EXTENSIONS = [".pdf", ".doc", ".docx"];

export default function NewAnalysis({ onSubmit }: NewAnalysisProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const validateFile = (selectedFile: File): string | null => {
    const extension = selectedFile.name
      .substring(selectedFile.name.lastIndexOf("."))
      .toLowerCase();

    if (!ALLOWED_EXTENSIONS.includes(extension)) {
      return "Please upload a PDF, DOC, or DOCX file.";
    }

    if (selectedFile.size > MAX_FILE_SIZE) {
      return "Resume size must not exceed 1 MB.";
    }

    if (selectedFile.size === 0) {
      return "The selected file is empty. Please choose another file.";
    }

    return null;
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];

    if (!selectedFile) return;

    const validationError = validateFile(selectedFile);

    if (validationError) {
      setError(validationError);
      setFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    setError("");
    setFile(selectedFile);
  };

  const removeFile = () => {
    setFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleDescriptionChange = (
    event: ChangeEvent<HTMLTextAreaElement>
  ) => {
    setJobDescription(
      event.target.value.slice(0, MAX_DESCRIPTION_LENGTH)
    );

    if (error) setError("");
  };

  const handleSubmit = async () => {
    if (isSubmitting) return;

    setError("");

    if (!file) {
      setError("Attach your resume to continue.");
      return;
    }

    const trimmedDescription = jobDescription.trim();

    if (!trimmedDescription) {
      setError("Please paste the job description.");
      return;
    }

    if (trimmedDescription.length < MIN_DESCRIPTION_LENGTH) {
      setError("Please enter at least 20 characters in the job description.");
      return;
    }

    try {
      setIsSubmitting(true);
      await onSubmit(file, trimmedDescription);
    } catch (err: unknown) {
      let message =
        "We couldn't analyze your resume. Please try again.";

      if (err instanceof Error && err.message) {
        message = err.message;
      }

      if (typeof err === "object" && err !== null && "response" in err) {
        const response = (
          err as {
            response?: { data?: { message?: string } };
          }
        ).response;

        if (response?.data?.message) {
          message = response.data.message;
        }
      }

      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="flex min-h-full flex-col bg-background px-3 py-5 sm:px-6 sm:py-6 lg:h-full lg:min-h-0 lg:overflow-hidden lg:px-8 lg:py-5">

      <div className="flex flex-none flex-col items-center justify-center py-8 sm:py-10 lg:min-h-0 lg:flex-1 lg:py-0">

        {isSubmitting ? <AnalysisLoading /> : <PromotionSection />}
      </div>
      <div className="mx-auto w-full max-w-3xl shrink-0 pb-1">

        {/* Error */}
        {error && (
          <div
            role="alert"
            className="mb-2 flex items-start gap-2 rounded-xl border border-accent-coral/30 bg-accent-coral-soft p-3 text-sm text-accent-coral"
          >
            <AlertCircle size={18} className="mt-0.5 shrink-0" />
            <p>{error}</p>
          </div>
        )}

        <div
          className={`overflow-hidden rounded-2xl border bg-white shadow-sm transition-colors ${
            error
              ? "border-accent-coral/50"
              : "border-border focus-within:border-primary"
          }`}
        >

          {/* Job Description Input */}
          <textarea
            value={jobDescription}
            onChange={handleDescriptionChange}
            disabled={isSubmitting}
            placeholder="Paste the job description here and discover how well your resume matches..."
            maxLength={MAX_DESCRIPTION_LENGTH}
            className="block h-28 max-h-36 min-h-28 w-full resize-none overflow-y-auto bg-transparent px-4 py-3 text-sm leading-6 text-text-primary outline-none placeholder:text-text-secondary/70 disabled:cursor-not-allowed disabled:opacity-60 sm:h-32 sm:max-h-40 sm:px-5 sm:py-4 sm:text-base"
          />

          {/* Selected Resume */}
          {file && (
            <div className="mx-3 mb-2 flex min-w-0 items-center gap-2 rounded-xl border border-border bg-surface px-3 py-2 sm:mx-5">

              <FileText size={18} className="shrink-0 text-primary" />

              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-medium text-text-primary sm:text-sm">
                  {file.name}
                </p>
                <p className="text-xs text-text-secondary">
                  {(file.size / 1024).toFixed(1)} KB
                </p>
              </div>

              <button
                type="button"
                onClick={removeFile}
                disabled={isSubmitting}
                aria-label="Remove attached resume"
                className="rounded-lg p-1.5 text-text-secondary transition hover:bg-border hover:text-text-primary disabled:opacity-50"
              >
                <X size={17} />
              </button>

            </div>
          )}

          {/* Composer Actions */}
          <div className="flex items-center justify-between gap-2 border-t border-border px-3 py-2 sm:px-5 sm:py-3">

            <div className="flex min-w-0 items-center gap-2">

              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleFileChange}
                disabled={isSubmitting}
                className="hidden"
                id="resume-upload"
              />

              <label
                htmlFor="resume-upload"
                className={`flex shrink-0 cursor-pointer items-center gap-2 rounded-lg px-2 py-2 text-sm font-medium text-text-secondary transition hover:bg-surface hover:text-primary ${
                  isSubmitting ? "pointer-events-none opacity-50" : ""
                }`}
              >
                <Paperclip size={19} />
                <span className="hidden sm:inline">
                  {file ? "Change resume" : "Attach resume"}
                </span>
              </label>

              <span className="hidden text-xs text-text-secondary md:inline">
                PDF, DOC, DOCX · Max 1 MB
              </span>

            </div>

            <button
              type="button"
              onClick={handleSubmit}
              disabled={isSubmitting}
              aria-label="Analyze resume"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-white transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60 sm:h-11 sm:w-11"
            >
              {isSubmitting ? (
                <Loader2 size={20} className="animate-spin" />
              ) : (
                <ArrowUp size={21} />
              )}
            </button>

          </div>
        </div>

        {/* Footer Information */}
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 px-1">
          <p className="text-xs text-text-secondary">
            Your resume is processed securely and is not permanently stored.
          </p>

          <p className="shrink-0 text-xs tabular-nums text-text-secondary">
            {jobDescription.length.toLocaleString()} / 10,000
          </p>
        </div>

        {isSubmitting && (
          <p
            role="status"
            className="mt-2 flex items-center justify-center gap-2 text-sm text-primary"
          >
            <Loader2 size={15} className="animate-spin" />
            Analyzing your resume. Please wait...
          </p>
        )}

      </div>
    </section>
  );
}
