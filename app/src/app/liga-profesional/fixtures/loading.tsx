import { TwoColumnLayout } from '@/components/layout/TwoColumnLayout';
import { SidebarSkeleton, MatchCardSkeleton } from '@/components/ui/Skeleton';

export default function LigaProfesionalFixtureLoading() {
  return (
    <TwoColumnLayout sidebar={<SidebarSkeleton />}>
      <div className="mb-4 space-y-1">
        <div className="h-6 w-48 bg-surface-2 rounded animate-pulse" />
        <div className="h-3 w-32 bg-surface-2 rounded animate-pulse" />
      </div>
      <div className="space-y-6">
        {Array.from({ length: 3 }).map((_, g) => (
          <div key={g} className="space-y-2">
            <div className="h-3 w-36 bg-surface-2 rounded animate-pulse" />
            {Array.from({ length: 4 }).map((_, i) => (
              <MatchCardSkeleton key={i} />
            ))}
          </div>
        ))}
      </div>
    </TwoColumnLayout>
  );
}
