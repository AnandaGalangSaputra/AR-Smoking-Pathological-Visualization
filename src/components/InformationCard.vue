<template>
  <div class="glass-panel border border-cyan-500/20 p-5 rounded-xl relative max-w-sm w-full font-mono text-xs">
    <!-- Tech Corners -->
    <div class="glass-panel-decor tech-corner tech-corner-tl"></div>
    <div class="glass-panel-decor tech-corner tech-corner-tr"></div>
    <div class="glass-panel-decor tech-corner tech-corner-bl"></div>
    <div class="glass-panel-decor tech-corner tech-corner-br"></div>

    <!-- Title and Telemetry header -->
    <div class="flex items-center justify-between border-b border-cyan-500/10 pb-2 mb-3">
      <span class="text-[9px] text-cyan-400 uppercase tracking-wider font-bold">{{ store.t('timeline_telemetry') }}</span>
      <span class="text-[8px] text-slate-500">{{ store.t('stage').toUpperCase() }}_{{ store.currentOrganIndex + 1 }}/{{ store.organs.length }}</span>
    </div>

    <!-- Organ Name -->
    <div class="mb-4">
      <h3 class="font-hud text-base font-bold text-slate-100 uppercase leading-none">
        {{ organ.name }}
      </h3>
      <span class="text-[9px] text-cyan-300/60 uppercase tracking-widest mt-1 block">
        {{ organ.displayName }}
      </span>
    </div>

    <!-- Summary description -->
    <p class="text-slate-300 text-[11px] leading-relaxed mb-4">
      {{ organ.description }}
    </p>

    <!-- Rapid status telemetry diagnostics -->
    <div class="space-y-2 border-t border-cyan-500/10 pt-3">
      <div class="flex justify-between items-center text-[10px]">
        <span class="text-slate-500 uppercase">{{ store.t('sys_threat_lvl') }}</span>
        <span 
          class="font-bold px-2 py-0.5 rounded text-[9px]"
          :class="threatClass"
        >
          {{ threatLevel }}
        </span>
      </div>

      <div class="flex justify-between items-center text-[10px]">
        <span class="text-slate-500 uppercase">{{ store.t('primary_hazard') }}</span>
        <span class="text-rose-400 font-bold uppercase truncate max-w-[180px]" :title="primaryHazard">
          {{ primaryHazard }}
        </span>
      </div>
      
      <!-- Interactive details button -->
      <button 
        @click="store.selectOrgan(organ)"
        class="w-full mt-3 py-2 bg-cyan-500/10 hover:bg-cyan-500/25 border border-cyan-500/35 hover:border-cyan-400 rounded text-[10px] font-bold text-cyan-300 tracking-wider uppercase transition-all flex items-center justify-center gap-1.5 cursor-pointer"
      >
        <FileSearch class="w-3.5 h-3.5" />
        {{ store.t('open_pathology') }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useSimulationStore } from '@/stores/simulation'
import { FileSearch } from 'lucide-vue-next'

const store = useSimulationStore()

const organ = computed(() => {
  const data = store.currentOrgan
  if (!data) return {}
  const localData = store.locale === 'id' ? data.id_local : data.en
  return {
    id: data.id,
    stats: data.stats,
    ...localData
  }
})

const threatLevel = computed(() => {
  if (organ.value.id === 'healthy-lung') return 'ZERO'
  if (organ.value.id === 'head') return 'ELEVATED'
  if (organ.value.id === 'mouth' || organ.value.id === 'throat') return 'HIGH'
  return 'CRITICAL'
})

const threatClass = computed(() => {
  if (threatLevel.value === 'ZERO') return 'bg-emerald-950 text-emerald-400 border border-emerald-500/30'
  if (threatLevel.value === 'ELEVATED') return 'bg-amber-950 text-amber-400 border border-amber-500/30'
  if (threatLevel.value === 'HIGH') return 'bg-orange-950 text-orange-400 border border-orange-500/30'
  return 'bg-rose-950 text-rose-400 border border-rose-500/30 animate-pulse'
})

const primaryHazard = computed(() => {
  if (organ.value.id === 'healthy-lung') return 'NONE_DETECTED'
  if (organ.value.id === 'head') return 'VASOCONSTRICTION / HYPOXIA'
  if (organ.value.id === 'mouth') return 'MUCOSAL CARCINOGENESIS'
  if (organ.value.id === 'throat') return 'CILIARY PARALYSIS'
  if (organ.value.id === 'damaged-lung') return 'PULMONARY EMPHYSEMA'
  if (organ.value.id === 'heart') return 'MYOCARDIAL STRAIN'
  return 'GENERIC_TOXIN_EXPOSURE'
})
</script>
