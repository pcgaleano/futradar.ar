export function Skeleton({ className = '' }: { className?: string }) {
  return (
    <div className={`animate-pulse bg-surface-2 rounded ${className}`} />
  );
}

export function MatchCardSkeleton() {
  return (
    <div className="bg-white rounded-lg border border-line p-4 space-y-3">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 flex-1">
          <Skeleton className="w-7 h-7 rounded-full" />
          <Skeleton className="h-4 w-28" />
        </div>
        <Skeleton className="h-6 w-16" />
        <div className="flex items-center gap-2 flex-1 flex-row-reverse">
          <Skeleton className="w-7 h-7 rounded-full" />
          <Skeleton className="h-4 w-28" />
        </div>
      </div>
      <Skeleton className="h-3 w-20" />
    </div>
  );
}

export function StandingsSkeleton() {
  return (
    <div className="bg-white rounded-xl border border-line overflow-hidden">
      <div className="bg-surface h-10 border-b border-line" />
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="flex items-center gap-3 px-4 py-3 border-b border-line last:border-0">
          <Skeleton className="w-4 h-3" />
          <Skeleton className="w-5 h-5 rounded-full" />
          <Skeleton className="h-4 flex-1 max-w-[180px]" />
          <Skeleton className="w-8 h-4 ml-auto" />
          <Skeleton className="w-8 h-4" />
          <div className="flex gap-0.5 ml-2">
            {Array.from({ length: 5 }).map((_, j) => (
              <Skeleton key={j} className="w-2.5 h-2.5 rounded-sm" />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function SidebarSkeleton() {
  return (
    <div className="space-y-4">
      <div className="bg-white rounded-xl border border-line overflow-hidden">
        <div className="bg-surface h-9 border-b border-line" />
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex items-center gap-2 px-3 py-2.5">
            <Skeleton className="w-4 h-3" />
            <Skeleton className="w-4 h-4 rounded-full" />
            <Skeleton className="flex-1 h-3" />
            <Skeleton className="w-6 h-3" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function TeamPageSkeleton() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl border border-line p-5 flex items-center gap-4">
        <Skeleton className="w-16 h-16 rounded-xl shrink-0" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-3 w-40" />
        </div>
      </div>
      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="bg-white rounded-xl border border-line p-4 space-y-2">
            <Skeleton className="h-3 w-16" />
            <Skeleton className="h-7 w-10" />
          </div>
        ))}
      </div>
      {/* Fixtures */}
      <div className="space-y-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <MatchCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}

export function MatchPageSkeleton() {
  return (
    <div className="space-y-4">
      {/* Score header */}
      <div className="bg-white rounded-xl border border-line p-5">
        <Skeleton className="h-4 w-32 mx-auto mb-4" />
        <div className="flex items-center justify-center gap-4">
          <div className="flex flex-col items-center gap-2">
            <Skeleton className="w-14 h-14 rounded-full" />
            <Skeleton className="h-4 w-24" />
          </div>
          <Skeleton className="h-10 w-24" />
          <div className="flex flex-col items-center gap-2">
            <Skeleton className="w-14 h-14 rounded-full" />
            <Skeleton className="h-4 w-24" />
          </div>
        </div>
      </div>
      {/* Events */}
      <div className="bg-white rounded-xl border border-line p-4 space-y-3">
        <Skeleton className="h-4 w-20" />
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="grid grid-cols-[1fr_auto_1fr] gap-2">
            <Skeleton className="h-4 w-full max-w-[120px] ml-auto" />
            <Skeleton className="h-4 w-8" />
            <Skeleton className="h-4 w-full max-w-[120px]" />
          </div>
        ))}
      </div>
      {/* Stats */}
      <div className="bg-white rounded-xl border border-line p-4 space-y-3">
        <Skeleton className="h-4 w-28" />
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="space-y-1">
            <div className="flex justify-between">
              <Skeleton className="h-3 w-8" />
              <Skeleton className="h-3 w-28" />
              <Skeleton className="h-3 w-8" />
            </div>
            <Skeleton className="h-1.5 w-full rounded-full" />
          </div>
        ))}
      </div>
    </div>
  );
}
