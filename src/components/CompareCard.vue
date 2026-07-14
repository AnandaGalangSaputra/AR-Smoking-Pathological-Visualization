<template>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-5xl">
    <!-- Left Column: Healthy Organ Diagnostics -->
    <div class="glass-panel border border-emerald-500/20 hover:border-emerald-500/40 p-6 rounded-2xl relative shadow-[0_4px_30px_rgba(16,185,129,0.05)] transition-all">
      <!-- Decor corners (Healthy Green) -->
      <div class="tech-corner tech-corner-tl border-emerald-400"></div>
      <div class="tech-corner tech-corner-tr border-emerald-400"></div>
      <div class="tech-corner tech-corner-bl border-emerald-400"></div>
      <div class="tech-corner tech-corner-br border-emerald-400"></div>

      <!-- Header -->
      <div class="flex items-center justify-between border-b border-emerald-500/10 pb-3 mb-4">
        <div>
          <span class="text-[9px] font-mono text-emerald-400 uppercase tracking-widest block">TELEMETRY_REF_A</span>
          <h3 class="font-hud text-lg font-bold text-emerald-400 uppercase tracking-wider glow-text-healthy">
            {{ store.t('healthy_state') }}
          </h3>
        </div>
        <div class="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
          <Heart class="w-4 h-4" />
        </div>
      </div>

      <!-- Stats Grid -->
      <div class="space-y-4 font-mono">
        <div v-for="(val, key) in organ.stats.healthy" :key="key" class="bg-slate-950/40 border border-emerald-500/5 p-3 rounded">
          <div class="text-[9px] text-slate-500 uppercase">{{ store.t(key) }}</div>
          <div class="text-sm font-bold text-emerald-300 mt-0.5">{{ val }}</div>
          
          <!-- Mock visual bar -->
          <div class="w-full bg-slate-900 h-1 rounded-full overflow-hidden mt-2">
            <div class="h-full bg-emerald-400 w-full"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- Right Column: Smoker Organ Pathologies -->
    <div class="glass-panel border border-rose-500/20 hover:border-rose-500/40 p-6 rounded-2xl relative shadow-[0_4px_30px_rgba(244,63,94,0.05)] transition-all">
      <!-- Decor corners (Danger Red) -->
      <div class="tech-corner tech-corner-tl border-rose-400"></div>
      <div class="tech-corner tech-corner-tr border-rose-400"></div>
      <div class="tech-corner tech-corner-bl border-rose-400"></div>
      <div class="tech-corner tech-corner-br border-rose-400"></div>

      <!-- Header -->
      <div class="flex items-center justify-between border-b border-rose-500/10 pb-3 mb-4">
        <div>
          <span class="text-[9px] font-mono text-rose-400 uppercase tracking-widest block">TELEMETRY_REF_B</span>
          <h3 class="font-hud text-lg font-bold text-rose-400 uppercase tracking-wider glow-text-danger">
            {{ store.t('smoker_state') }}
          </h3>
        </div>
        <div class="w-8 h-8 rounded-full bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400">
          <Flame class="w-4 h-4" />
        </div>
      </div>

      <!-- Stats Grid -->
      <div class="space-y-4 font-mono">
        <div v-for="(val, key) in organ.stats.smoker" :key="key" class="bg-slate-950/40 border border-rose-500/5 p-3 rounded">
          <div class="text-[9px] text-slate-500 uppercase">{{ store.t(key) }}</div>
          <div class="text-sm font-bold text-rose-300 mt-0.5">{{ val }}</div>
          
          <!-- Mock visual bar (usually degraded size) -->
          <div class="w-full bg-slate-900 h-1 rounded-full overflow-hidden mt-2">
            <div 
              class="h-full bg-rose-500 transition-all duration-500"
              :style="{ width: getDeclinePercent(key) }"
            ></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineProps } from 'vue'
import { useSimulationStore } from '@/stores/simulation'
import { Heart, Flame } from 'lucide-vue-next'

const store = useSimulationStore()

const props = defineProps({
  organ: {
    type: Object,
    required: true
  }
})

// Custom display decline width
const getDeclinePercent = (key) => {
  if (key === 'oxygenLevel' || key === 'tasteSensitivity' || key === 'ciliaryClearance') return '35%'
  if (key === 'bloodFlow' || key === 'lungCapacity' || key === 'cardiacOutput') return '60%'
  return '90%' // default high decay warning width
}
</script>
