<template>
  <div class="glass-panel border border-cyan-500/20 p-6 rounded-xl relative max-w-sm w-full">
    <!-- Tech Corners -->
    <div class="tech-corner tech-corner-tl"></div>
    <div class="tech-corner tech-corner-tr"></div>
    <div class="tech-corner tech-corner-bl"></div>
    <div class="tech-corner tech-corner-br"></div>

    <div class="flex items-center justify-between mb-4 border-b border-cyan-500/10 pb-2">
      <span class="font-hud text-xs text-cyan-300 font-bold uppercase tracking-wider">{{ store.t('calibration_deck') }}</span>
      <span 
        class="text-[9px] font-mono px-2 py-0.5 rounded"
        :class="statusClass"
      >
        {{ store.trackingStatus.toUpperCase() }}
      </span>
    </div>

    <!-- Active scan metrics -->
    <div class="space-y-4 font-mono text-[11px]">
      <div>
        <div class="flex justify-between text-slate-400 mb-1">
          <span>{{ store.t('skeleton_scan') }}</span>
          <span class="text-cyan-400">{{ Math.round(store.scanProgress) }}%</span>
        </div>
        <div class="w-full bg-slate-950/60 h-1.5 rounded-full overflow-hidden border border-cyan-500/10">
          <div 
            class="h-full bg-cyan-400 transition-all duration-100"
            :style="{ width: `${store.scanProgress}%` }"
          ></div>
        </div>
      </div>

      <!-- Live coordinate telemetries -->
      <div class="bg-black/20 p-3 rounded border border-cyan-500/5 space-y-1.5">
        <div class="flex justify-between items-center text-[10px]">
          <span class="text-slate-400">NECK_NODE [C4]</span>
          <span class="text-cyan-300">{{ trackingCoordinates.neck }}</span>
        </div>
        <div class="flex justify-between items-center text-[10px]">
          <span class="text-slate-400">CHEST_NODE [T1-T5]</span>
          <span class="text-cyan-300">{{ trackingCoordinates.chest }}</span>
        </div>
        <div class="flex justify-between items-center text-[10px]">
          <span class="text-slate-400">SPINE_BASE [L5]</span>
          <span class="text-cyan-300">{{ trackingCoordinates.spine }}</span>
        </div>
        <div class="flex justify-between items-center text-[10px]">
          <span class="text-slate-400">SHOULDER_L [J12]</span>
          <span class="text-cyan-300">{{ trackingCoordinates.shoulderL }}</span>
        </div>
        <div class="flex justify-between items-center text-[10px]">
          <span class="text-slate-400">SHOULDER_R [J13]</span>
          <span class="text-cyan-300">{{ trackingCoordinates.shoulderR }}</span>
        </div>
      </div>

      <!-- Instructions -->
      <div class="text-slate-300 text-[10px] leading-relaxed border-t border-cyan-500/10 pt-3">
        <p :class="{ 'text-emerald-400 glow-text-healthy font-semibold': store.trackingStatus === 'success' }">
          {{ store.t('instructions_' + store.trackingStatus) }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, reactive, watch } from 'vue'
import { useSimulationStore } from '@/stores/simulation'

const store = useSimulationStore()

const statusClass = computed(() => {
  switch (store.trackingStatus) {
    case 'idle': return 'bg-slate-800 text-slate-400'
    case 'requesting': return 'bg-amber-950 text-amber-400 animate-pulse'
    case 'tracking': return 'bg-cyan-950 text-cyan-400 animate-pulse'
    case 'success': return 'bg-emerald-950 text-emerald-400'
    default: return 'bg-slate-800 text-slate-400'
  }
})

// Generate realistic looking telemetry coordinates fluctuating slightly
const trackingCoordinates = reactive({
  neck: '0.000, 0.000, 0.000',
  chest: '0.000, 0.000, 0.000',
  spine: '0.000, 0.000, 0.000',
  shoulderL: '0.000, 0.000, 0.000',
  shoulderR: '0.000, 0.000, 0.000'
})

let coordInterval = null

const randomizeCoords = () => {
  if (store.trackingStatus === 'tracking') {
    const rx = () => (Math.random() * 0.08 - 0.04).toFixed(3)
    const ry = () => (Math.random() * 0.04 + 1.2).toFixed(3)
    const rz = () => (Math.random() * 0.1 - 0.05).toFixed(3)
    
    trackingCoordinates.neck = `${rx()}, ${(Math.random() * 0.02 + 1.5).toFixed(3)}, ${rz()}`
    trackingCoordinates.chest = `${rx()}, ${ry()}, ${rz()}`
    trackingCoordinates.spine = `${rx()}, ${(Math.random() * 0.02 + 0.8).toFixed(3)}, ${rz()}`
    trackingCoordinates.shoulderL = `${(Math.random() * 0.05 - 0.25).toFixed(3)}, ${ry()}, ${rz()}`
    trackingCoordinates.shoulderR = `${(Math.random() * 0.05 + 0.25).toFixed(3)}, ${ry()}, ${rz()}`
  } else if (store.trackingStatus === 'success') {
    trackingCoordinates.neck = '0.012, 1.512, -0.010 [LOCKED]'
    trackingCoordinates.chest = '0.004, 1.202, -0.008 [LOCKED]'
    trackingCoordinates.spine = '0.002, 0.812, 0.001 [LOCKED]'
    trackingCoordinates.shoulderL = '-0.245, 1.215, -0.012 [LOCKED]'
    trackingCoordinates.shoulderR = '0.249, 1.211, -0.011 [LOCKED]'
  } else {
    trackingCoordinates.neck = '0.000, 0.000, 0.000'
    trackingCoordinates.chest = '0.000, 0.000, 0.000'
    trackingCoordinates.spine = '0.000, 0.000, 0.000'
    trackingCoordinates.shoulderL = '0.000, 0.000, 0.000'
    trackingCoordinates.shoulderR = '0.000, 0.000, 0.000'
  }
}

watch(() => store.trackingStatus, (newStatus) => {
  if (newStatus === 'tracking' && !coordInterval) {
    coordInterval = setInterval(randomizeCoords, 200)
  } else if (newStatus === 'success' || newStatus === 'idle') {
    if (coordInterval) {
      clearInterval(coordInterval)
      coordInterval = null
    }
    randomizeCoords()
  }
})
</script>
