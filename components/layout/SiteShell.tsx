import { ScrollRoot, ScrollRootProvider } from './ScrollRoot';

export function SiteShell({
  children,
  scrollLabel,
}: {
  children: React.ReactNode;
  scrollLabel: string;
}) {
  return (
    <ScrollRootProvider>
      <div className="h-[100dvh] w-full overflow-hidden bg-paper">
        <ScrollRoot label={scrollLabel}>{children}</ScrollRoot>
      </div>
    </ScrollRootProvider>
  );
}
