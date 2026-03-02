import { TwoColumnLayout } from '@/components/layout/TwoColumnLayout';
import { MatchCardSkeleton, SidebarSkeleton } from '@/components/ui/Skeleton';

export default function EnVivoLoading() {
  return (
    <TwoColumnLayout sidebar={<SidebarSkeleton />}>
      <div className="mb-4 flex items-center gap-2">
        <div className="w-2.5 h-2.5 rounded-full bg-surface-2 animate-pulse shrink-0" />
        <div className="h-6 w-20 animate-pulse bg-surface-2 rounded" />
      </div>
      <div className="space-y-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <MatchCardSkeleton key={i} />
        ))}
      </div>
    </TwoColumnLayout>
  );
}
