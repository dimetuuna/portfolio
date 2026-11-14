export function CloudBackdrop() {
  return (
    <div
      aria-hidden="true"
      data-testid="cloud-layer"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#d9d8d5]"
    >
      <div className="cloud cloud-a" />
      <div className="cloud cloud-b" />
      <div className="cloud cloud-c" />
      <div className="cloud cloud-d" />
      <div className="cloud cloud-e" />
      <div className="cloud cloud-f" />
      <div className="grain" />
    </div>
  );
}
