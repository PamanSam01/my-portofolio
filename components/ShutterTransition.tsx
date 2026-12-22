"use client";

// Focal-plane shutter overlay: two black curtains that meet in the
// middle and retract when a new section enters. Driven by
// ScrollAnimations (anime.js), pointer-events none, reduced-motion safe
// because the driver never runs for those users.
export function ShutterTransition() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60]">
      <div className="shutter-curtain-top absolute inset-x-0 top-0 h-1/2 origin-top scale-y-0 bg-[#0a0a09]" />
      <div className="shutter-curtain-bottom absolute inset-x-0 bottom-0 h-1/2 origin-bottom scale-y-0 bg-[#0a0a09]" />
      <div className="shutter-line absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 scale-x-0 bg-[#e63312] opacity-0" />
    </div>
  );
}
