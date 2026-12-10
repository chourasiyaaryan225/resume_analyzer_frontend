"use client";

import NewAnalysis from "./NewAnalysis";
import ExistingAnalysis from "./ExistingAnalysis";
import { AnalysisResult, WorkspaceView } from "../types";
import { NewAnalysisProps } from "../types";
import AuthLoading from "./AuthLoading";
import Error from "./Error";

interface WorkspaceProps {
  activeView: WorkspaceView;
  analysisData: AnalysisResult | null;
  isLoading: boolean;
  onSubmit: NewAnalysisProps["onSubmit"];
}

export default function Workspace({
  activeView,
  analysisData,
  isLoading,
  onSubmit,
}: WorkspaceProps) {
  return (
    <main className="min-w-0 min-h-0 flex-1 overflow-y-auto bg-background ">
      {activeView === "new" ? (
        <NewAnalysis onSubmit={onSubmit} />
      ) : isLoading ? (
        <div className="flex min-h-full items-center justify-center">
          <AuthLoading message="Loading you analysis..."/>
        </div>
      ) : analysisData ? (
        <ExistingAnalysis analysisData={analysisData} />
      ) : (
        <div className="flex min-h-full items-center justify-center p-6">
          <div className="text-center">
              <Error message="Unable to load your analysis. Please try again." />
          </div>
        </div>
      )}
    </main>
  );
}