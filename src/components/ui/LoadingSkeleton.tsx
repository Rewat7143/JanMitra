import React from 'react';

interface LoadingSkeletonProps {
  rows?: number;
  widths?: string[];
  className?: string;
}

export default function LoadingSkeleton({
  rows = 3,
  widths,
  className = '',
}: LoadingSkeletonProps) {
  const defaultWidths = ['w-full', 'w-3/4', 'w-1/2', 'w-5/6', 'w-2/3'];

  return (
    <div
      className={`space-y-4 ${className}`}
      role="status"
      aria-label="Loading content"
    >
      {Array.from({ length: rows }).map((_, i) => {
        const width = widths?.[i] || defaultWidths[i % defaultWidths.length];
        return (
          <div key={i} className="space-y-3">
            <div
              className={`h-4 ${width} rounded-lg
                         bg-gray-200 dark:bg-white/10
                         animate-shimmer bg-[length:200%_100%]
                         bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200
                         dark:from-white/10 dark:via-white/5 dark:to-white/10`}
            />
          </div>
        );
      })}
      <span className="sr-only">Loading...</span>
    </div>
  );
}

// Card-style skeleton
export function CardSkeleton({ className = '' }: { className?: string }) {
  return (
    <div
      className={`rounded-2xl border border-gray-200 dark:border-white/10 p-6 space-y-4 ${className}`}
      role="status"
      aria-label="Loading card"
    >
      {/* Badge */}
      <div
        className="h-6 w-24 rounded-full
                   bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200
                   dark:from-white/10 dark:via-white/5 dark:to-white/10
                   animate-shimmer bg-[length:200%_100%]"
      />

      {/* Title */}
      <div
        className="h-6 w-3/4 rounded-lg
                   bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200
                   dark:from-white/10 dark:via-white/5 dark:to-white/10
                   animate-shimmer bg-[length:200%_100%]"
      />

      {/* Description lines */}
      <div className="space-y-2">
        <div
          className="h-4 w-full rounded
                     bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200
                     dark:from-white/10 dark:via-white/5 dark:to-white/10
                     animate-shimmer bg-[length:200%_100%]"
        />
        <div
          className="h-4 w-5/6 rounded
                     bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200
                     dark:from-white/10 dark:via-white/5 dark:to-white/10
                     animate-shimmer bg-[length:200%_100%]"
        />
        <div
          className="h-4 w-2/3 rounded
                     bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200
                     dark:from-white/10 dark:via-white/5 dark:to-white/10
                     animate-shimmer bg-[length:200%_100%]"
        />
      </div>

      {/* Button */}
      <div
        className="h-10 w-32 rounded-lg
                   bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200
                   dark:from-white/10 dark:via-white/5 dark:to-white/10
                   animate-shimmer bg-[length:200%_100%]"
      />
      <span className="sr-only">Loading...</span>
    </div>
  );
}
