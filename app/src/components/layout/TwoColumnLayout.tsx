import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  sidebar: ReactNode;
}

export function TwoColumnLayout({ children, sidebar }: Props) {
  return (
    <div className="max-w-[1200px] mx-auto px-4 lg:px-6">
      <div className="flex gap-6 py-4 items-start">
        <main className="flex-1 min-w-0">
          {children}
        </main>
        <aside className="hidden lg:block w-72 shrink-0 space-y-4">
          {sidebar}
        </aside>
      </div>
    </div>
  );
}
