
"use client";

import {
  ComponentType,
  useCallback,
  useEffect,
  useState,
} from "react";

import { useRouter } from "next/navigation";
import axios from "axios";

import apiClient from "../interceptor/axiosInstance";
import AuthLoading from "../component/AuthLoading";
import AuthError from "../component/AuthError";

const TOKEN_STORAGE_KEY = "token";

type AuthStatus = "checking" | "authenticated" | "error";

export default function withAuth<P extends object>(
  WrappedComponent: ComponentType<P>
) {
  function ProtectedComponent(props: P) {
    const router = useRouter();

    const [status, setStatus] = useState<AuthStatus>("checking");
    const [retryCount, setRetryCount] = useState(0);

    const retry = useCallback(() => {
      setStatus("checking");
      setRetryCount((count) => count + 1);
    }, []);

    useEffect(() => {
      let cancelled = false;

      const controller = new AbortController();

      const verifyAuthentication = async () => {
        const token = localStorage.getItem(TOKEN_STORAGE_KEY);

        if (!token) {
          router.replace("/login");
          return;
        }

        try {
          await apiClient.get("/api/v1/user/checkHealth", {
            signal: controller.signal,
          });

          if (!cancelled) {
            setStatus("authenticated");
          }
        } catch (error: unknown) {
          if (cancelled || axios.isCancel(error)) {
            return;
          }

          if (
            axios.isAxiosError(error) &&
            error.response?.status === 401
          ) {
            localStorage.removeItem(TOKEN_STORAGE_KEY);
            router.replace("/login");
            return;
          }

          if (!cancelled) {
            setStatus("error");
          }
        }
      };

      verifyAuthentication();

      return () => {
        cancelled = true;
        controller.abort();
      };
    }, [router, retryCount]);

    if (status === "checking") {
      return <AuthLoading />;
    }

    if (status === "error") {
      return (
        <AuthError
          onRetry={retry}
        />
      );
    }

    return <WrappedComponent {...props} />;
  }

  ProtectedComponent.displayName = `withAuth(${
    WrappedComponent.displayName ||
    WrappedComponent.name ||
    "Component"
  })`;

  return ProtectedComponent;
}
