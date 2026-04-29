"use client";

import { useEffect, useState } from "react";
import { HiOutlineExclamationTriangle } from "react-icons/hi2";

interface Props {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  eyebrow?: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  confirmTestId?: string;
  variant?: "danger" | "default";
}

const ConfirmDialog: React.FC<Props> = ({
  open,
  onClose,
  onConfirm,
  title,
  eyebrow,
  message,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  confirmTestId = "confirm-delete-button",
  variant = "danger",
}) => {
  const [visible, setVisible] = useState(false);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    if (open) {
      setVisible(true);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setAnimating(true);
        });
      });
    } else {
      setAnimating(false);
      const timer = setTimeout(() => setVisible(false), 250);
      return () => clearTimeout(timer);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  // Prevent body scroll
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!visible) return null;

  const isDanger = variant === "danger";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      {/* Backdrop with blur transition */}
      <div
        className="absolute inset-0 transition-all duration-300 ease-out"
        style={{
          background: "rgba(15, 15, 26, 0.65)",
          backdropFilter: animating ? "blur(8px)" : "blur(0px)",
          opacity: animating ? 1 : 0,
        }}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel with spring-like scale + slide transition */}
      <div
        className="relative w-full max-w-md overflow-hidden rounded-2xl border shadow-2xl"
        style={{
          backgroundColor: "var(--color-paper)",
          borderColor: "var(--color-ink-hairline)",
          transform: animating
            ? "scale(1) translateY(0)"
            : "scale(0.85) translateY(24px)",
          opacity: animating ? 1 : 0,
          transition:
            "transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.25s ease-out",
        }}
      >
        {/* Top colored bar */}
        <div
          className="h-1 w-full"
          style={{
            background: isDanger
              ? "linear-gradient(90deg, #f43f5e, #f97316)"
              : "linear-gradient(90deg, #4f46e5, #818cf8)",
          }}
        />

        <div className="p-8">
          {/* Animated icon */}
          <div
            className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl"
            style={{
              background: isDanger
                ? "rgba(244, 63, 94, 0.1)"
                : "rgba(79, 70, 229, 0.1)",
              transform: animating ? "scale(1) rotate(0deg)" : "scale(0.5) rotate(-12deg)",
              opacity: animating ? 1 : 0,
              transition:
                "transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) 0.1s, opacity 0.3s ease 0.1s",
            }}
          >
            <HiOutlineExclamationTriangle
              className="h-7 w-7"
              style={{
                color: isDanger
                  ? "var(--color-danger)"
                  : "var(--color-primary)",
              }}
            />
          </div>

          {eyebrow && (
            <p
              className="mb-1 text-xs font-bold uppercase tracking-widest"
              style={{
                color: isDanger
                  ? "var(--color-danger)"
                  : "var(--color-primary)",
                transform: animating ? "translateY(0)" : "translateY(8px)",
                opacity: animating ? 1 : 0,
                transition: "all 0.3s ease 0.15s",
              }}
            >
              ✦ {eyebrow}
            </p>
          )}

          <h2
            id="confirm-title"
            className="text-xl font-bold"
            style={{
              color: "var(--color-ink)",
              transform: animating ? "translateY(0)" : "translateY(8px)",
              opacity: animating ? 1 : 0,
              transition: "all 0.3s ease 0.18s",
            }}
          >
            {title}
          </h2>

          <p
            className="mt-3 text-sm leading-relaxed"
            style={{
              color: "var(--color-ink-soft)",
              transform: animating ? "translateY(0)" : "translateY(8px)",
              opacity: animating ? 1 : 0,
              transition: "all 0.3s ease 0.22s",
            }}
          >
            {message}
          </p>

          {/* Buttons with staggered entry */}
          <div
            className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end"
            style={{
              transform: animating ? "translateY(0)" : "translateY(12px)",
              opacity: animating ? 1 : 0,
              transition: "all 0.3s ease 0.28s",
            }}
          >
            <button
              type="button"
              onClick={onClose}
              className="flex h-11 items-center justify-center rounded-xl border px-5 text-sm font-semibold transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
              style={{
                borderColor: "var(--color-ink-hairline)",
                color: "var(--color-ink)",
                backgroundColor: "var(--color-paper-soft)",
              }}
            >
              {cancelLabel}
            </button>

            <button
              type="button"
              data-testid={confirmTestId}
              onClick={() => {
                onConfirm();
                onClose();
              }}
              className="flex h-11 items-center justify-center rounded-xl px-5 text-sm font-semibold text-white transition-all duration-200 hover:scale-[1.02] hover:brightness-110 active:scale-[0.98]"
              style={{
                background: isDanger
                  ? "linear-gradient(135deg, #f43f5e, #e11d48)"
                  : "linear-gradient(135deg, #4f46e5, #6366f1)",
                boxShadow: isDanger
                  ? "0 4px 14px rgba(244, 63, 94, 0.35)"
                  : "0 4px 14px rgba(79, 70, 229, 0.35)",
              }}
            >
              {confirmLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;