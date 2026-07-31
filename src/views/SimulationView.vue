<template>
  <div class="min-h-screen w-full relative bg-slate-950 flex flex-col pt-24 pb-6 pl-24 md:pl-28 pr-6 overflow-hidden">
    <!-- Main Workspace Grid -->
    <div class="flex-1 flex flex-col lg:flex-row gap-6 relative z-10">
      
      <!-- Left HUD Panel: Diagnostics & Step description -->
      <div class="w-full lg:w-96 flex flex-col gap-6 shrink-0 relative z-20">
        <!-- Telemetry Status readouts -->
        <div class="glass-panel border border-cyan-500/20 p-4 rounded-xl font-mono text-[9px] text-cyan-400/50 flex justify-between">
          <div>TELEMETRY_LINK: SECURE</div>
          <div>REF_ANATOMY_MAPPED: TRUE</div>
          <div class="text-cyan-300 animate-pulse">● LIVE_FEED</div>
        </div>

        <!-- Stage Info card -->
        <InformationCard />

        <!-- Quick Tips or MR instructions -->
        <div class="glass-panel border border-cyan-500/10 p-4 rounded-xl text-[10px] text-slate-400 leading-relaxed">
          <span class="text-cyan-400 font-bold uppercase block mb-1">{{ store.t('tips_title') }}</span>
          <p>
            {{ store.t('tips_desc') }}
          </p>
        </div>
      </div>

      <!-- Center & Right: 3D Hologram Area -->
      <div class="flex-grow flex flex-col gap-6 min-h-[450px] lg:min-h-0 relative">
        <div class="flex-1 relative">
          <!-- 3D Canvas component -->
          <Viewer3D />

          <!-- Overlay warnings indicator (flashing hazard icon on high smoke steps) -->
          <div 
            v-if="store.currentOrganIndex >= 4" 
            class="absolute top-4 left-4 z-10 flex items-center gap-2 px-3 py-1.5 bg-rose-950/80 border border-rose-500/40 rounded-lg text-rose-400 font-mono text-[10px] animate-pulse"
          >
            <AlertTriangle class="w-4 h-4" />
            <span>{{ store.t('critical_toxin') }}</span>
          </div>
        </div>
        
        <!-- Timeline Media Stepper at the bottom of the viewer -->
        <div class="flex justify-center w-full">
          <Timeline />
        </div>
      </div>
    </div>

    <!-- Floating Organ Information Slide-over Panel -->
    <FloatingPanel />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useSimulationStore } from '@/stores/simulation'
import Viewer3D from '@/components/Viewer3D.vue'
import Timeline from '@/components/Timeline.vue'
import InformationCard from '@/components/InformationCard.vue'
import FloatingPanel from '@/components/FloatingPanel.vue'
import { AlertTriangle } from 'lucide-vue-next'

const store = useSimulationStore()

onMounted(() => {
  // Always stop timeline auto-play when entering this page, starting fresh
  store.resetSimulation()
})
</script>
