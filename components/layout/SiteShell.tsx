import { CloudBackdrop } from '@/components/background/CloudBackdrop';
import { ScrollRoot, ScrollRootProvider } from './ScrollRoot';
import { SiteFrame } from './SiteFrame';

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <ScrollRootProvider>
      <CloudBackdrop />
      <div className="relative z-10 h-[100dvh] w-full overflow-hidden p-0 sm:p-4 lg:px-[6vw] lg:py-[6vh]">
        <SiteFrame>
          <ScrollRoot>{children}</ScrollRoot>
        </SiteFrame>
      </div>
    </ScrollRootProvider>
  );
}
