<template>
  <div class="relative w-full h-full bg-transparent overflow-hidden">
    <!-- 3D Canvas with alpha/transparent background to overlay webcam -->
    <TresCanvas alpha :clear-alpha="0">
      <TresPerspectiveCamera 
        ref="cameraRef" 
        :fov="45" 
        :near="0.1" 
        :far="1000" 
        :position="[0, 1.2, 4.5]" 
      />
      
      <!-- Lighting -->
      <TresAmbientLight :intensity="1.5" color="#00f0ff" />
      <TresDirectionalLight :position="[2, 5, 2]" :intensity="2.0" color="#00f0ff" />
      
      <!-- OrbitControls (damping, auto rotate, disable zoom to prevent user breaking layout) -->
      <OrbitControls 
        :enable-damping="true" 
        :damping-factor="0.05"
        :auto-rotate="true"
        :auto-rotate-speed="rotateSpeed"
        :enable-zoom="false"
      />

      <Suspense>
        <!-- Rotate -90 degrees so the organ model faces forward -->
        <TresGroup :rotation="[0, -Math.PI / 2, 0]" :position="[0, -0.9, 0]">
          <!-- Assembled Holographic Body Parts -->
          <HologramModel path="/models/3D anatomy model.glb" :status="store.trackingStatus" />
          <HologramModel path="/models/3D mouth model.glb" :status="store.trackingStatus" />
          <HologramModel path="/models/3D larynx model.glb" :status="store.trackingStatus" />
          <HologramModel path="/models/3D paru-paru model.glb" :status="store.trackingStatus" />
          <HologramModel path="/models/3D heart model.glb" :status="store.trackingStatus" />
        </TresGroup>
      </Suspense>
    </TresCanvas>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { TresCanvas } from '@tresjs/core'
import { OrbitControls } from '@tresjs/cientos'
import HologramModel from './HologramModel.vue'
import { useSimulationStore } from '@/stores/simulation'

const store = useSimulationStore()

// Spin faster when actively scanning/tracking, spin normally otherwise
const rotateSpeed = computed(() => {
  if (store.trackingStatus === 'tracking') return 8.0
  if (store.trackingStatus === 'success') return 1.0
  return 2.5
})
</script>
