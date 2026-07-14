<template>
  <div class="fixed inset-0 pointer-events-none z-40 select-none">
    <!-- Grid and Scanline Overlays -->
    <div class="grid-overlay"></div>
    <div class="scanlines-overlay"></div>

    <!-- Moving Laser Scanner Bar (Vertical Line) -->
    <div class="laser-scanner"></div>

    <!-- Cyberpunk Diagnostic Corner Borders -->
    <div class="absolute top-4 left-4 w-16 h-16 border-t-2 border-l-2 border-cyan-400 opacity-60">
      <div class="absolute top-2 left-2 text-[8px] font-mono text-cyan-400">SYS_OK</div>
    </div>
    <div class="absolute top-4 right-4 w-16 h-16 border-t-2 border-r-2 border-cyan-400 opacity-60">
      <div class="absolute top-2 right-2 text-[8px] font-mono text-cyan-400 text-right">AR_CONN_1.99</div>
    </div>
    <div class="absolute bottom-4 left-4 w-16 h-16 border-b-2 border-l-2 border-cyan-400 opacity-60">
      <div class="absolute bottom-2 left-2 text-[8px] font-mono text-cyan-400">MR_GRID_ACTV</div>
    </div>
    <div class="absolute bottom-4 right-4 w-16 h-16 border-b-2 border-r-2 border-cyan-400 opacity-60">
      <div class="absolute bottom-2 right-2 text-[8px] font-mono text-cyan-400 text-right">BOOTH_01_SEC</div>
    </div>

    <!-- Floating HUD Elements (Side Indicators) -->
    <div class="absolute left-6 top-1/3 -translate-y-1/2 flex flex-col gap-2 items-center opacity-40">
      <div class="w-[2px] h-24 bg-gradient-to-b from-transparent via-cyan-400 to-transparent"></div>
      <span class="text-[9px] font-mono text-cyan-400 rotate-90 tracking-[0.2em] origin-center my-6">CALIBRATE_Z</span>
      <div class="w-2 h-2 border border-cyan-400 rotate-45"></div>
    </div>

    <div class="absolute right-6 top-1/3 -translate-y-1/2 flex flex-col gap-2 items-center opacity-40">
      <div class="w-2 h-2 border border-cyan-400 rotate-45"></div>
      <span class="text-[9px] font-mono text-cyan-400 -rotate-90 tracking-[0.2em] origin-center my-6">INDEX_NODE_X</span>
      <div class="w-[2px] h-24 bg-gradient-to-b from-transparent via-cyan-400 to-transparent"></div>
    </div>

    <!-- Live Console Diagnostics Log (Bottom-Left) -->
    <div class="absolute bottom-6 left-12 w-64 text-[10px] font-mono text-cyan-400/50 bg-slate-950/40 p-2 border border-cyan-500/10 rounded hidden lg:block">
      <div class="flex justify-between border-b border-cyan-500/10 pb-1 mb-1">
        <span>CONSOLE OUTPUT</span>
        <span class="animate-pulse text-cyan-400">● LIVE</span>
      </div>
      <div class="space-y-0.5 overflow-hidden h-16">
        <div>> initializing telemetry module...</div>
        <div>> linking volumetric sensors... ok</div>
        <div>> medical buffer loading: completed</div>
        <div class="text-cyan-300 font-bold">> rendering anatomical overlay...</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Animated moving laser bar */
.laser-scanner {
  position: absolute;
  left: 0;
  width: 100%;
  height: 2px;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(0, 240, 255, 0.4) 15%,
    rgba(0, 240, 255, 0.8) 50%,
    rgba(0, 240, 255, 0.4) 85%,
    transparent
  );
  box-shadow: 0 0 12px rgba(0, 240, 255, 0.6);
  z-index: 998;
  pointer-events: none;
  animation: scan 6s infinite linear;
}

@keyframes scan {
  0% {
    top: 0%;
  }
  50% {
    top: 100%;
  }
  100% {
    top: 0%;
  }
}
</style>
