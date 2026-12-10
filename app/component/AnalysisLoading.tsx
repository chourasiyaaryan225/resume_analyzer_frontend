
"use client";

import { useEffect, useState } from "react";
import {
  FileText,
  ScanSearch,
  BrainCircuit,
  ClipboardCheck,
  LoaderCircle,
} from "lucide-react";

const loadingStages = [
  {
    title: "Uploading your resume",
    description: "Preparing your document.",
    icon: FileText,
  },
  {
    title: "Extracting resume information",
    description: "Identifying skills and experience.",
    icon: ScanSearch,
  },
  {
    title: "Analysing job requirements",
    description: "Matching your profile with the role.",
    icon: BrainCircuit,
  },
  {
    title: "Evaluating your profile",
    description: "Reviewing strengths and skill gaps.",
    icon: ClipboardCheck,
  },
  {
    title: "Generating your report",
    description: "Preparing your ATS score and recommendations.",
    icon: FileText,
  },
];

const progressWidths = ["15%", "35%", "55%", "75%", "90%"];

export default function AnalysisLoading() {
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveStage((current) =>
        Math.min(current + 1, loadingStages.length - 1)
      );
    }, 3000);

    return () => window.clearInterval(interval);
  }, []);

  const currentStage = loadingStages[activeStage];
  const StageIcon = currentStage.icon;

  return (
    <div className="flex flex-none flex-col items-center justify-center py-5 sm:py-6 lg:min-h-0 lg:flex-1 lg:py-0">
      <div className="w-full max-w-md text-center">

        {/* Animated Icon */}
        <div className="relative mx-auto mb-4 flex h-14 w-14 items-center justify-center">
          <div className="absolute inset-0 rounded-xl bg-secondary animate-pulse" />

          <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-primary/20 bg-white text-primary">
            <StageIcon key={activeStage} size={23} className="animate-pulse" />
          </div>

          <div className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-background bg-primary text-white">
            <LoaderCircle size={12} className="animate-spin" />
          </div>
        </div>

        {/* Loading Text */}
        <p className="text-xs font-medium text-primary">
          Working on your resume
        </p>

        <h2
          key={currentStage.title}
          className="mt-1.5 text-lg font-semibold text-text-primary sm:text-xl"
        >
          {currentStage.title}
        </h2>

        <p className="mt-1 text-sm text-text-secondary">
          {currentStage.description}
        </p>

        {/* Progress Bar */}
        <div className="mx-auto mt-5 h-1 w-full max-w-xs overflow-hidden rounded-full bg-surface">
          <div
            className="h-full rounded-full bg-primary transition-all duration-700"
            style={{ width: progressWidths[activeStage] }}
          />
        </div>

        {/* Stage Indicators */}
        <div className="mt-3 flex items-center justify-center gap-1.5">
          {loadingStages.map((stage, index) => (
            <span
              key={stage.title}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === activeStage
                  ? "w-5 bg-primary"
                  : index < activeStage
                    ? "w-1.5 bg-primary/50"
                    : "w-1.5 bg-border"
              }`}
            />
          ))}
        </div>

        <p className="mt-3 text-xs text-text-secondary">
          Please keep this page open while analysis is running.
        </p>
      </div>
    </div>
  );
}
