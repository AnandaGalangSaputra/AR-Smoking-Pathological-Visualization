<template>
  <aside class="fixed top-24 left-6 z-50 flex flex-col gap-6 select-none">
    <!-- Navigation Panel -->
    <div class="glass-panel p-4 flex flex-col items-center gap-4 rounded-xl border border-cyan-500/20 shadow-lg">
      <div class="text-[8px] font-mono text-cyan-300/40 rotate-90 my-2 tracking-[0.2em]">DECK_NAV</div>
      <div class="w-8 h-px bg-cyan-500/25"></div>

      <!-- Welcome Icon Button -->
      <button 
        @click="navigate('welcome')"
        :class="[
          'relative w-10 h-10 flex items-center justify-center border transition-all duration-300 rounded cursor-pointer',
          store.currentPage === 'welcome' 
            ? 'border-cyan-400 bg-cyan-500/20 text-cyan-400 glow-shadow-cyan' 
            : 'border-cyan-500/10 text-slate-400 hover:border-cyan-400/50 hover:text-cyan-400'
        ]"
        title="Welcome Screen"
      >
        <Home class="w-5 h-5" />
        <div class="tech-corner tech-corner-tl opacity-40"></div>
        <div class="tech-corner tech-corner-br opacity-40"></div>
      </button>

      <!-- Tracking Icon Button -->
      <button 
        @click="navigate('tracking')"
        :class="[
          'relative w-10 h-10 flex items-center justify-center border transition-all duration-300 rounded cursor-pointer',
          store.currentPage === 'tracking' 
            ? 'border-cyan-400 bg-cyan-500/20 text-cyan-400 glow-shadow-cyan' 
            : 'border-cyan-500/10 text-slate-400 hover:border-cyan-400/50 hover:text-cyan-400'
        ]"
        title="Body Tracking Calibrator"
      >
        <ScanFace class="w-5 h-5" />
        <div class="tech-corner tech-corner-tl opacity-40"></div>
        <div class="tech-corner tech-corner-br opacity-40"></div>
      </button>

      <!-- Simulation Icon Button -->
      <button 
        @click="navigate('simulation')"
        :class="[
          'relative w-10 h-10 flex items-center justify-center border transition-all duration-300 rounded cursor-pointer',
          store.currentPage === 'simulation' 
            ? 'border-cyan-400 bg-cyan-500/20 text-cyan-400 glow-shadow-cyan' 
            : 'border-cyan-500/10 text-slate-400 hover:border-cyan-400/50 hover:text-cyan-400'
        ]"
        title="3D Smoking Simulation"
      >
        <Activity class="w-5 h-5" />
        <div class="tech-corner tech-corner-tl opacity-40"></div>
        <div class="tech-corner tech-corner-br opacity-40"></div>
      </button>

      <!-- Compare Icon Button -->
      <button 
        @click="navigate('compare')"
        :class="[
          'relative w-10 h-10 flex items-center justify-center border transition-all duration-300 rounded cursor-pointer',
          store.currentPage === 'compare' 
            ? 'border-cyan-400 bg-cyan-500/20 text-cyan-400 glow-shadow-cyan' 
            : 'border-cyan-500/10 text-slate-400 hover:border-cyan-400/50 hover:text-cyan-400'
        ]"
        title="Pathological Comparison View"
      >
        <Columns2 class="w-5 h-5" />
        <div class="tech-corner tech-corner-tl opacity-40"></div>
        <div class="tech-corner tech-corner-br opacity-40"></div>
      </button>

      <!-- Results Icon Button -->
      <button 
        @click="navigate('results')"
        :class="[
          'relative w-10 h-10 flex items-center justify-center border transition-all duration-300 rounded cursor-pointer',
          store.currentPage === 'results' 
            ? 'border-cyan-400 bg-cyan-500/20 text-cyan-400 glow-shadow-cyan' 
            : 'border-cyan-500/10 text-slate-400 hover:border-cyan-400/50 hover:text-cyan-400'
        ]"
        title="Simulation Diagnostics Summary"
      >
        <FileBarChart2 class="w-5 h-5" />
        <div class="tech-corner tech-corner-tl opacity-40"></div>
        <div class="tech-corner tech-corner-br opacity-40"></div>
      </button>
    </div>

    <!-- Actions Panel -->
    <div class="glass-panel p-4 flex flex-col items-center gap-4 rounded-xl border border-cyan-500/20">
      <!-- Volume Toggle -->
      <button 
        @click="toggleAudio"
        class="w-10 h-10 flex items-center justify-center border border-cyan-500/10 hover:border-cyan-400/50 text-slate-400 hover:text-cyan-400 rounded transition-all cursor-pointer"
        :title="audioEnabled ? 'Mute Sounds' : 'Unmute Sounds'"
      >
        <Volume2 v-if="audioEnabled" class="w-5 h-5 text-cyan-400" />
        <VolumeX v-else class="w-5 h-5" />
      </button>

      <!-- Reset Simulation -->
      <button 
        @click="resetTelemetry"
        class="w-10 h-10 flex items-center justify-center border border-cyan-500/10 hover:border-rose-500/50 text-slate-400 hover:text-rose-400 rounded transition-all cursor-pointer"
        title="Reset Telemetry Data"
      >
        <RefreshCw class="w-5 h-5" />
      </button>
    </div>
  </aside>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useSimulationStore } from '@/stores/simulation'
import { 
  Home, 
  ScanFace, 
  Activity, 
  Columns2, 
  FileBarChart2, 
  Volume2, 
  VolumeX, 
  RefreshCw 
} from 'lucide-vue-next'

const router = useRouter()
const store = useSimulationStore()
const audioEnabled = ref(true)

const navigate = (pageName) => {
  store.setPage(pageName)
  router.push(pageName === 'welcome' ? '/' : `/${pageName}`)
}

const toggleAudio = () => {
  audioEnabled.value = !audioEnabled.value
}

const resetTelemetry = () => {
  store.resetSimulation()
  store.resetTracking()
  navigate('welcome')
}
</script>
