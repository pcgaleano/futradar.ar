import { TwoColumnLayout } from '@/components/layout/TwoColumnLayout';
import { MatchCardSkeleton, SidebarSkeleton } from '@/components/ui/Skeleton';

export default function HomeLoading() {
  return (
    <TwoColumnLayout sidebar={<SidebarSkeleton />}>
      <div className="mb-4 h-5 w-44 animate-pulse bg-surface-2 rounded" />
      <div className="space-y-6">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="space-y-2">
            <div className="h-3 w-28 animate-pulse bg-surface-2 rounded mb-2" />
            {Array.from({ length: 2 }).map((_, j) => (
              <MatchCardSkeleton key={j} />
            ))}
          </div>
        ))}
      </div>
    </TwoColumnLayout>
  );
}
