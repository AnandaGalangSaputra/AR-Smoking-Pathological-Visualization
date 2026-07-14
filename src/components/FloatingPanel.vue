<template>
  <Transition name="fade">
    <div 
      v-if="store.showInfoPanel && store.selectedOrgan" 
      class="fixed inset-0 lg:inset-auto lg:top-24 lg:right-6 lg:bottom-24 w-full lg:w-96 z-40 p-4 lg:p-0"
    >
      <div 
        class="h-full w-full glass-panel border border-cyan-500/30 rounded-2xl flex flex-col shadow-[0_10px_40px_rgba(0,240,255,0.1)] overflow-hidden relative"
      >
        <!-- Tech Corners -->
        <div class="tech-corner tech-corner-tl border-cyan-400"></div>
        <div class="tech-corner tech-corner-tr border-cyan-400"></div>
        <div class="tech-corner tech-corner-bl border-cyan-400"></div>
        <div class="tech-corner tech-corner-br border-cyan-400"></div>

        <!-- Panel Header -->
        <div class="p-5 border-b border-cyan-500/20 flex justify-between items-start bg-slate-900/40">
          <div>
            <span class="text-[9px] font-mono text-cyan-400 uppercase tracking-widest block mb-1">
              {{ store.t('anatomical_diagnostics') }} // {{ organ.id.toUpperCase() }}
            </span>
            <h2 class="font-hud text-lg font-black text-slate-100 uppercase leading-tight tracking-wider">
              {{ organ.name }}
            </h2>
          </div>
          <button 
            @click="store.closeInfoPanel" 
            class="p-1 rounded border border-cyan-500/10 hover:border-cyan-400/50 hover:bg-cyan-500/10 text-slate-400 hover:text-cyan-400 transition-all cursor-pointer"
          >
            <X class="w-4 h-4" />
          </button>
        </div>

        <!-- Panel Scrollable Body -->
        <div class="flex-1 overflow-y-auto p-5 space-y-6 scrollbar-thin scrollbar-thumb-cyan-500/20 scrollbar-track-transparent">
          <!-- Anatomical Function -->
          <div>
            <h3 class="text-xs font-hud text-cyan-400 font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <ShieldAlert class="w-3.5 h-3.5" />
              {{ store.t('phys_function') }}
            </h3>
            <p class="text-slate-300 text-xs leading-relaxed">
              {{ organ.function }}
            </p>
          </div>

          <!-- Smoking Effects -->
          <div class="bg-rose-950/20 border border-rose-500/15 p-4 rounded-lg">
            <h3 class="text-xs font-hud text-rose-400 font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Flame class="w-3.5 h-3.5 animate-pulse" />
              {{ store.t('smoking_pathology') }}
            </h3>
            <p class="text-slate-300 text-xs leading-relaxed">
              {{ organ.smokingEffects }}
            </p>
          </div>

          <!-- Diseases List -->
          <div>
            <h3 class="text-xs font-hud text-cyan-400 font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <AlertOctagon class="w-3.5 h-3.5" />
              {{ store.t('pathology_risk') }}
            </h3>
            <ul class="space-y-1.5">
              <li 
                v-for="(disease, idx) in organ.diseases" 
                :key="idx" 
                class="text-xs text-slate-300 flex items-start gap-2"
              >
                <span class="w-1.5 h-1.5 bg-rose-500 rounded-full mt-1.5 shrink-0"></span>
                <span>{{ disease }}</span>
              </li>
            </ul>
          </div>

          <!-- Telemetry Compare Grid (Mini dashboard) -->
          <div>
            <h3 class="text-xs font-hud text-cyan-400 font-bold uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Activity class="w-3.5 h-3.5" />
              {{ store.t('diagnostic_metrics') }}
            </h3>
            <div class="grid grid-cols-2 gap-3">
              <div 
                v-for="(val, label) in organ.stats.smoker" 
                :key="label" 
                class="bg-slate-950/40 border border-cyan-500/10 p-2.5 rounded font-mono text-[10px]"
              >
                <div class="text-slate-500 uppercase text-[8px] mb-0.5">{{ store.t(label) }}</div>
                <div class="text-rose-400 font-bold uppercase leading-none">{{ val }}</div>
                <div class="text-slate-600 text-[8px] mt-1 border-t border-cyan-500/5 pt-1 flex justify-between">
                  <span>REF_NORM</span>
                  <span class="text-emerald-400">{{ organ.stats.healthy[label] }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Action footer (Compare trigger) -->
        <div class="p-4 border-t border-cyan-500/20 bg-slate-900/40 flex justify-stretch">
          <button 
            @click="triggerCompare" 
            class="flex-1 py-2.5 border border-cyan-400 hover:bg-cyan-500/20 text-cyan-400 rounded-lg text-xs font-hud font-bold tracking-wider transition-all flex items-center justify-center gap-2 glow-shadow-cyan cursor-pointer"
          >
            <Columns2 class="w-4 h-4" />
            {{ store.t('compare_mode') }}
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useSimulationStore } from '@/stores/simulation'
import { X, ShieldAlert, Flame, AlertOctagon, Activity, Columns2 } from 'lucide-vue-next'

const store = useSimulationStore()
const router = useRouter()

const organ = computed(() => {
  const data = store.selectedOrgan
  if (!data) return {}
  const localData = store.locale === 'id' ? data.id_local : data.en
  return {
    id: data.id,
    stats: data.stats,
    ...localData
  }
})

const triggerCompare = () => {
  store.closeInfoPanel()
  store.setPage('compare')
  router.push('/compare')
}
</script>
