<template>
  <div class="min-h-screen w-full flex items-center justify-center p-6 relative overflow-hidden bg-slate-950">
    <!-- Medical HUD Details -->
    <div class="absolute top-24 left-12 w-48 text-[9px] font-mono text-cyan-400/40 hidden md:block">
      <div>SYS_LOCK: SECURE</div>
      <div>PROJECT: ANATOMICAL_TELEMETRY</div>
      <div>REF_ID: MR_BOOTH_2026</div>
    </div>

    <!-- Main Container -->
    <div class="relative max-w-2xl w-full glass-panel border border-cyan-500/30 p-8 md:p-12 rounded-3xl flex flex-col items-center text-center shadow-[0_0_50px_rgba(0,240,255,0.15)] z-10">
      <!-- Tech Corners -->
      <div class="tech-corner tech-corner-tl border-cyan-400 w-6 h-6"></div>
      <div class="tech-corner tech-corner-tr border-cyan-400 w-6 h-6"></div>
      <div class="tech-corner tech-corner-bl border-cyan-400 w-6 h-6"></div>
      <div class="tech-corner tech-corner-br border-cyan-400 w-6 h-6"></div>

      <!-- Sci-fi Biohazard/Medical Logo Placeholder -->
      <div class="relative w-20 h-20 mb-8 flex items-center justify-center">
        <div class="absolute inset-0 border border-cyan-400/30 rounded-full animate-[spin_12s_linear_infinite]"></div>
        <div class="absolute inset-2 border-2 border-dashed border-cyan-400/60 rounded-full animate-[spin_8s_linear_infinite_reverse]"></div>
        <div class="absolute w-12 h-12 bg-cyan-500/10 rounded-full flex items-center justify-center border border-cyan-400/30 shadow-[0_0_15px_rgba(0,240,255,0.2)]">
          <HeartPulse class="w-6 h-6 text-cyan-400 animate-pulse" />
        </div>
      </div>

      <!-- Titles -->
      <span class="text-[10px] font-mono text-cyan-300 tracking-[0.4em] uppercase mb-2 block">
        {{ store.t('welcome_subtitle') }}
      </span>
      <h1 class="font-hud text-3xl md:text-5xl font-black tracking-wider text-slate-100 uppercase leading-none glow-text-cyan">
        {{ store.t('welcome_title_1') }}<br />
        <span class="text-cyan-400">{{ store.t('welcome_title_2') }}</span>
      </h1>
      <p class="text-slate-400 text-xs md:text-sm max-w-md mt-6 leading-relaxed">
        {{ store.t('welcome_desc') }}
      </p>

      <!-- Action Buttons -->
      <div class="flex flex-col sm:flex-row gap-4 w-full justify-center mt-10">
        <!-- Start Experience -->
        <button 
          @click="start"
          class="relative px-8 py-3.5 bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400 text-cyan-400 font-hud font-bold tracking-widest text-xs uppercase rounded transition-all glow-shadow-cyan flex items-center justify-center gap-2 group cursor-pointer"
        >
          <Play class="w-4 h-4 fill-current group-hover:scale-110 transition-transform" />
          {{ store.t('start_experience') }}
          <div class="tech-corner tech-corner-tl opacity-60"></div>
          <div class="tech-corner tech-corner-br opacity-60"></div>
        </button>

        <!-- About Modal Button -->
        <button 
          @click="showAbout = true"
          class="px-8 py-3.5 border border-cyan-500/20 hover:border-cyan-400/50 bg-slate-900/60 text-slate-300 hover:text-cyan-400 font-hud font-bold tracking-widest text-xs uppercase rounded transition-all cursor-pointer"
        >
          {{ store.t('about_project') }}
        </button>
      </div>
    </div>

    <!-- About Overlay Modal -->
    <Transition name="fade">
      <div v-if="showAbout" class="fixed inset-0 bg-slate-950/90 z-50 flex items-center justify-center p-6 backdrop-blur-sm">
        <div class="relative max-w-lg w-full glass-panel border border-cyan-500/30 p-8 rounded-2xl">
          <!-- Tech Corners -->
          <div class="tech-corner tech-corner-tl border-cyan-400"></div>
          <div class="tech-corner tech-corner-tr border-cyan-400"></div>
          <div class="tech-corner tech-corner-bl border-cyan-400"></div>
          <div class="tech-corner tech-corner-br border-cyan-400"></div>

          <h3 class="font-hud text-lg font-black text-cyan-400 uppercase tracking-wider mb-4">
            {{ store.t('about_title') }}
          </h3>
          <div class="space-y-4 text-xs text-slate-300 leading-relaxed font-mono">
            <p>
              {{ store.t('about_desc1') }}
            </p>
            <p>
              {{ store.t('about_desc2') }}
            </p>
            <p>
              <strong>{{ store.t('about_bullet_header') }}</strong>
              <br />• {{ store.t('about_b1') }}
              <br />• {{ store.t('about_b2') }}
              <br />• {{ store.t('about_b3') }}
              <br />• {{ store.t('about_b4') }}
              <br />• {{ store.t('about_b5') }}
            </p>
          </div>
          
          <button 
            @click="showAbout = false"
            class="w-full mt-6 py-2.5 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 hover:border-cyan-400 rounded text-xs font-hud font-bold text-cyan-400 tracking-wider uppercase transition-all cursor-pointer"
          >
            {{ store.t('close') }}
          </button>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useSimulationStore } from '@/stores/simulation'
import { HeartPulse, Play } from 'lucide-vue-next'

const router = useRouter()
const store = useSimulationStore()
const showAbout = ref(false)

const start = () => {
  store.setPage('tracking')
  router.push('/tracking')
}
</script>
