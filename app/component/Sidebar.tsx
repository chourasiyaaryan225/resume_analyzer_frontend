"use client";

import { Upload, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import ChatHistory from "./AnalysisHistoryList";

interface ChatSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onToggle: () => void;
  onNewAnalysis: () => void;
  selectedHistoryId: number | null;
  onSelectHistory: (id: number) => void;
  historyRefreshKey: number;
}

export default function ChatSidebar({
  isOpen,
  onClose,
  onToggle,
  onNewAnalysis,
  selectedHistoryId,
  onSelectHistory,
  historyRefreshKey
}: ChatSidebarProps) {
  const handleNewAnalysis = () => {
    onNewAnalysis();
    onClose();
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <button
          type="button"
          aria-label="Close sidebar overlay"
          onClick={onClose}
          className="absolute inset-0 z-40 bg-black/30 lg:hidden"
        />
      )}

      <aside
        className={`
          absolute inset-y-0 left-0 z-50
          flex h-full w-[280px] shrink-0 flex-col
          overflow-hidden border-r border-border bg-white
          shadow-lg transition-transform duration-200
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          lg:static lg:translate-x-0 lg:shadow-none
        `}
      >
        {/* Collapse control */}
        <div className="flex shrink-0 justify-end px-3 pt-3">
          <button
            type="button"
            onClick={onToggle}
            aria-label="Collapse sidebar"
            className="lg:hidden rounded-lg p-2 text-text-secondary transition-colors hover:bg-surface"
          >
            <PanelLeftClose size={20} />
          </button>
        </div>

        {/* Upload button */}
        <div className="shrink-0 px-3 pb-3">
          <button
            type="button"
            onClick={handleNewAnalysis}
            className="flex cursor-pointer w-full items-center justify-center gap-2 rounded-lg bg-primary px-3 py-3 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
          >
            <Upload size={18} />
            <span>Upload New Resume</span>
          </button>
        </div>

        {/* History list */}
        <div className="min-h-0 flex-1 overflow-y-auto px-3 pb-3">
          <ChatHistory
            selectedHistoryId={selectedHistoryId}
            onSelectHistory={onSelectHistory}
            refreshKey={historyRefreshKey}
          />
        </div>
      </aside>

      {/* Mobile open control */}
      {!isOpen && (
        <button
          type="button"
          onClick={onToggle}
          aria-label="Open sidebar"
          className="absolute left-3 top-3 z-30 rounded-lg border border-border bg-white p-2 text-text-primary shadow-sm hover:bg-surface lg:hidden"
        >
          <PanelLeftOpen size={20} />
        </button>
      )}
    </>
  );
}