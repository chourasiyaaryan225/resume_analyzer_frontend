
"use client";

import { useCallback, useEffect, useState } from "react";
import { MessageSquare, Loader2, RefreshCw } from "lucide-react";
import axios from "axios";
import apiClient from "../interceptor/axiosInstance";

export interface HistoryItem {
  id: number;
  historyTitle: string;
  createdAt: string;
}

interface HistoryPage {
  content: HistoryItem[];
  empty: boolean;
  first: boolean;
  last: boolean;
  number: number;
  totalPages: number;
  totalElements: number;
}

interface HistoryApiResponse {
  status: string;
  message: string;
  data: HistoryPage;
}

interface ChatHistoryProps {
  selectedHistoryId: number | null;
  onSelectHistory: (id: number) => void;
  onError?: (message: string) => void;
  refreshKey: number;
}

export default function AnalysisHistoryList({
  selectedHistoryId,
  onSelectHistory,
  onError,
  refreshKey
}: ChatHistoryProps) {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [page, setPage] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchHistory = useCallback(
    async (pageNumber: number, append: boolean) => {
      if (append) {
        setIsLoadingMore(true);
      } else {
        setIsLoading(true);
      }

      setError(null);

      try {
        const response = await apiClient.get<HistoryApiResponse>(
          "history",
          {
            params: { page: pageNumber },
          }
        );

        const result = response.data.data;

        setHistory((previous) => {
          if (!append) {
            return result.content;
          }

          // Prevent duplicate records when appending pages.
          const existingIds = new Set(previous.map((item) => item.id));

          return [
            ...previous,
            ...result.content.filter(
              (item) => !existingIds.has(item.id)
            ),
          ];
        });

        setPage(result.number);
        setHasMore(!result.last);
      } catch (err: unknown) {
        let message = "Unable to load your history. Please try again.";

        if (axios.isAxiosError(err)) {
          message =
            err.response?.data?.detail ||
            err.response?.data?.message ||
            message;
        }

        setError(message);
        onError?.(message);
      } finally {
        setIsLoading(false);
        setIsLoadingMore(false);
      }
    },
    [onError]
  );

    useEffect(() => {
    fetchHistory(0, false);
    }, [fetchHistory, refreshKey]);

  const handleShowMore = () => {
    if (isLoadingMore || !hasMore) return;

    fetchHistory(page + 1, true);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="h-5 w-5 animate-spin text-primary" />
        <span className="ml-2 text-sm text-text-secondary">
          Loading history...
        </span>
      </div>
    );
  }

  if (error && history.length === 0) {
    return (
      <div className="px-3 py-5 text-center">
        <p className="text-sm text-text-secondary">{error}</p>

        <button
          onClick={() => fetchHistory(0, false)}
          className="mt-3 inline-flex items-center gap-2 text-sm
            font-medium text-primary hover:text-primary-hover"
        >
          <RefreshCw size={15} />
          Try Again
        </button>
      </div>
    );
  }

  if (history.length === 0) {
    return (
      <p className="px-3 py-6 text-center text-sm text-text-secondary">
        No history yet. Your previous analyses will appear here.
      </p>
    );
  }

  return (
    <div className="space-y-1">
      {history.map((item) => (
        <button
          key={item.id}
          onClick={() => onSelectHistory(item.id)}
          title={item.historyTitle}
          className={`flex w-full min-w-0 items-center gap-3
            rounded-lg px-3 py-2.5 text-left text-sm
            transition-colors duration-150 cursor-pointer
            ${
              selectedHistoryId === item.id
                ? "bg-secondary text-primary"
                : "text-text-secondary hover:bg-surface hover:text-text-primary"
            }`}
        >
          <MessageSquare size={17} className="shrink-0" />

          <span className="min-w-0 flex-1 truncate">
            {item.historyTitle}
          </span>
        </button>
      ))}

      {hasMore && (
        <button
          onClick={handleShowMore}
          disabled={isLoadingMore}
          className="flex w-full items-center justify-center gap-2
            rounded-lg px-3 py-3 text-sm font-medium
            text-primary transition-colors hover:bg-secondary
            disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoadingMore ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Loading...
            </>
          ) : (
            "Show more"
          )}
        </button>
      )}

      {error && history.length > 0 && (
        <div className="px-3 py-2">
          <p className="text-xs text-text-secondary">{error}</p>
          <button
            onClick={handleShowMore}
            className="mt-2 text-xs font-medium text-primary hover:underline"
          >
            Try again
          </button>
        </div>
      )}
    </div>
  );
}
