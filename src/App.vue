<template>
  <div class="min-h-screen bg-slate-950 text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200">
    <!-- Immersive Medical HUD Console Overlays -->
    <MedicalHud />

    <!-- System Header -->
    <Navbar />

    <!-- Main Navigation Deck (Global Sidebar) -->
    <Sidebar v-if="store.currentPage !== 'welcome'" />

    <!-- Viewport Router Container with smooth page transitions -->
    <main class="relative z-10 w-full min-h-screen">
      <router-view v-slot="{ Component }">
        <transition name="page" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <!-- Simulated Hologram Booting Loader -->
    <LoadingScreen :visible="loading" @loaded="loading = false" />
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useSimulationStore } from '@/stores/simulation'
import Navbar from '@/components/Navbar.vue'
import Sidebar from '@/components/Sidebar.vue'
import MedicalHud from '@/components/MedicalHud.vue'
import LoadingScreen from '@/components/LoadingScreen.vue'

const store = useSimulationStore()
const loading = ref(false)

// Trigger booting loader when transitioning from welcome to calibration,
// or calibration to simulation, or resetting.
watch(() => store.currentPage, (newPage, oldPage) => {
  if (
    (oldPage === 'welcome' && newPage === 'tracking') ||
    (oldPage === 'tracking' && newPage === 'simulation') ||
    (newPage === 'welcome' && oldPage !== 'welcome')
  ) {
    loading.value = true
  }
})
</script>

<style>
/* Reset and global styles */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background: rgba(0, 240, 255, 0.15);
  border-radius: 9px;
}
::-webkit-scrollbar-thumb:hover {
  background: rgba(0, 240, 255, 0.4);
}
</style>
