<template>
  <header class="fixed top-0 left-0 w-full z-50 glass-panel border-b border-cyan-500/20 px-6 py-4 flex justify-between items-center">
    <!-- Top-left: Title & Branding -->
    <div class="flex items-center gap-3">
      <div class="relative w-8 h-8 border border-cyan-400 flex items-center justify-center glow-shadow-cyan">
        <div class="absolute w-2 h-2 bg-cyan-400"></div>
        <div class="tech-corner tech-corner-tl"></div>
        <div class="tech-corner tech-corner-tr"></div>
        <div class="tech-corner tech-corner-bl"></div>
        <div class="tech-corner tech-corner-br"></div>
      </div>
      <div>
        <h1 class="font-hud text-lg md:text-xl font-black tracking-wider text-cyan-400 uppercase glow-text-cyan m-0 p-0 leading-none">
          {{ store.t('welcome_title_1') }} {{ store.t('welcome_title_2') }}
        </h1>
        <p class="text-[9px] font-mono text-cyan-300/60 uppercase tracking-widest leading-none mt-1">
          Holographic Medical AR System // v3.12.0
        </p>
      </div>
    </div>

    <!-- Top-right: Telemetry / Status indicators -->
    <div class="flex items-center gap-6 text-xs font-mono">
      <!-- Language Switcher -->
      <div class="flex items-center gap-1 bg-slate-950/60 border border-cyan-500/25 p-1 rounded text-[9px] font-mono">
        <button 
          @click="store.setLocale('en')"
          :class="[
            'px-2 py-0.5 rounded font-bold cursor-pointer transition-all',
            store.locale === 'en' ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' : 'text-slate-500 hover:text-slate-300'
          ]"
        >
          EN
        </button>
        <button 
          @click="store.setLocale('id')"
          :class="[
            'px-2 py-0.5 rounded font-bold cursor-pointer transition-all',
            store.locale === 'id' ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' : 'text-slate-500 hover:text-slate-300'
          ]"
        >
          ID
        </button>
      </div>

      <!-- Divider -->
      <div class="hidden md:block w-px h-8 bg-cyan-500/20"></div>

      <!-- Active Mode Indicators -->
      <div class="hidden md:flex flex-col text-right">
        <span class="text-[9px] text-slate-400 uppercase">TELEMETRY_LINK</span>
        <span class="text-cyan-400 font-bold flex items-center gap-1 justify-end">
          <span class="w-1.5 h-1.5 bg-green-400 rounded-full animate-ping"></span>
          ONLINE_SYNC
        </span>
      </div>

      <!-- Divider -->
      <div class="hidden sm:block w-px h-8 bg-cyan-500/20"></div>

      <!-- Time and Frame rate -->
      <div class="hidden sm:flex flex-col text-right">
        <span class="text-[9px] text-slate-400 uppercase">SYS_TIME</span>
        <span class="text-cyan-300 font-semibold">{{ timeString }}</span>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useSimulationStore } from '@/stores/simulation'

const store = useSimulationStore()
const timeString = ref('00:00:00')
let timeInterval = null

const updateTime = () => {
  const now = new Date()
  timeString.value = now.toTimeString().split(' ')[0]
}

onMounted(() => {
  updateTime()
  timeInterval = setInterval(updateTime, 1000)
})

onUnmounted(() => {
  if (timeInterval) clearInterval(timeInterval)
})
</script>
