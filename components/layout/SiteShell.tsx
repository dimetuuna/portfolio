import { ScrollRoot, ScrollRootProvider } from './ScrollRoot';

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <ScrollRootProvider>
      <div className="h-[100dvh] w-full overflow-hidden bg-paper">
        <ScrollRoot>{children}</ScrollRoot>
      </div>
    </ScrollRootProvider>
  );
}
