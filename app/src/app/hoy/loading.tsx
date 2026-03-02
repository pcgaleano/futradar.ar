import { TwoColumnLayout } from '@/components/layout/TwoColumnLayout';
import { MatchCardSkeleton, SidebarSkeleton } from '@/components/ui/Skeleton';

export default function HoyLoading() {
  return (
    <TwoColumnLayout sidebar={<SidebarSkeleton />}>
      <div className="mb-4 space-y-1">
        <div className="h-6 w-40 animate-pulse bg-surface-2 rounded" />
        <div className="h-3 w-32 animate-pulse bg-surface-2 rounded" />
      </div>
      {/* Filter tabs skeleton */}
      <div className="flex gap-1.5 mb-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-7 w-20 animate-pulse bg-surface-2 rounded-full shrink-0" />
        ))}
      </div>
      <div className="space-y-6">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="space-y-2">
            <div className="h-3 w-28 animate-pulse bg-surface-2 rounded mb-2" />
            {Array.from({ length: 3 }).map((_, j) => (
              <MatchCardSkeleton key={j} />
            ))}
          </div>
        ))}
      </div>
    </TwoColumnLayout>
  );
}
