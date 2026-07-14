<template>
  <Transition name="fade">
    <div v-if="visible" class="fixed inset-0 z-[100] bg-slate-950 flex flex-col items-center justify-center p-6">
      <!-- Grid Background -->
      <div class="grid-overlay opacity-20"></div>

      <div class="relative max-w-md w-full glass-panel border border-cyan-500/30 p-8 rounded-xl flex flex-col items-center shadow-[0_0_50px_rgba(0,240,255,0.1)]">
        <!-- Tech Corners -->
        <div class="tech-corner tech-corner-tl border-cyan-400"></div>
        <div class="tech-corner tech-corner-tr border-cyan-400"></div>
        <div class="tech-corner tech-corner-bl border-cyan-400"></div>
        <div class="tech-corner tech-corner-br border-cyan-400"></div>

        <!-- Scanning HUD Circle -->
        <div class="relative w-24 h-24 mb-8 flex items-center justify-center">
          <div class="absolute inset-0 border-2 border-dashed border-cyan-400/30 rounded-full animate-[spin_10s_linear_infinite]"></div>
          <div class="absolute inset-2 border border-cyan-400/60 rounded-full animate-[spin_4s_linear_infinite_reverse]"></div>
          <div class="absolute inset-4 bg-cyan-500/10 rounded-full flex items-center justify-center">
            <Radio class="w-8 h-8 text-cyan-400 animate-pulse" />
          </div>
        </div>

        <!-- Title -->
        <h2 class="font-hud text-lg font-bold tracking-[0.2em] text-cyan-400 uppercase text-center mb-1">
          Booting Simulation
        </h2>
        <span class="text-[9px] font-mono text-cyan-300/40 uppercase tracking-widest mb-6">
          Calibrating Volumetric Matrices
        </span>

        <!-- Progress Bar -->
        <div class="w-full bg-cyan-950/40 h-2 border border-cyan-500/20 rounded-full overflow-hidden mb-6 relative">
          <div 
            class="h-full bg-gradient-to-r from-cyan-500 to-teal-400 transition-all duration-200"
            :style="{ width: `${progress}%` }"
          ></div>
        </div>

        <div class="flex justify-between w-full text-[10px] font-mono text-cyan-300 mb-6">
          <span>STATUS: {{ statusMessage }}</span>
          <span class="glow-text-cyan">{{ Math.round(progress) }}%</span>
        </div>

        <!-- Fake Diagnostic Log lines -->
        <div class="w-full bg-black/40 border border-cyan-500/10 rounded p-3 text-[9px] font-mono text-cyan-400/50 space-y-1 h-20 overflow-hidden text-left">
          <div v-for="(log, idx) in logs" :key="idx" class="truncate">
            {{ log }}
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { ref, onMounted, defineProps, defineEmits, watch } from 'vue'
import { Radio } from 'lucide-vue-next'

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['loaded'])

const progress = ref(0)
const statusMessage = ref('INITIALIZING')
const logs = ref([])

const possibleLogs = [
  'Connecting local WebGL engine context...',
  'Parsing anatomical model placeholders...',
  'Compiling custom volumetric smoke vertex shaders...',
  'Loading internal JSON pathology database...',
  'Mapping body tracking skeleton targets...',
  'Pre-caching medical diagnostics descriptors...',
  'Opening active telemetry feeds... linked.',
  'Holographic projector buffer calibrated.'
]

let animationInterval = null

const startLoading = () => {
  progress.value = 0
  logs.value = ['Initializing MR loading cycle...']
  statusMessage.value = 'SYS_BOOT'
  
  if (animationInterval) clearInterval(animationInterval)
  
  let currentLogIdx = 0
  animationInterval = setInterval(() => {
    if (progress.value < 100) {
      progress.value += Math.random() * 8 + 3
      if (progress.value > 100) progress.value = 100
      
      // Randomly update status message based on progress
      if (progress.value < 30) {
        statusMessage.value = 'PARSING_GLB_SLOTS'
      } else if (progress.value < 65) {
        statusMessage.value = 'COMPILING_SHADERS'
      } else if (progress.value < 90) {
        statusMessage.value = 'MAPPING_TELEMETRY'
      } else {
        statusMessage.value = 'READY'
      }

      // Add a log sometimes
      if (Math.random() > 0.4 && currentLogIdx < possibleLogs.length) {
        logs.value.push(`> ${possibleLogs[currentLogIdx]}`)
        currentLogIdx++
      }
    } else {
      clearInterval(animationInterval)
      emit('loaded')
    }
  }, 150)
}

watch(() => props.visible, (newVal) => {
  if (newVal) {
    startLoading()
  }
})

onMounted(() => {
  if (props.visible) {
    startLoading()
  }
})
</script>
