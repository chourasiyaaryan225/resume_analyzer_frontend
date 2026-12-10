
"use client";

import axios from "axios";
import {
  LoaderCircle,
  LogOut,
  Mail,
  UserRound,
  X,
  RefreshCw,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import apiClient from "../interceptor/axiosInstance";

type Profile = {
  name: string;
  email: string;
};

type ProfilePopupProps = {
  onClose: () => void;
};

export default function ProfilePopup({ onClose }: ProfilePopupProps) {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [logoutError, setLogoutError] = useState<string | null>(null);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let cancelled = false;

    const fetchProfile = async () => {
      setIsLoading(true);
      setLoadError(null);

      try {
        const response = await apiClient.get<{
          data?: { name?: unknown; email?: unknown };
        }>("user/me", { signal: controller.signal });

        const data = response.data?.data;

        if (
          !data ||
          typeof data.name !== "string" ||
          typeof data.email !== "string"
        ) {
          throw new Error("The server returned an invalid profile response.");
        }

        if (!cancelled) {
          setProfile({ name: data.name, email: data.email });
        }
      } catch (error: unknown) {
        if (cancelled || axios.isCancel(error)) return;

        const serverMessage = axios.isAxiosError(error)
          ? error.response?.data?.message || error.response?.data?.detail
          : null;

        const message =
          typeof serverMessage === "string"
            ? serverMessage
            : error instanceof Error
              ? error.message
              : "Unable to load your profile. Please try again.";

        setLoadError(message);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };

    fetchProfile();

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [retryCount]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const handleLogout = () => {
    setLogoutError(null);
    setIsLoggingOut(true);

    try {
      window.localStorage.removeItem("token");
      router.replace("/login");
    } catch (error: unknown) {
      setLogoutError(
        error instanceof Error
          ? `Unable to log out: ${error.message}`
          : "Unable to log out. Please try again."
      );
      setIsLoggingOut(false);
    }
  };

  const initials = profile?.name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");


return (
  <div
    className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#172B4D]/35 px-3 py-4 backdrop-blur-[3px] sm:px-6 sm:py-6"
    role="presentation"
    onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}
  >
    <section
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-popup-title"
      className="my-auto flex max-h-[calc(100dvh-2rem)] w-full max-w-[420px] flex-col overflow-hidden rounded-xl border border-border bg-white shadow-[0_20px_70px_-20px_rgba(23,43,77,0.3)] sm:max-h-[calc(100dvh-3rem)] sm:rounded-2xl"
    >
      {/* Header */}
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-border px-4 py-4 sm:px-6 sm:py-5">
        <div className="min-w-0">
          <h2
            id="profile-popup-title"
            className="text-lg font-semibold tracking-tight text-text-primary sm:text-xl"
          >
            Account
          </h2>
          <p className="mt-0.5 text-xs text-text-secondary sm:text-sm">
            Manage your account details
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close profile"
          className="flex h-9 w-9 cursor-pointer shrink-0 items-center justify-center rounded-lg text-text-secondary transition hover:bg-surface hover:text-text-primary"
        >
          <X size={18} strokeWidth={1.8} />
        </button>
      </div>

      {/* Content */}
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-5 sm:px-6 sm:py-6">
        {isLoading ? (
          <div
            className="flex min-h-40 flex-col items-center justify-center gap-3"
            role="status"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-primary">
              <LoaderCircle size={23} className="animate-spin" />
            </div>
            <p className="text-sm text-text-secondary">
              Loading account details...
            </p>
          </div>
        ) : loadError ? (
          <div
            className="flex min-h-40 flex-col items-center justify-center text-center"
            role="alert"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-coral-soft text-accent-coral">
              <UserRound size={22} />
            </div>

            <h3 className="mt-3 text-sm font-semibold text-text-primary">
              Couldn't load your profile
            </h3>

            <p className="mt-1 max-w-xs break-words text-sm leading-5 text-text-secondary">
              {loadError}
            </p>

            <button
              type="button"
              onClick={() => setRetryCount((count) => count + 1)}
              className="mt-4 inline-flex items-center gap-2 rounded-lg border border-border px-3.5 py-2 text-sm font-medium text-text-primary transition hover:border-primary/40 hover:bg-secondary hover:text-primary"
            >
              <RefreshCw size={15} />
              Try again
            </button>
          </div>
        ) : profile ? (
          <div>

            {/* Profile identity */}
            <div className="flex flex-col items-center justify-center pb-6 text-center sm:pb-7">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-secondary text-lg font-semibold text-primary sm:h-16 sm:w-16 sm:text-xl">
                {initials || <UserRound size={25} />}
              </div>
            </div>

            {/* Account details */}
            <div className="space-y-2">
              <div className="flex min-w-0 items-center gap-3 rounded-xl border border-border bg-background p-3 sm:p-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-text-secondary">
                  <UserRound size={18} strokeWidth={1.8} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs text-text-secondary">Full name</p>
                  <p className="mt-0.5 break-words text-sm font-medium text-text-primary">
                    {profile.name}
                  </p>
                </div>
              </div>

              <div className="flex min-w-0 items-center gap-3 rounded-xl border border-border bg-background p-3 sm:p-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-text-secondary">
                  <Mail size={18} strokeWidth={1.8} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs text-text-secondary">Email address</p>
                  <p className="mt-0.5 break-all text-sm font-medium text-text-primary">
                    {profile.email}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : null}

        {logoutError && (
          <p
            className="mt-4 break-words rounded-lg border border-accent-coral/30 bg-accent-coral-soft px-3 py-2.5 text-sm text-accent-coral"
            role="alert"
          >
            {logoutError}
          </p>
        )}
      </div>

      {/* Logout */}
      <div className="shrink-0 border-t border-border px-4 py-4 sm:px-6 sm:py-5">
        <button
          type="button"
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-border bg-primary text-sm font-semibold text-white transition-all duration-200 hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoggingOut ? (
            <LoaderCircle size={18} className="animate-spin" />
          ) : (
            <LogOut size={18} />
          )}
          {isLoggingOut ? "Logging out..." : "Log out"}
        </button>
      </div>
    </section>
  </div>
);

}
