<template>
  <div class="min-h-screen w-full relative bg-slate-950 flex flex-col pt-24 pb-6 pl-24 md:pl-28 pr-6 overflow-hidden">
    <!-- Header Controls -->
    <div class="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-cyan-500/10 pb-4 mb-6">
      <div>
        <span class="text-[9px] font-mono text-cyan-400 uppercase tracking-widest block mb-1">
          {{ store.t('comparative_analysis') }}
        </span>
        <h2 class="font-hud text-xl font-black text-slate-100 uppercase tracking-wider">
          {{ store.t('split_screen') }}
        </h2>
      </div>

      <!-- Organ Selector dropdown -->
      <div class="flex items-center gap-3">
        <span class="text-xs font-mono text-slate-400 uppercase">{{ store.t('select_target') }}</span>
        <div class="relative">
          <select 
            v-model="selectedOrganId"
            class="appearance-none bg-slate-900 border border-cyan-500/30 hover:border-cyan-400 text-slate-200 text-xs font-hud uppercase tracking-wider py-2 pl-4 pr-10 rounded-lg cursor-pointer focus:outline-none transition-all"
            @change="updateActiveOrgan"
          >
            <option v-for="org in store.organs" :key="org.id" :value="org.id">
              {{ store.locale === 'id' ? org.id_local.name : org.en.name }}
            </option>
          </select>
          <div class="absolute inset-y-0 right-3 flex items-center pointer-events-none text-cyan-400">
            <ChevronDown class="w-4 h-4" />
          </div>
        </div>
      </div>
    </div>

    <!-- Comparative Visual Section -->
    <div class="relative z-10 flex-grow flex flex-col items-center justify-center gap-8">
      <!-- Side by Side Anatomy mock shapes -->
      <div class="flex justify-around items-center w-full max-w-2xl bg-slate-900/35 border border-cyan-500/5 p-6 rounded-2xl">
        <!-- Healthy representation (Green) -->
        <div class="flex flex-col items-center gap-2">
          <div class="relative w-20 h-20 bg-emerald-500/10 border-2 border-emerald-400 flex items-center justify-center rounded-full glow-shadow-healthy animate-pulse">
            <Heart class="w-8 h-8 text-emerald-400" />
            <div class="tech-corner tech-corner-tl border-emerald-400"></div>
            <div class="tech-corner tech-corner-br border-emerald-400"></div>
          </div>
          <span class="text-[9px] font-mono text-emerald-400 uppercase">SYS_REF_HEALTHY</span>
        </div>

        <!-- VS Divider -->
        <div class="font-hud text-xs text-slate-500 uppercase tracking-widest font-black">
          vs
        </div>

        <!-- Smoker representation (Red/Gray) -->
        <div class="flex flex-col items-center gap-2">
          <div class="relative w-20 h-20 bg-rose-500/10 border-2 border-rose-400 flex items-center justify-center rounded-full glow-shadow-danger">
            <Flame class="w-8 h-8 text-rose-400" />
            <div class="tech-corner tech-corner-tl border-rose-400"></div>
            <div class="tech-corner tech-corner-br border-rose-400"></div>
          </div>
          <span class="text-[9px] font-mono text-rose-400 uppercase">SYS_REF_PATHOGENIC</span>
        </div>
      </div>

      <!-- Compare Stats card -->
      <CompareCard :organ="activeOrgan" />

      <!-- Action buttons -->
      <div class="flex gap-4">
        <button 
          @click="navigateBack"
          class="px-6 py-2.5 border border-cyan-500/20 hover:border-cyan-400/50 bg-slate-900/60 text-slate-300 hover:text-cyan-400 font-hud text-xs font-bold tracking-wider rounded uppercase transition-all cursor-pointer"
        >
          {{ store.t('back_simulation') }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useSimulationStore } from '@/stores/simulation'
import CompareCard from '@/components/CompareCard.vue'
import { ChevronDown, Heart, Flame } from 'lucide-vue-next'

const router = useRouter()
const store = useSimulationStore()

// Bind select to current active timeline organ by default
const selectedOrganId = ref(store.currentOrgan.id)

const activeOrgan = computed(() => {
  const data = store.organs.find(o => o.id === selectedOrganId.value)
  if (!data) return {}
  const localData = store.locale === 'id' ? data.id_local : data.en
  return {
    id: data.id,
    stats: data.stats,
    ...localData
  }
})

const updateActiveOrgan = () => {
  const index = store.organs.findIndex(o => o.id === selectedOrganId.value)
  if (index !== -1) {
    store.setOrganIndex(index)
  }
}

const navigateBack = () => {
  store.setPage('simulation')
  router.push('/simulation')
}
</script>
