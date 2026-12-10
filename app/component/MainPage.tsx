
"use client";

import { useState } from "react";
import axios from "axios";

import Header from "./Header";
import withAuth from "../hoc/authHoc";
import ChatSidebar from "./Sidebar";
import Workspace from "./WorkSpace";
import ProfilePopup from "./ProfilePopup";

import apiClient from "../interceptor/axiosInstance"; // Update path to your Axios instance
import { AnalysisResult, WorkspaceView } from "../types";

function MainPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [historyRefreshKey, setHistoryRefreshKey] = useState(0);
  // Workspace states
  const [activeView, setActiveView] = useState<WorkspaceView>("new");
  const [selectedHistoryId, setSelectedHistoryId] = useState<number | null>(null);
  const [analysisData, setAnalysisData] = useState<AnalysisResult | null>(null);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleNewAnalysis = () => {
    setActiveView("new");
    setSelectedHistoryId(null);
    setAnalysisData(null);
  };
const handleSelectHistory = async (id: number) => {
  setSelectedHistoryId(id);
  setActiveView("existing");
  setAnalysisData(null);
  setAnalysisError(null);
  setIsLoading(true);
  setIsSidebarOpen(false);

  try {
    const response = await apiClient.get(`/history/${id}`);

    const result = response.data.data;

    const normalizedResult: AnalysisResult = {
      id: Number(result.id),
      atsScore: Number(result.analysisData.atsScore),
      historyTitle: result.analysisData.history_title ?? "",
      jobDescription: result.analysisData.job_description ?? "",
      resumeTitle: result.analysisData.resume_title ?? "",
      analysisHtml: result.analysisData.analysis_data ?? "",
    };

    setAnalysisData(normalizedResult);
  } catch (error) {
    const message = axios.isAxiosError(error)
      ? error.response?.data?.detail ||
        "Unable to load this analysis."
      : "Something went wrong while loading the analysis.";

    setAnalysisError(message);
  } finally {
    setIsLoading(false);
  }
};

  const handleAnalysisSubmit = async (
    file: File,
    jobDescription: string
  ) => {
    try {
      const formData = new FormData();
      formData.append("resume", file);
      formData.append("job_description", jobDescription);

      const response = await apiClient.post(
        "user/uploadResume",
        formData,
        {
          headers: {
            "Content-Type": undefined,
          },
        }
      );

      const result = response.data?.data;

      if (!result) {
        throw new Error("The server returned an invalid analysis response.");
      }

      const normalizedResult: AnalysisResult = {
        id: Number(result.id),
        atsScore: Number(result.atsScore),
        historyTitle: result.history_title ?? "",
        jobDescription: result.job_description ?? jobDescription,
        resumeTitle: result.resume_title ?? file.name,
        analysisHtml: result.analysis_data ?? "",
      };

      if (!Number.isFinite(normalizedResult.id)) {
        throw new Error("The server did not return a valid analysis ID.");
      }

      setAnalysisData(normalizedResult);
      setSelectedHistoryId(normalizedResult.id);
      setActiveView("existing");
      setHistoryRefreshKey((prev) => prev + 1);

    } catch (error: unknown) {
      let message = "Unable to analyze your resume. Please try again.";

      if (axios.isAxiosError(error)) {
        message =
          error.response?.data?.detail ||
          error.message ||
          message;
      } else if (error instanceof Error) {
        message = error.message;
      }
      throw new Error(message);
    }
  };

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-background">
      <header className="shrink-0">
        <Header
          isLoggedIn={true}
          onProfileClick={() => setIsProfileOpen(true)}
        />
      </header>

      {isProfileOpen && (
        <ProfilePopup onClose={() => setIsProfileOpen(false)} />
      )}

      <div className="relative flex min-h-0 flex-1 overflow-hidden">
        <ChatSidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          onNewAnalysis={handleNewAnalysis}
          selectedHistoryId={selectedHistoryId}
          onSelectHistory={handleSelectHistory}
          onToggle={() => setIsSidebarOpen((prev) => !prev)}
          historyRefreshKey={historyRefreshKey}
        />

        <Workspace
          activeView={activeView}
          analysisData={analysisData}
          isLoading={isLoading}
          onSubmit={handleAnalysisSubmit}
        />
      </div>
    </div>
  );
}

export default withAuth(MainPage);
