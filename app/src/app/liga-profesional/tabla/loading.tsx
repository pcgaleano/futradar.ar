import { TwoColumnLayout } from '@/components/layout/TwoColumnLayout';
import { StandingsSkeleton, SidebarSkeleton } from '@/components/ui/Skeleton';

export default function LigaProfesionalTablaLoading() {
  return (
    <TwoColumnLayout sidebar={<SidebarSkeleton />}>
      <div className="mb-4 space-y-1">
        <div className="h-6 w-52 animate-pulse bg-surface-2 rounded" />
        <div className="h-3 w-44 animate-pulse bg-surface-2 rounded" />
      </div>
      <StandingsSkeleton />
    </TwoColumnLayout>
  );
}
