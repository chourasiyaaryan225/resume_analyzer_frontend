"use client";

import Link from "next/link";
import { ArrowLeft, Eye, EyeOff, LoaderCircle } from "lucide-react";
import { FormEvent, useState } from "react";
import axios from "axios";
import apiClient, { storeAuthToken } from "../interceptor/axiosInstance";
import PopupDialog, { PopupVariant } from "./PopupDialog";
import { useRouter } from "next/navigation";
type SignupValues = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

type SignupErrors = Partial<Record<keyof SignupValues, string>>;

export default function SignupForm() {
  const router = useRouter();
  const [values, setValues] = useState<SignupValues>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<SignupErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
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

  const validate = (fieldValues: SignupValues) => {
    const nextErrors: SignupErrors = {};

    if (!fieldValues.name.trim()) {
      nextErrors.name = "Name is required.";
    } else if (fieldValues.name.trim().length < 2) {
      nextErrors.name = "Name must be at least 2 characters.";
    }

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

    if (!fieldValues.confirmPassword) {
      nextErrors.confirmPassword = "Please confirm your password.";
    } else if (fieldValues.confirmPassword !== fieldValues.password) {
      nextErrors.confirmPassword = "Passwords do not match.";
    }

    return nextErrors;
  };

  const updateValue = (field: keyof SignupValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPopup((current) => ({ ...current, open: false }));

    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);

    try {
      const response = await apiClient.post("/api/v1/auth/register", {
          name: values.name,
          email: values.email,
          password: values.password,
        });

      storeAuthToken(response.data);
      setValues({ name: "", email: "", password: "", confirmPassword: "" });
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
            Create your account
          </h1>
          <p className="mt-2 text-base text-text-secondary">
            Start improving your resume for every application.
          </p>

          <form className="mt-7 space-y-5" onSubmit={handleSubmit} noValidate>
            {[
              {
                field: "name" as const,
                label: "Name",
                type: "text",
                autocomplete: "name",
                placeholder: "Your full name",
              },
              {
                field: "email" as const,
                label: "Email address",
                type: "email",
                autocomplete: "email",
                placeholder: "you@example.com",
              },
            ].map(({ field, label, type, autocomplete, placeholder }) => (
              <div key={field}>
                <label htmlFor={`signup-${field}`} className="mb-2 block text-sm font-bold text-text-primary">
                  {label}
                </label>
                <input
                  id={`signup-${field}`}
                  name={field}
                  type={type}
                  autoComplete={autocomplete}
                  value={values[field]}
                  onChange={(event) => updateValue(field, event.target.value)}
                  aria-invalid={Boolean(errors[field])}
                  aria-describedby={errors[field] ? `signup-${field}-error` : undefined}
                  className={`h-12 w-full rounded-xl border bg-background px-4 text-base text-text-primary outline-none transition focus:ring-2 focus:ring-primary/20 ${
                    errors[field] ? "border-accent-coral" : "border-border focus:border-primary"
                  }`}
                  placeholder={placeholder}
                />
                {errors[field] && (
                  <p id={`signup-${field}-error`} className="mt-2 text-sm font-semibold text-accent-coral">
                    {errors[field]}
                  </p>
                )}
              </div>
            ))}

            <PasswordField
              id="signup-password"
              label="Password"
              value={values.password}
              showPassword={showPassword}
              onToggle={() => setShowPassword((current) => !current)}
              onChange={(value) => updateValue("password", value)}
              error={errors.password}
              placeholder="Create a password"
              autoComplete="new-password"
            />

            <PasswordField
              id="signup-confirm-password"
              label="Confirm password"
              value={values.confirmPassword}
              showPassword={showConfirmPassword}
              onToggle={() => setShowConfirmPassword((current) => !current)}
              onChange={(value) => updateValue("confirmPassword", value)}
              error={errors.confirmPassword}
              placeholder="Repeat your password"
              autoComplete="new-password"
            />

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary text-base font-bold text-white shadow-sm transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting && <LoaderCircle className="animate-spin" size={19} />}
              {isSubmitting ? "Creating account..." : "Create account"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-text-secondary">
            Already have an account?{" "}
            <Link href="/login" className="font-bold text-primary hover:text-primary-hover">
              Log in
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

type PasswordFieldProps = {
  id: string;
  label: string;
  value: string;
  showPassword: boolean;
  onToggle: () => void;
  onChange: (value: string) => void;
  error?: string;
  placeholder: string;
  autoComplete: string;
};

function PasswordField({
  id,
  label,
  value,
  showPassword,
  onToggle,
  onChange,
  error,
  placeholder,
  autoComplete,
}: PasswordFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-bold text-text-primary">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          name={id.replace("signup-", "")}
          type={showPassword ? "text" : "password"}
          autoComplete={autoComplete}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`h-12 w-full rounded-xl border bg-background px-4 pr-12 text-base text-text-primary outline-none transition focus:ring-2 focus:ring-primary/20 ${
            error ? "border-accent-coral" : "border-border focus:border-primary"
          }`}
          placeholder={placeholder}
        />
        <button
          type="button"
          onClick={onToggle}
          className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-text-secondary transition-colors hover:bg-secondary hover:text-primary"
          aria-label={showPassword ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`}
        >
          {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      </div>
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm font-semibold text-accent-coral">
          {error}
        </p>
      )}
    </div>
  );
}
