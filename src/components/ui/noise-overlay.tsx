export function NoiseOverlay() {
  return (
    <>
      <div className="noise pointer-events-none fixed inset-0 z-[2] opacity-[0.08]" />
      <div className="ambient-grid pointer-events-none fixed inset-0 z-[1] opacity-[0.18]" />
    </>
  );
}
