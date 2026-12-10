"use client";

import { AlertTriangle, CheckCircle2, ShieldQuestion, X } from "lucide-react";
import { useEffect } from "react";

export type PopupVariant = "error" | "success" | "permission";

type PopupDialogProps = {
  open: boolean;
  variant: PopupVariant;
  title: string;
  message: string;
  cancelText?: string;
  confirmText?: string;
  onCancel?: () => void;
  onConfirm?: () => void;
  onClose: () => void;
};

const variantStyles = {
  error: {
    icon: AlertTriangle,
    iconClass: "bg-accent-coral-soft text-accent-coral",
  },
  success: {
    icon: CheckCircle2,
    iconClass: "bg-accent-gold-soft text-success",
  },
  permission: {
    icon: ShieldQuestion,
    iconClass: "bg-accent-violet-soft text-accent-violet",
  },
};

export default function PopupDialog({
  open,
  variant,
  title,
  message,
  cancelText = "Cancel",
  confirmText = "Confirm",
  onCancel,
  onConfirm,
  onClose,
}: PopupDialogProps) {
  useEffect(() => {
    if (!open) return;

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
  }, [open, onClose]);

  if (!open) return null;

  const { icon: Icon, iconClass } = variantStyles[variant];

  const handleCancel = () => {
    onCancel?.();
    onClose();
  };

  const handleConfirm = () => {
    onConfirm?.();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#172B4D]/40 px-4 py-6 backdrop-blur-sm sm:px-6"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="popup-dialog-title"
        aria-describedby="popup-dialog-message"
        className="my-auto w-full max-w-md rounded-2xl border border-border bg-white p-5 shadow-2xl sm:rounded-3xl sm:p-7"
      >
        <div className="flex items-start justify-between gap-4">
          <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${iconClass}`}>
            <Icon size={24} aria-hidden="true" />
          </span>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-xl text-text-secondary transition-colors hover:bg-surface hover:text-text-primary"
            aria-label="Close dialog"
          >
            <X size={20} />
          </button>
        </div>

        <h2 id="popup-dialog-title" className="mt-5 text-2xl font-extrabold text-text-primary">
          {title}
        </h2>
        <p id="popup-dialog-message" className="mt-3 text-base leading-7 text-text-secondary">
          {message}
        </p>

        <div className="mt-7 flex gap-3">
          <button
            type="button"
            onClick={handleCancel}
            className="h-12 flex-1 rounded-xl border-2 border-border text-base font-bold text-text-primary transition-colors hover:border-primary hover:bg-secondary"
          >
            {cancelText}
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            className="h-12 flex-1 rounded-xl bg-primary text-base font-bold text-white transition-colors hover:bg-primary-hover"
          >
            {confirmText}
          </button>
        </div>
      </section>
    </div>
  );
}
