import { TwoColumnLayout } from '@/components/layout/TwoColumnLayout';
import { SidebarSkeleton, MatchPageSkeleton } from '@/components/ui/Skeleton';

export default function PartidoLoading() {
  return (
    <TwoColumnLayout sidebar={<SidebarSkeleton />}>
      <MatchPageSkeleton />
    </TwoColumnLayout>
  );
}
