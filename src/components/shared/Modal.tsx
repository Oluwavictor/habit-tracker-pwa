"use client";

import { useEffect, useState } from "react";
import { HiXMark } from "react-icons/hi2";

interface Props {
  open: boolean;
  onClose: () => void;
  title: string;
  eyebrow?: string;
  children: React.ReactNode;
}

const Modal: React.FC<Props> = ({ open, onClose, title, eyebrow, children }) => {
  const [visible, setVisible] = useState(false);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    if (open) {
      setVisible(true);
      // Trigger animation on next frame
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

  // Prevent body scroll when modal is open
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

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      {/* Backdrop */}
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

      {/* Panel */}
      <div
        className="relative w-full max-w-lg overflow-hidden rounded-2xl border shadow-2xl transition-all duration-300 ease-out"
        style={{
          backgroundColor: "var(--color-paper)",
          borderColor: "var(--color-ink-hairline)",
          transform: animating
            ? "scale(1) translateY(0)"
            : "scale(0.9) translateY(20px)",
          opacity: animating ? 1 : 0,
        }}
      >
        {/* Decorative top gradient bar */}
        <div
          className="h-1 w-full"
          style={{
            background: "linear-gradient(90deg, #4f46e5, #818cf8, #f093fb)",
          }}
        />

        {/* Header */}
        <div
          className="flex items-start justify-between border-b px-6 py-5"
          style={{ borderColor: "var(--color-ink-hairline)" }}
        >
          <div>
            {eyebrow && (
              <p
                className="mb-1 text-xs font-bold uppercase tracking-widest"
                style={{ color: "var(--color-primary)" }}
              >
                ✦ {eyebrow}
              </p>
            )}
            <h2
              id="modal-title"
              className="text-xl font-bold"
              style={{ color: "var(--color-ink)" }}
            >
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="ml-4 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl border transition-all duration-200 hover:scale-105"
            style={{
              borderColor: "var(--color-ink-hairline)",
              color: "var(--color-ink-soft)",
              backgroundColor: "var(--color-paper-soft)",
            }}
          >
            <HiXMark className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-6">{children}</div>
      </div>
    </div>
  );
};

export default Modal;