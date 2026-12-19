"use client";

import React, { useEffect } from "react";
import { logAnalyticsEvent } from "@/lib/analytics";
import DownloadResumeOnClick from "@/utils/DownloadResumeOnClick";

export const RESUME_PDF_URL = "/documents/Tarun_R_S_Resume.pdf";

function ResumeModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Tarun R S Resume"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="flex h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#4FC3F7]/40 bg-[#1a1a1a] shadow-2xl">
        <div className="flex items-center justify-between gap-3 border-b border-[#2B2B2B] px-4 py-3 sm:px-5">
          <div className="min-w-0">
            <p className="truncate font-poppins text-base font-semibold text-white sm:text-lg">
              Tarun R S — Resume
            </p>
            <p className="text-xs text-[#A9A9A9]">PDF preview</p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <a
              href={RESUME_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                logAnalyticsEvent("open_resume_new_tab", { source: "modal" })
              }
              className="hidden rounded-full border border-[#4FC3F7] px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-[#4FC3F7] hover:text-black sm:inline-flex"
            >
              Open in new tab
            </a>
            <button
              type="button"
              onClick={() => DownloadResumeOnClick("modal")}
              className="rounded-full bg-[#4FC3F7] px-3 py-1.5 text-sm font-semibold text-black transition-opacity hover:opacity-90"
            >
              Download
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#2B2B2B] text-lg leading-none text-white transition-colors hover:border-[#4FC3F7] hover:text-[#4FC3F7]"
            >
              ×
            </button>
          </div>
        </div>
        <div className="relative flex-1 bg-[#111]">
          <iframe
            src={`${RESUME_PDF_URL}#view=FitH&navpanes=0`}
            title="Tarun R S Resume"
            className="h-full w-full border-0"
          />
        </div>
        <div className="flex items-center justify-between gap-2 border-t border-[#2B2B2B] px-4 py-2 text-xs text-[#A9A9A9] sm:hidden">
          <span>Preview not loading?</span>
          <a
            href={RESUME_PDF_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              logAnalyticsEvent("open_resume_new_tab", {
                source: "modal_mobile",
              })
            }
            className="font-semibold text-[#4FC3F7] underline"
          >
            Open PDF
          </a>
        </div>
      </div>
    </div>
  );
}

export default ResumeModal;
