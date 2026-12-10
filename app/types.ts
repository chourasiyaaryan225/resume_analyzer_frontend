export type WorkspaceView = "new" | "existing";

export interface AnalysisResult {
  id: number;
  atsScore: number;
  historyTitle: string;
  jobDescription: string;
  resumeTitle: string;
  analysisHtml: string;
}

export interface NewAnalysisProps {
  onSubmit: (file: File, jobDescription: string) => Promise<void>;
}