import { TwoColumnLayout } from '@/components/layout/TwoColumnLayout';
import { SidebarSkeleton } from '@/components/ui/Skeleton';
import { TeamPageSkeleton } from '@/components/ui/Skeleton';

export default function EquipoLoading() {
  return (
    <TwoColumnLayout sidebar={<SidebarSkeleton />}>
      <TeamPageSkeleton />
    </TwoColumnLayout>
  );
}
