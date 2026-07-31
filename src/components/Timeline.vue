<template>
  <div class="glass-panel border border-cyan-500/20 px-6 py-4 rounded-xl flex flex-col md:flex-row items-center justify-between gap-6 max-w-4xl w-full">
    <!-- Playback Control Deck -->
    <div class="flex items-center gap-4">
      <!-- Step Back -->
      <button 
        @click="store.prevStep"
        :disabled="store.isFirstStep"
        class="w-10 h-10 border border-cyan-500/10 hover:border-cyan-400/50 text-slate-400 hover:text-cyan-400 disabled:opacity-30 disabled:hover:border-cyan-500/10 disabled:hover:text-slate-400 rounded flex items-center justify-center transition-all cursor-pointer"
        title="Previous Stage"
      >
        <ChevronLeft class="w-5 h-5" />
      </button>

      <!-- Play / Pause -->
      <button 
        @click="store.toggleSimulation"
        class="w-12 h-12 border border-cyan-400/30 hover:border-cyan-400 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 rounded-full flex items-center justify-center transition-all shadow-[0_0_15px_rgba(0,240,255,0.1)] hover:shadow-[0_0_20px_rgba(0,240,255,0.3)] cursor-pointer"
        :title="store.isSimulating ? 'Pause Simulation' : 'Start Simulation'"
      >
        <Pause v-if="store.isSimulating" class="w-6 h-6 fill-current" />
        <Play v-else class="w-6 h-6 fill-current translate-x-0.5" />
      </button>

      <!-- Step Forward -->
      <button 
        @click="store.nextStep"
        class="w-10 h-10 border border-cyan-500/10 hover:border-cyan-400/50 text-slate-400 hover:text-cyan-400 rounded flex items-center justify-center transition-all cursor-pointer"
        title="Next Stage"
      >
        <ChevronRight class="w-5 h-5" />
      </button>
    </div>

    <!-- Core Interactive Stepper Path -->
    <div class="flex-grow flex items-center justify-between relative px-4 w-full md:w-auto overflow-x-auto md:overflow-x-visible pb-2 md:pb-0">
      <!-- Background linking line -->
      <div class="absolute left-12 right-12 top-1/2 -translate-y-1/2 h-[2px] bg-slate-800 z-0">
        <!-- Progress fill line -->
        <div 
          class="h-full bg-gradient-to-r from-cyan-400 to-rose-500 transition-all duration-500"
          :style="{ width: `${progressPercent}%` }"
        ></div>
      </div>

      <!-- Node Indicators -->
      <button 
        v-for="(organ, index) in store.organs" 
        :key="organ.id"
        @click="selectStep(index)"
        class="relative flex flex-col items-center gap-2 group focus:outline-none z-10 cursor-pointer"
      >
        <!-- Connector circle -->
        <div 
          :class="[
            'w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300',
            index === store.currentOrganIndex 
              ? 'border-cyan-400 bg-slate-950 scale-110 shadow-[0_0_12px_rgba(0,240,255,0.7)]' 
              : index < store.currentOrganIndex 
                ? 'border-cyan-500/55 bg-cyan-400/30' 
                : 'border-slate-700 bg-slate-900 group-hover:border-cyan-500/40'
          ]"
        >
          <!-- Active inner pulse dot -->
          <div 
            v-if="index === store.currentOrganIndex" 
            class="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"
          ></div>
        </div>

        <!-- Node Label -->
        <span 
          :class="[
            'text-[9px] font-mono tracking-wider uppercase font-bold transition-all duration-300',
            index === store.currentOrganIndex 
              ? 'text-cyan-300 text-glow-cyan' 
              : index < store.currentOrganIndex 
                ? 'text-cyan-400/60' 
                : 'text-slate-500 group-hover:text-slate-400'
          ]"
        >
          {{ organ.id.replace('-lung', '').toUpperCase() }}
        </span>
      </button>
    </div>

    <!-- Mode Badge & Speed controls -->
    <div class="flex items-center gap-4 border-t border-cyan-500/10 md:border-t-0 pt-4 md:pt-0 w-full md:w-auto justify-between md:justify-end">
      <!-- Speed selector -->
      <div class="flex items-center gap-2 bg-slate-950/40 border border-cyan-500/10 p-1 rounded font-mono text-[9px]">
        <button 
          v-for="spd in [1, 2]" 
          :key="spd"
          @click="setSpeed(spd)"
          :class="[
            'px-2 py-1 rounded transition-all font-bold cursor-pointer',
            store.simulationSpeed === spd 
              ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' 
              : 'text-slate-500 hover:text-slate-300'
          ]"
        >
          {{ spd }}X
        </button>
      </div>

      <!-- Quick Reset simulation step -->
      <button 
        @click="store.resetSimulation"
        class="flex items-center gap-1.5 px-3 py-1.5 border border-cyan-500/15 hover:border-rose-500/30 text-[9px] font-mono text-slate-400 hover:text-rose-400 rounded transition-all uppercase cursor-pointer"
      >
        <RotateCcw class="w-3.5 h-3.5" />
        RESET
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed, watch, onMounted, onUnmounted } from 'vue'
import { useSimulationStore } from '@/stores/simulation'
import { ChevronLeft, ChevronRight, Play, Pause, RotateCcw } from 'lucide-vue-next'

const store = useSimulationStore()

// Audio Setup
let inhaleAudio = null
let crackleAudio = null

onMounted(() => {
  inhaleAudio = new Audio('/audio/inhale.mp3')
  crackleAudio = new Audio('/audio/dragon-studio-fire-crackling-356123.mp3')
  crackleAudio.loop = true
})

onUnmounted(() => {
  if (crackleAudio) crackleAudio.pause()
  if (inhaleAudio) inhaleAudio.pause()
})

watch(() => store.isSimulating, (isSim) => {
  if (!crackleAudio) return
  if (isSim) {
    crackleAudio.play().catch(e => console.warn('Audio playback prevented by browser'))
  } else {
    crackleAudio.pause()
  }
})

watch(() => store.currentOrganIndex, (idx) => {
  if (!inhaleAudio) return
  // Play inhale at mouth stage (1) and lungs stage (3,4)
  if (idx === 1 || idx >= 3) {
     inhaleAudio.currentTime = 0
     inhaleAudio.play().catch(e => console.warn('Audio playback prevented by browser'))
  }
})

const progressPercent = computed(() => {
  const total = store.organs.length - 1
  if (total <= 0) return 0
  return (store.currentOrganIndex / total) * 100
})

const selectStep = (index) => {
  store.pauseSimulation()
  store.setOrganIndex(index)
}

const setSpeed = (spd) => {
  store.simulationSpeed = spd
  // If active, restart simulation loop with new duration
  if (store.isSimulating) {
    store.pauseSimulation()
    store.startSimulation()
  }
}
</script>
