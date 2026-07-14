<template>
  <div class="relative w-full h-full bg-slate-950/80 rounded-2xl overflow-hidden border border-cyan-500/10">
    <!-- 3D Canvas -->
    <TresCanvas clear-color="#020617" alpha>
      <TresPerspectiveCamera 
        ref="cameraRef" 
        :fov="45" 
        :near="0.1" 
        :far="1000" 
        :position="[0, 1.5, 6]" 
      />
      
      <!-- Lighting -->
      <TresAmbientLight :intensity="0.4" />
      <TresDirectionalLight :position="[5, 8, 5]" :intensity="1.5" cast-shadow />
      <TresPointLight :position="[0, 2.5, 1]" :intensity="1.5" color="#00f0ff" />
      <TresPointLight :position="[0, 0.5, 1]" :intensity="2.0" :color="lungGlowColor" />

      <!-- OrbitControls from Cientos -->
      <OrbitControls 
        ref="controlsRef" 
        :enable-damping="true" 
        :damping-factor="0.05"
        :auto-rotate="autoRotate"
        :auto-rotate-speed="1.5"
      />

      <!-- Anatomy Placeholder Stack -->
      <TresGroup>
        <!-- 1. HEAD: Wireframe skull placeholder -->
        <TresMesh :position="[0, 2.5, 0]" @click="selectOrganById('head')">
          <TresSphereGeometry :args="[0.5, 24, 24]" />
          <TresMeshStandardMaterial 
            :color="store.currentOrganIndex === 0 ? '#00f0ff' : '#043b5c'" 
            :wireframe="true" 
            :emissive="store.currentOrganIndex === 0 ? '#00f0ff' : '#011627'"
            :emissive-intensity="0.5"
          />
        </TresMesh>

        <!-- 2. MOUTH: Small indicator connector -->
        <TresMesh :position="[0, 1.9, 0.2]" @click="selectOrganById('mouth')">
          <TresCylinderGeometry :args="[0.15, 0.15, 0.2, 16]" />
          <TresMeshStandardMaterial 
            :color="mouthColor" 
            :emissive="mouthColor"
            :emissive-intensity="store.currentOrganIndex === 1 ? 1.0 : 0.2"
            :roughness="0.1"
          />
        </TresMesh>

        <!-- 3. THROAT: Translucent airway tube -->
        <TresMesh :position="[0, 1.35, 0.1]" @click="selectOrganById('throat')">
          <TresCylinderGeometry :args="[0.08, 0.08, 0.9, 16]" />
          <TresMeshStandardMaterial 
            :color="store.currentOrganIndex === 2 ? '#00f0ff' : '#1e293b'" 
            :transparent="true" 
            :opacity="0.6"
            :wireframe="store.currentOrganIndex !== 2"
          />
        </TresMesh>

        <!-- 4 & 5. LUNGS (Healthy and Damaged are visualized as the same morphing model) -->
        <TresGroup :position="[0, 0.5, 0]" :scale="[breathingScale, breathingScale, breathingScale]">
          <!-- Left Lung -->
          <TresMesh :position="[-0.32, 0, 0]" @click="selectLung">
            <TresSphereGeometry :args="[0.28, 16, 16]" />
            <TresMeshStandardMaterial 
              :color="lungColor"
              :roughness="0.5"
              :metalness="0.1"
              :transparent="true"
              :opacity="0.95"
            />
          </TresMesh>
          <!-- Right Lung -->
          <TresMesh :position="[0.32, 0, 0]" @click="selectLung">
            <TresSphereGeometry :args="[0.28, 16, 16]" />
            <TresMeshStandardMaterial 
              :color="lungColor"
              :roughness="0.5"
              :metalness="0.1"
              :transparent="true"
              :opacity="0.95"
            />
          </TresMesh>
        </TresGroup>

        <!-- 6. HEART: Pulsing red cardial sphere -->
        <TresMesh 
          :position="[-0.12, 0.45, 0.22]" 
          :scale="[heartScale, heartScale, heartScale]" 
          @click="selectOrganById('heart')"
        >
          <TresSphereGeometry :args="[0.12, 16, 16]" />
          <TresMeshStandardMaterial 
            :color="heartColor"
            :emissive="heartColor"
            :emissive-intensity="store.currentOrganIndex === 5 ? 1.0 : 0.3"
          />
        </TresMesh>

        <!-- Smoke Particles System -->
        <TresGroup v-if="showSmoke">
          <TresMesh 
            v-for="(p, idx) in particles" 
            :key="idx" 
            :position="p.position" 
            :scale="[p.scale, p.scale, p.scale]"
          >
            <TresSphereGeometry :args="[0.15, 8, 8]" />
            <TresMeshBasicMaterial 
              color="#57534e" 
              :transparent="true" 
              :opacity="p.opacity * 0.4" 
            />
          </TresMesh>
        </TresGroup>
      </TresGroup>
    </TresCanvas>

    <!-- Interactive AR Viewer overlay indicators -->
    <div class="absolute bottom-4 left-4 z-10 flex flex-col font-mono text-[9px] text-cyan-400/70 pointer-events-none">
      <span>GRID_X: {{ targetLookAt[0].toFixed(3) }}</span>
      <span>GRID_Y: {{ targetLookAt[1].toFixed(3) }}</span>
      <span>GRID_Z: {{ targetLookAt[2].toFixed(3) }}</span>
    </div>

    <!-- UI Overlay Camera Controls (As requested: Rotate, Zoom, Reset Camera) -->
    <div class="absolute bottom-4 right-4 z-10 flex gap-2">
      <!-- Toggle Auto-Rotate -->
      <button 
        @click="autoRotate = !autoRotate"
        :class="[
          'px-2.5 py-1.5 border text-[10px] font-mono tracking-wider transition-all rounded cursor-pointer',
          autoRotate 
            ? 'border-cyan-400 bg-cyan-500/20 text-cyan-400 glow-shadow-cyan' 
            : 'border-cyan-500/20 bg-slate-900/60 text-slate-400 hover:text-cyan-400'
        ]"
      >
        ROT: {{ autoRotate ? 'AUTO' : 'OFF' }}
      </button>

      <!-- Zoom In -->
      <button 
        @click="zoomCamera(0.8)"
        class="px-2.5 py-1.5 border border-cyan-500/20 bg-slate-900/60 text-slate-400 hover:text-cyan-400 text-[10px] font-mono rounded transition-all cursor-pointer"
      >
        ZOOM_IN
      </button>

      <!-- Zoom Out -->
      <button 
        @click="zoomCamera(1.2)"
        class="px-2.5 py-1.5 border border-cyan-500/20 bg-slate-900/60 text-slate-400 hover:text-cyan-400 text-[10px] font-mono rounded transition-all cursor-pointer"
      >
        ZOOM_OUT
      </button>

      <!-- Reset Camera Focus -->
      <button 
        @click="resetCameraFocus"
        class="px-2.5 py-1.5 border border-cyan-500/20 bg-slate-900/60 text-slate-400 hover:text-cyan-400 text-[10px] font-mono rounded transition-all cursor-pointer"
      >
        RESET_CAM
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { TresCanvas } from '@tresjs/core'
import { OrbitControls } from '@tresjs/cientos'
import { useSimulationStore } from '@/stores/simulation'

const store = useSimulationStore()

const cameraRef = ref(null)
const controlsRef = ref(null)
const autoRotate = ref(false)

// Breathing and Heart pulse animations
const breathingScale = ref(1.0)
const heartScale = ref(1.0)

// Camera coordinate locations for each organ step
const cameraTargets = [
  { pos: [0, 2.5, 2.0], lookAt: [0, 2.5, 0] },     // Head (0)
  { pos: [0, 1.9, 1.8], lookAt: [0, 1.9, 0] },     // Mouth (1)
  { pos: [0, 1.35, 1.8], lookAt: [0, 1.35, 0] },   // Throat (2)
  { pos: [0, 0.5, 2.2], lookAt: [0, 0.5, 0] },     // Healthy Lung (3)
  { pos: [0, 0.5, 2.2], lookAt: [0, 0.5, 0] },     // Damaged Lung (4)
  { pos: [-0.15, 0.45, 1.5], lookAt: [-0.15, 0.45, 0.2] } // Heart (5)
]

let targetPos = ref([0, 1.5, 5])
let targetLookAt = ref([0, 1.0, 0])

// Color dynamics based on current step
const mouthColor = computed(() => {
  if (store.currentOrganIndex === 1) return '#f43f5e' // glowing red/hot mouth
  return '#0d9488'
})

const lungColor = computed(() => {
  if (store.currentOrganIndex >= 4) return '#292524' // Damaged gray/black lung
  if (store.currentOrganIndex === 3) return '#10b981' // Healthy green/pink lung
  return '#ec4899' // Normal default pink
})

const lungGlowColor = computed(() => {
  if (store.currentOrganIndex >= 4) return '#ef4444'
  if (store.currentOrganIndex === 3) return '#10b981'
  return '#00f0ff'
})

const heartColor = computed(() => {
  if (store.currentOrganIndex === 5) return '#f43f5e' // hyper red heart
  return '#b91c1c'
})

const showSmoke = computed(() => {
  // Show smoke starting from step 1 (mouth) all the way to end, excluding step 3 (healthy lung)
  return store.currentOrganIndex === 1 || store.currentOrganIndex === 2 || store.currentOrganIndex >= 4
})

// Initialize CPU particles for smoking simulation
const particles = ref([])
const initParticles = () => {
  particles.value = []
  for (let i = 0; i < 40; i++) {
    particles.value.push({
      position: [0, 0, 0],
      speed: [
        Math.random() * 0.015 - 0.0075,
        Math.random() * 0.02 + 0.005,
        Math.random() * 0.015 - 0.0075
      ],
      opacity: Math.random(),
      scale: Math.random() * 0.4 + 0.1
    })
  }
}

// Select an organ by clicking in the 3D space
const selectOrganById = (id) => {
  const organ = store.organs.find(o => o.id === id)
  if (organ) {
    store.selectOrgan(organ)
  }
}

const selectLung = () => {
  const organId = store.currentOrganIndex >= 4 ? 'damaged-lung' : 'healthy-lung'
  selectOrganById(organId)
}

// Watch organ timeline step changes to update camera targets
watch(() => store.currentOrganIndex, (newIdx) => {
  const targets = cameraTargets[newIdx]
  if (targets) {
    targetPos.value = [...targets.pos]
    targetLookAt.value = [...targets.lookAt]
  }
}, { immediate: true })

// Smooth camera gliding interpolation loops
let animationFrameId = null

const tickAnimation = (time) => {
  // LERP Camera position
  if (cameraRef.value) {
    const cam = cameraRef.value
    cam.position.x += (targetPos.value[0] - cam.position.x) * 0.05
    cam.position.y += (targetPos.value[1] - cam.position.y) * 0.05
    cam.position.z += (targetPos.value[2] - cam.position.z) * 0.05
  }

  // LERP Camera LookAt controls target
  if (controlsRef.value && controlsRef.value.value) {
    const ctrl = controlsRef.value.value
    if (ctrl.target) {
      ctrl.target.x += (targetLookAt.value[0] - ctrl.target.x) * 0.05
      ctrl.target.y += (targetLookAt.value[1] - ctrl.target.y) * 0.05
      ctrl.target.z += (targetLookAt.value[2] - ctrl.target.z) * 0.05
      ctrl.update()
    }
  }

  // Lungs breathing simulation
  breathingScale.value = 1.0 + Math.sin(time * 0.002) * 0.04

  // Heartbeat pulse rate increases for smoker stages
  const speedMult = store.currentOrganIndex >= 4 ? 0.008 : 0.004
  heartScale.value = 1.0 + Math.sin(time * speedMult) * 0.08

  // Particle update loop
  if (showSmoke.value) {
    particles.value.forEach(p => {
      p.position[0] += p.speed[0]
      p.position[1] += p.speed[1]
      p.position[2] += p.speed[2]
      p.opacity -= 0.008
      
      if (p.opacity <= 0) {
        // Reset particle to source
        let sourceY = 0.5 // defaults to lungs
        let sourceX = 0
        if (store.currentOrganIndex === 1) {
          sourceY = 1.9 // mouth
          sourceX = 0
        } else if (store.currentOrganIndex === 2) {
          sourceY = 1.35 // throat
        }
        
        p.position = [sourceX + (Math.random() * 0.2 - 0.1), sourceY, 0.1]
        p.opacity = 1.0
        p.speed = [
          Math.random() * 0.02 - 0.01,
          Math.random() * 0.015 + 0.01, // upward draft
          Math.random() * 0.02 - 0.01
        ]
      }
    })
  }

  animationFrameId = requestAnimationFrame(tickAnimation)
}

// Camera actions (Zoom & Focus resets)
const zoomCamera = (factor) => {
  targetPos.value[2] = targetPos.value[2] * factor
}

const resetCameraFocus = () => {
  const currentIdx = store.currentOrganIndex
  const targets = cameraTargets[currentIdx]
  if (targets) {
    targetPos.value = [...targets.pos]
    targetLookAt.value = [...targets.lookAt]
  }
}

onMounted(() => {
  initParticles()
  animationFrameId = requestAnimationFrame(tickAnimation)
})

onUnmounted(() => {
  if (animationFrameId) cancelAnimationFrame(animationFrameId)
})
</script>
