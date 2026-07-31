<template>
  <div class="min-h-screen w-full relative bg-slate-950 flex items-center justify-center pr-6 pb-6 pl-24 md:pl-28 pt-24 overflow-hidden">
    <!-- Main Diagnostics Container -->
    <div class="relative max-w-3xl w-full glass-panel border border-cyan-500/30 p-8 md:p-10 rounded-3xl flex flex-col items-center shadow-[0_0_50px_rgba(0,240,255,0.1)] z-10">
      <!-- Tech Corners -->
      <div class="tech-corner tech-corner-tl border-cyan-400"></div>
      <div class="tech-corner tech-corner-tr border-cyan-400"></div>
      <div class="tech-corner tech-corner-bl border-cyan-400"></div>
      <div class="tech-corner tech-corner-br border-cyan-400"></div>

      <!-- Checked Badge -->
      <div class="relative w-16 h-16 mb-6 flex items-center justify-center">
        <div class="absolute inset-0 border border-emerald-500/30 rounded-full animate-ping"></div>
        <div class="absolute w-12 h-12 bg-emerald-500/10 rounded-full flex items-center justify-center border border-emerald-400/40">
          <CheckCircle2 class="w-7 h-7 text-emerald-400" />
        </div>
      </div>

      <!-- Screen Title -->
      <span class="text-[9px] font-mono text-emerald-400 tracking-[0.4em] uppercase mb-1 block">
        Telemetry Summary
      </span>
      <h2 class="font-hud text-2xl md:text-4xl font-black text-slate-100 uppercase tracking-wider mb-2 text-center glow-text-healthy">
        {{ store.t('simulation_completed') }}
      </h2>
      <p class="text-xs text-slate-400 font-mono mb-8 uppercase tracking-widest text-center">
        {{ store.t('all_stages') }}
      </p>

      <!-- Quitting Benefits Educational Timeline (Premium Touch) -->
      <div class="w-full space-y-4 mb-8">
        <h3 class="font-hud text-xs text-cyan-400 font-bold uppercase tracking-wider border-b border-cyan-500/10 pb-2 flex items-center gap-1.5 justify-center">
          <Heart class="w-4 h-4" />
          {{ store.t('recovery_timeline') }}
        </h3>
        
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-[10px]">
          <!-- Step 1 -->
          <div class="bg-slate-900/40 border border-cyan-500/10 p-3.5 rounded-lg relative">
            <div class="text-cyan-400 font-bold mb-1">{{ store.t('r_20m_title') }}</div>
            <p class="text-slate-300 leading-relaxed">
              {{ store.t('r_20m_desc') }}
            </p>
          </div>
          <!-- Step 2 -->
          <div class="bg-slate-900/40 border border-cyan-500/10 p-3.5 rounded-lg relative">
            <div class="text-cyan-400 font-bold mb-1">{{ store.t('r_12h_title') }}</div>
            <p class="text-slate-300 leading-relaxed">
              {{ store.t('r_12h_desc') }}
            </p>
          </div>
          <!-- Step 3 -->
          <div class="bg-slate-900/40 border border-cyan-500/10 p-3.5 rounded-lg relative">
            <div class="text-cyan-400 font-bold mb-1">{{ store.t('r_9m_title') }}</div>
            <p class="text-slate-300 leading-relaxed">
              {{ store.t('r_9m_desc') }}
            </p>
          </div>
        </div>
      </div>

      <!-- Summary Diagnostic Report (Mock text) -->
      <div class="bg-rose-950/10 border border-rose-500/15 p-5 rounded-xl text-center w-full max-w-xl mb-8">
        <div class="text-rose-400 font-hud text-[11px] font-bold uppercase tracking-wider mb-2 flex items-center justify-center gap-1.5">
          <AlertOctagon class="w-4 h-4" />
          {{ store.t('pathology_diagnosis') }}
        </div>
        <p class="text-xs text-slate-300 leading-relaxed font-sans max-w-md mx-auto">
          {{ store.t('pathology_desc') }}
        </p>
      </div>

      <!-- Action Button -->
      <div class="flex gap-4">
        <button 
          @click="restartSimulation"
          class="relative px-8 py-3.5 bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400 text-cyan-400 font-hud font-bold tracking-widest text-xs uppercase rounded transition-all glow-shadow-cyan flex items-center justify-center gap-2 cursor-pointer"
        >
          <RotateCcw class="w-4 h-4" />
          {{ store.t('restart_session') }}
          <div class="tech-corner tech-corner-tl opacity-60"></div>
          <div class="tech-corner tech-corner-br opacity-60"></div>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useSimulationStore } from '@/stores/simulation'
import { CheckCircle2, RotateCcw, Heart, AlertOctagon } from 'lucide-vue-next'

const router = useRouter()
const store = useSimulationStore()

const restartSimulation = () => {
  store.resetSimulation()
  store.resetTracking()
  store.setPage('welcome')
  router.push('/')
}
</script>
