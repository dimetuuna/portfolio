export function SiteFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative mx-auto h-full w-full max-w-[1440px] overflow-hidden border-0 bg-paper shadow-none sm:rounded-[20px] sm:border sm:border-line sm:shadow-[0_30px_80px_-20px_rgba(0,0,0,0.35)]">
      {children}
    </div>
  );
}
