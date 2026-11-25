"use client";

import { AlertTriangle, CheckCircle2, FolderOpen, Loader2 } from "lucide-react";
import type { ReactNode } from "react";

export function LoadingState({
  title = "Loading preview...",
  description = "Preparing interface components.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="vice-glass rounded-2xl border border-[#00f0ff]/30 bg-[#00f0ff]/[0.05] p-6 flex items-center gap-4"
    >
      <Loader2 className="h-6 w-6 shrink-0 animate-spin text-[#00f0ff]" />
      <div>
        <p className="font-display text-sm font-bold text-white">{title}</p>
        <p className="mt-0.5 text-xs text-white/65">{description}</p>
      </div>
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-white/15 bg-black/35 p-8 text-center">
      <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5">
        <FolderOpen className="h-5 w-5 text-[#00f0ff]" />
      </div>
      <h3 className="mt-4 font-display text-lg font-bold text-white">{title}</h3>
      <p className="mt-1.5 mx-auto max-w-md text-xs sm:text-sm text-white/60 leading-relaxed">
        {description}
      </p>
      {action && <div className="mt-5 flex justify-center">{action}</div>}
    </div>
  );
}

export function ErrorState({
  title = "Check your input",
  message,
  onDismiss,
}: {
  title?: string;
  message: string;
  onDismiss?: () => void;
}) {
  return (
    <div
      role="alert"
      className="rounded-2xl border border-[#ff2e93]/45 bg-[#ff2e93]/10 p-4 flex items-start justify-between gap-3"
    >
      <div className="flex items-start gap-3">
        <AlertTriangle className="h-5 w-5 shrink-0 text-[#ff2e93] mt-0.5" />
        <div>
          <p className="font-display text-sm font-bold text-white">{title}</p>
          <p className="mt-0.5 text-xs sm:text-sm text-white/80 leading-relaxed">
            {message}
          </p>
        </div>
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          className="text-xs font-mono uppercase text-white/60 hover:text-white"
        >
          Dismiss
        </button>
      )}
    </div>
  );
}

export function SuccessState({
  title,
  message,
  badge,
  onDismiss,
}: {
  title: string;
  message: string;
  badge?: string;
  onDismiss?: () => void;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="rounded-2xl border border-[#00f0ff]/45 bg-[#00f0ff]/10 p-4 flex items-start justify-between gap-3"
    >
      <div className="flex items-start gap-3">
        <CheckCircle2 className="h-5 w-5 shrink-0 text-[#00f0ff] mt-0.5" />
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-display text-sm font-bold text-white">{title}</p>
            {badge && (
              <span className="rounded-md border border-[#00f0ff]/40 bg-black/40 px-2 py-0.5 font-mono text-[10px] uppercase text-[#00f0ff]">
                {badge}
              </span>
            )}
          </div>
          <p className="mt-1 text-xs sm:text-sm text-white/80 leading-relaxed">
            {message}
          </p>
        </div>
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          className="text-xs font-mono uppercase text-white/60 hover:text-white"
        >
          Close
        </button>
      )}
    </div>
  );
}
