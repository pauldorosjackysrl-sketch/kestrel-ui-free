"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, Archive, CheckCircle2, Trash2, X } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface ConfirmAlertDialogProps {
  projectName?: string;
  className?: string;
}

export function ConfirmAlertDialog({
  projectName = "kestrel-prod",
  className,
}: ConfirmAlertDialogProps) {
  const [dialogMode, setDialogMode] = React.useState<"delete" | "archive" | null>(null);
  const [confirmInput, setConfirmInput] = React.useState("");
  const [statusMessage, setStatusMessage] = React.useState<string | null>(null);

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDialogMode(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const openDialog = (mode: "delete" | "archive") => {
    setConfirmInput("");
    setDialogMode(mode);
  };

  const handleConfirmDelete = (e: React.FormEvent) => {
    e.preventDefault();
    if (confirmInput.trim() !== projectName) return;
    setDialogMode(null);
    setStatusMessage(`Deleted deployment target "${projectName}".`);
  };

  const handleConfirmArchive = () => {
    setDialogMode(null);
    setStatusMessage(`Archived staging environment for "${projectName}".`);
  };

  return (
    <div
      className={cn(
        "w-full rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6 text-zinc-950 dark:border-white/10 dark:bg-[#111114] dark:text-zinc-50",
        className
      )}
    >
      <div>
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
          <AlertTriangle className="h-3.5 w-3.5" />
          Safe Destructive Actions
        </span>
        <h3 className="mt-1 text-lg font-semibold tracking-tight">
          Confirm &amp; Alert Dialogs
        </h3>
        <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
          Backdrop-blurred confirmation modals with typed safeguard validation and Escape key dismissal.
        </p>
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => openDialog("archive")}
          className="inline-flex items-center gap-2 rounded-xl border border-amber-500/35 bg-amber-500/10 px-4 py-2.5 text-xs font-semibold text-amber-700 transition-colors hover:bg-amber-500/20 dark:text-amber-300 cursor-pointer"
        >
          <Archive className="h-3.5 w-3.5" />
          Archive Staging
        </button>

        <button
          type="button"
          onClick={() => openDialog("delete")}
          className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-rose-500 cursor-pointer"
        >
          <Trash2 className="h-3.5 w-3.5" />
          Delete Project
        </button>
      </div>

      {statusMessage ? (
        <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-700 dark:text-emerald-300">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            {statusMessage}
          </span>
          <button
            type="button"
            onClick={() => setStatusMessage(null)}
            className="text-[11px] underline cursor-pointer"
          >
            Reset
          </button>
        </div>
      ) : null}

      <AnimatePresence>
        {dialogMode ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDialogMode(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              role="alertdialog"
              aria-modal="true"
              className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 text-zinc-950 shadow-2xl dark:border-white/12 dark:bg-[#111114] dark:text-zinc-50"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span
                    className={cn(
                      "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl",
                      dialogMode === "delete"
                        ? "bg-rose-500/15 text-rose-500"
                        : "bg-amber-500/15 text-amber-500"
                    )}
                  >
                    {dialogMode === "delete" ? (
                      <Trash2 className="h-4 w-4" />
                    ) : (
                      <Archive className="h-4 w-4" />
                    )}
                  </span>
                  <div>
                    <h4 className="text-base font-semibold tracking-tight">
                      {dialogMode === "delete"
                        ? "Delete Production Project?"
                        : "Archive Staging Environment?"}
                    </h4>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      {dialogMode === "delete"
                        ? "This permanently removes deployments and logs."
                        : "Routes pause cleanly until manually restored."}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setDialogMode(null)}
                  aria-label="Close dialog"
                  className="rounded-lg p-1 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/[0.06] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {dialogMode === "delete" ? (
                <form onSubmit={handleConfirmDelete} className="mt-5 space-y-4">
                  <div>
                    <label className="block text-xs text-zinc-600 dark:text-zinc-400">
                      Type{" "}
                      <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100">
                        {projectName}
                      </code>{" "}
                      to confirm:
                    </label>
                    <input
                      type="text"
                      value={confirmInput}
                      onChange={(e) => setConfirmInput(e.target.value)}
                      placeholder={projectName}
                      className="mt-2 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 font-mono text-xs text-zinc-950 focus:border-rose-500 focus:outline-none dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-100"
                    />
                  </div>
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setDialogMode(null)}
                      className="rounded-xl border border-zinc-200 px-4 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-white/[0.05] cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={confirmInput.trim() !== projectName}
                      className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-rose-500 disabled:opacity-40 cursor-pointer"
                    >
                      Permanently Delete
                    </button>
                  </div>
                </form>
              ) : (
                <div className="mt-5 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setDialogMode(null)}
                    className="rounded-xl border border-zinc-200 px-4 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-white/[0.05] cursor-pointer"
                  >
                    Keep Active
                  </button>
                  <button
                    type="button"
                    onClick={handleConfirmArchive}
                    className="rounded-xl bg-amber-500 px-4 py-2 text-xs font-semibold text-zinc-950 hover:bg-amber-400 cursor-pointer"
                  >
                    Confirm Archive
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export default ConfirmAlertDialog;
