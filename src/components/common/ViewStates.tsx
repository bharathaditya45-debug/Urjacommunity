import { AlertCircle, FolderOpen, RefreshCw } from 'lucide-react';

export function LoadingState({
  title = 'Loading workspace data',
  rows = 3,
}: {
  title?: string;
  rows?: number;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="bg-white border border-[#DCE3DF] rounded-xl p-6 space-y-4"
    >
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-[#4B5D54]">{title}</span>
        <span className="text-xs font-mono text-[#4B5D54]">Loading</span>
      </div>
      <div className="space-y-3">
        {Array.from({ length: rows }).map((_, idx) => (
          <div
            key={idx}
            className="h-10 rounded-lg bg-[#EEF3EF] animate-pulse"
          />
        ))}
      </div>
    </div>
  );
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="bg-white border border-[#DCE3DF] rounded-xl p-8 text-center space-y-3">
      <div className="mx-auto w-10 h-10 rounded-lg bg-[#EEF3EF] flex items-center justify-center text-[#0E3B2C]">
        <FolderOpen className="w-5 h-5" />
      </div>
      <h3 className="font-display text-lg font-semibold text-[#111C17]">
        {title}
      </h3>
      <p className="text-sm text-[#4B5D54] max-w-md mx-auto leading-relaxed">
        {description}
      </p>
      {actionLabel && onAction && (
        <div className="pt-2">
          <button
            type="button"
            onClick={onAction}
            className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-[#0E3B2C] hover:bg-[#14503C] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            {actionLabel}
          </button>
        </div>
      )}
    </div>
  );
}

export function ErrorState({
  title = 'Unable to load records',
  message,
  onRetry,
}: {
  title?: string;
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div
      role="alert"
      className="bg-white border border-[#F3C6C6] rounded-xl p-6 space-y-3"
    >
      <div className="flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-[#B91C1C] shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h3 className="font-display text-base font-semibold text-[#111C17]">
            {title}
          </h3>
          <p className="text-sm text-[#4B5D54] leading-relaxed">{message}</p>
        </div>
      </div>
      {onRetry && (
        <div>
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-[#111C17] bg-[#F6F8F6] hover:bg-[#EEF3EF] border border-[#DCE3DF] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Try Again
          </button>
        </div>
      )}
    </div>
  );
}
