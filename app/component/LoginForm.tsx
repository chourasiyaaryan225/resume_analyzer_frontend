"use client";

import Link from "next/link";
import { ArrowLeft, Eye, EyeOff, LoaderCircle } from "lucide-react";
import { FormEvent, useState } from "react";
import axios from "axios";
import apiClient, { storeAuthToken } from "../interceptor/axiosInstance";
import PopupDialog, { PopupVariant } from "./PopupDialog";
import { useRouter } from "next/navigation";

type LoginValues = {
  email: string;
  password: string;
};

type LoginErrors = Partial<Record<keyof LoginValues, string>>;

export default function LoginForm() {
  const router = useRouter();
  const [values, setValues] = useState<LoginValues>({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState<LoginErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [popup, setPopup] = useState<{
    open: boolean;
    variant: PopupVariant;
    title: string;
    message: string;
  }>({
    open: false,
    variant: "error",
    title: "",
    message: "",
  });

  const validate = (fieldValues: LoginValues) => {
    const nextErrors: LoginErrors = {};

    if (!fieldValues.email.trim()) {
      nextErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fieldValues.email)) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (!fieldValues.password) {
      nextErrors.password = "Password is required.";
    } else if (fieldValues.password.length < 8) {
      nextErrors.password = "Password must be at least 8 characters.";
    }

    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPopup((current) => ({ ...current, open: false }));

    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);

    try {
      const response = await apiClient.post("/api/v1/auth/login", {
          email: values.email,
          password: values.password,
        });

      storeAuthToken(response?.data);
      setValues({ email: "", password: "" });
      router.push("/analyze");
      
    } catch (error) {
      let apiMessage = "Unable to log in right now. Please try again.";
      let apiTitle = "Login Failed";

      if (axios.isAxiosError(error)) {
        apiMessage =
          error.response?.data?.detail ||
          error.response?.data?.error ||
          error.message;

        apiTitle = error.response?.data?.title || apiTitle;
      } else if (error instanceof Error) {
        apiMessage = error.message;
      }

      setPopup({
        open: true,
        variant: "error",
        title: apiTitle,
        message: apiMessage,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="relative flex min-h-[100dvh] items-center justify-center overflow-x-hidden bg-background px-4 py-20 sm:px-6 sm:py-24 lg:py-16">
      <Link
        href="/"
        className="absolute left-4 top-4 inline-flex min-h-11 items-center gap-2 rounded-xl px-3 py-2 text-sm font-bold text-text-primary transition-colors hover:bg-secondary hover:text-primary sm:left-6 sm:top-6 lg:left-8 lg:top-8"
      >
        <ArrowLeft size={18} />
        Back to home
      </Link>
      <div className="w-full max-w-md sm:max-w-lg lg:max-w-md">
        <section className="rounded-2xl border border-border bg-white p-5 shadow-lg sm:rounded-3xl sm:p-8">
          <h1 className="text-2xl font-extrabold tracking-tight text-text-primary sm:text-3xl">
            Welcome back
          </h1>
          <p className="mt-2 text-base text-text-secondary">
            Log in to continue your resume analysis.
          </p>

          <form className="mt-7 space-y-5" onSubmit={handleSubmit} noValidate>
            <div>
              <label htmlFor="login-email" className="mb-2 block text-sm font-bold text-text-primary">
                Email address
              </label>
              <input
                id="login-email"
                name="email"
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={(event) => {
                  setValues((current) => ({ ...current, email: event.target.value }));
                  if (errors.email) setErrors((current) => ({ ...current, email: undefined }));
                }}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "login-email-error" : undefined}
                className={`h-12 w-full rounded-xl border bg-background px-4 text-base text-text-primary outline-none transition focus:ring-2 focus:ring-primary/20 ${
                  errors.email ? "border-accent-coral" : "border-border focus:border-primary"
                }`}
                placeholder="you@example.com"
              />
              {errors.email && (
                <p id="login-email-error" className="mt-2 text-sm font-semibold text-accent-coral">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="login-password" className="mb-2 block text-sm font-bold text-text-primary">
                Password
              </label>
              <div className="relative">
                <input
                  id="login-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={values.password}
                  onChange={(event) => {
                    setValues((current) => ({ ...current, password: event.target.value }));
                    if (errors.password) setErrors((current) => ({ ...current, password: undefined }));
                  }}
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={errors.password ? "login-password-error" : undefined}
                  className={`h-12 w-full rounded-xl border bg-background px-4 pr-12 text-base text-text-primary outline-none transition focus:ring-2 focus:ring-primary/20 ${
                    errors.password ? "border-accent-coral" : "border-border focus:border-primary"
                  }`}
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((current) => !current)}
                  className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-text-secondary transition-colors hover:bg-secondary hover:text-primary"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              {errors.password && (
                <p id="login-password-error" className="mt-2 text-sm font-semibold text-accent-coral">
                  {errors.password}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary text-base font-bold text-white shadow-sm transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting && <LoaderCircle className="animate-spin" size={19} />}
              {isSubmitting ? "Logging in..." : "Log in"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-text-secondary">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="font-bold text-primary hover:text-primary-hover">
              Create one
            </Link>
          </p>
        </section>
      </div>
      <PopupDialog
        open={popup.open}
        variant={popup.variant}
        title={popup.title}
        message={popup.message}
        cancelText="Close"
        confirmText={popup.variant === "success" ? "Continue" : "Try again"}
        onClose={() => setPopup((current) => ({ ...current, open: false }))}
      />
    </main>
  );
}
