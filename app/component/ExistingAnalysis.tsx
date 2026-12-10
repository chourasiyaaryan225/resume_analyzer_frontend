
"use client";

import { ChevronDown, FileText, BriefcaseBusiness } from "lucide-react";
import { AnalysisResult } from "../types";

interface ExistingAnalysisProps {
  analysisData: AnalysisResult;
}

const getScoreCategory = (score: number) => {
  if (score < 40) {
    return {
      label: "Poor Match",
      description:
        "Your resume needs significant improvements to better match the job requirements.",
      color: "text-red-600",
      badge: "bg-red-50 text-red-700 border-red-200",
      progress: "bg-red-500",
    };
  }

  if (score < 60) {
    return {
      label: "Average Match",
      description:
        "Your resume partially matches the requirements. Some important areas need improvement.",
      color: "text-amber-600",
      badge: "bg-amber-50 text-amber-700 border-amber-200",
      progress: "bg-amber-500",
    };
  }

  if (score < 80) {
    return {
      label: "Good Match",
      description:
        "Your resume aligns well with the job requirements, with a few areas that could be improved.",
      color: "text-primary",
      badge: "bg-secondary text-primary border-primary/20",
      progress: "bg-primary",
    };
  }

  return {
    label: "Excellent Match",
    description:
      "Your resume demonstrates strong alignment with the target job requirements.",
    color: "text-green-700",
    badge: "bg-green-50 text-green-700 border-green-200",
    progress: "bg-green-600",
  };
};

export default function ExistingAnalysis({
  analysisData,
}: ExistingAnalysisProps) {
  const score = Math.min(
    100,
    Math.max(0, Number(analysisData.atsScore) || 0)
  );

  const category = getScoreCategory(score);

  return (
    <main className="min-h-full w-full bg-background">
      <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">

        {/* Report Header */}
        <header className="mb-7 border-b border-border pb-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm font-medium text-primary">
              <FileText size={17} />
              <span>Resume Analysis</span>
            </div>

            <span className="inline-flex items-center gap-2 rounded-md bg-secondary px-3 py-1.5 text-xs font-medium text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              Analysis completed
            </span>
          </div>

          <h1 className="max-w-3xl break-words text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
            {analysisData.historyTitle || "Analysis Results"}
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-text-secondary">
            Review your resume compatibility, understand skill gaps,
            and explore recommendations for the target position.
          </p>
        </header>

        {/* ATS Score Overview */}
        <section className="mb-7 rounded-xl border border-border bg-white p-5 sm:p-7">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-[200px_1fr] md:items-center md:gap-10">

            {/* Score */}
            <div className="flex items-center gap-5 md:block">
              <div>
                <p className="text-sm font-medium text-text-secondary">
                  ATS Compatibility
                </p>

                <div className="mt-1 flex items-baseline gap-1">
                  <span className="text-5xl font-semibold tracking-tight tabular-nums text-text-primary sm:text-6xl">
                    {score}
                  </span>
                  <span className="text-base text-text-secondary">
                    /100
                  </span>
                </div>
              </div>

              <span
                className={`inline-flex rounded-md border px-3 py-1.5 text-xs font-medium ${category.badge}`}
              >
                {category.label}
              </span>
            </div>

            {/* Score Explanation */}
            <div className="min-w-0">
              <div className="mb-3 flex items-center justify-between gap-3">
                <h2 className="text-sm font-semibold text-text-primary">
                  Resume and job alignment
                </h2>

                <span className="shrink-0 text-sm font-semibold tabular-nums text-text-primary">
                  {score}%
                </span>
              </div>

              <div
                className="h-2.5 w-full overflow-hidden rounded-full bg-surface"
                role="progressbar"
                aria-label="ATS compatibility score"
                aria-valuenow={score}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className={`h-full rounded-full transition-all duration-500 ${category.progress}`}
                  style={{ width: `${score}%` }}
                />
              </div>

              <p className={`mt-3 text-sm leading-6 ${category.color}`}>
                {category.description}
              </p>

              <p className="mt-2 text-xs leading-5 text-text-secondary">
                This score represents the estimated alignment between
                the information in your resume and the job requirements.
              </p>
            </div>
          </div>
        </section>

        {/* Resume and Job Information */}
        <section className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-2">

          <div className="flex min-w-0 items-start gap-3 rounded-lg border border-border bg-white p-4 sm:p-5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-secondary text-primary">
              <FileText size={18} />
            </div>

            <div className="min-w-0">
              <p className="text-xs font-medium text-text-secondary">
                ANALYZED RESUME
              </p>

              <p className="mt-1 break-words text-sm font-semibold text-text-primary">
                {analysisData.resumeTitle || "Resume"}
              </p>

              <p className="mt-1 text-xs text-text-secondary">
                Resume used for this analysis
              </p>
            </div>
          </div>

          <div className="flex min-w-0 items-start gap-3 rounded-lg border border-border bg-white p-4 sm:p-5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-secondary text-primary">
              <BriefcaseBusiness size={18} />
            </div>

            <div className="min-w-0">
              <p className="text-xs font-medium text-text-secondary">
                TARGET POSITION
              </p>

              <p className="mt-1 text-sm font-semibold text-text-primary">
                Job Description
              </p>

              <p className="mt-1 text-xs text-text-secondary">
                Requirements used for comparison
              </p>
            </div>
          </div>
        </section>

        {/* Detailed Analysis Report */}
        <section className="mb-7 overflow-hidden rounded-xl border border-border bg-white">

          <div className="border-b border-border px-5 py-5 sm:px-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold text-text-primary">
                  Detailed Analysis
                </h2>

                <p className="mt-1 text-sm leading-6 text-text-secondary">
                  A breakdown of your matching skills, experience,
                  missing requirements, and recommendations.
                </p>
              </div>

              <span className="rounded-md border border-border px-3 py-1.5 text-xs font-medium text-text-secondary">
                Analysis Report
              </span>
            </div>
          </div>

          {analysisData.analysisHtml ? (
            <div
              className="analysis-content min-w-0 break-words px-5 py-6 sm:px-7 sm:py-8"
              dangerouslySetInnerHTML={{
                __html: analysisData.analysisHtml,
              }}
            />
          ) : (
            <div className="px-5 py-12 text-center sm:px-7">
              <FileText
                size={28}
                className="mx-auto mb-3 text-text-secondary"
              />
              <p className="text-sm font-medium text-text-primary">
                No detailed analysis available
              </p>
              <p className="mt-1 text-xs text-text-secondary">
                The detailed report could not be loaded.
              </p>
            </div>
          )}
        </section>

        {/* Original Job Description */}
        <section className="overflow-hidden rounded-xl border border-border bg-white">
          <details className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 sm:px-6">
              <div className="min-w-0">
                <h2 className="text-base font-semibold text-text-primary">
                  Original Job Description
                </h2>

                <p className="mt-1 text-sm text-text-secondary">
                  View the job requirements used during this analysis.
                </p>
              </div>

              <ChevronDown
                size={19}
                className="shrink-0 text-text-secondary transition-transform duration-200 group-open:rotate-180"
              />
            </summary>

            <div className="border-t border-border px-5 py-5 sm:px-6">
              <p className="whitespace-pre-wrap break-words text-sm leading-7 text-text-secondary">
                {analysisData.jobDescription ||
                  "No job description available."}
              </p>
            </div>
          </details>
        </section>

        {/* Disclaimer */}
        <footer className="pb-5 pt-5">
          <p className="text-xs leading-5 text-text-secondary">
            ATS scores are estimates based on resume and job description
            alignment. They do not guarantee selection or shortlisting.
          </p>
        </footer>
      </div>
    </main>
  );
}
