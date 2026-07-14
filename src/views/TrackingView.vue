<template>
  <div class="min-h-screen w-full relative overflow-hidden bg-slate-950 flex flex-col pt-24 pb-6 px-6">
    <!-- Camera Feed Area (Fullscreen Background) -->
    <div class="absolute inset-0 z-0 bg-slate-950">
      <!-- Live Video stream -->
      <video 
        ref="videoRef" 
        autoplay 
        playsinline 
        class="absolute inset-0 w-full h-full object-cover opacity-50 transition-opacity duration-500"
        :class="{ 'opacity-25': store.trackingStatus === 'success' }"
      ></video>

      <!-- Grid & Scanline overlay matching video size -->
      <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/60 pointer-events-none"></div>

      <!-- Human Body Silhouette Hologram Overlay -->
      <div class="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <svg 
          class="w-auto h-[70vh] text-cyan-400/30 transition-all duration-1000"
          :class="[
            store.trackingStatus === 'tracking' ? 'animate-[pulse_1.5s_infinite_ease-in-out] text-cyan-400/50 scale-[1.02]' : '',
            store.trackingStatus === 'success' ? 'text-emerald-400/60 scale-100 glow-shadow-healthy' : ''
          ]"
          viewBox="0 0 100 200" 
          fill="none" 
          stroke="currentColor" 
          stroke-width="1.5"
        >
          <!-- Head/Skull -->
          <circle cx="50" cy="25" r="12" />
          <circle cx="50" cy="25" r="4" stroke-dasharray="2,2" />
          
          <!-- Neck & Shoulders -->
          <line x1="50" y1="37" x2="50" y2="48" />
          <line x1="30" y1="48" x2="70" y2="48" />
          
          <!-- Spine/Torso -->
          <line x1="50" y1="48" x2="50" y2="105" />
          <line x1="30" y1="48" x2="25" y2="105" />
          <line x1="70" y1="48" x2="75" y2="105" />
          
          <!-- Pelvis -->
          <line x1="25" y1="105" x2="75" y2="105" />
          
          <!-- Arms -->
          <line x1="30" y1="48" x2="22" y2="90" />
          <line x1="70" y1="48" x2="78" y2="90" />
          
          <!-- Legs -->
          <line x1="35" y1="105" x2="35" y2="185" />
          <line x1="65" y1="105" x2="65" y2="185" />
          
          <!-- Tracking Node Rings -->
          <circle v-if="store.trackingStatus !== 'idle'" cx="50" cy="37" r="2.5" class="fill-current text-cyan-300" />
          <circle v-if="store.trackingStatus !== 'idle'" cx="50" cy="70" r="2.5" class="fill-current text-cyan-300" />
          <circle v-if="store.trackingStatus !== 'idle'" cx="30" y1="48" cy="48" r="2.5" class="fill-current text-cyan-300" />
          <circle v-if="store.trackingStatus !== 'idle'" cx="70" y1="48" cy="48" r="2.5" class="fill-current text-cyan-300" />
          <circle v-if="store.trackingStatus === 'success'" cx="50" cy="25" r="15" stroke="rgba(16,185,129,0.3)" stroke-width="1" />
        </svg>
      </div>
    </div>

    <!-- UI Overlay Panels -->
    <div class="relative z-10 flex-grow flex flex-col md:flex-row justify-between items-center md:items-end gap-6 mt-8">
      <!-- Left Side Panel Stack (Diagnostics & Camera Selector) -->
      <div class="flex flex-col gap-4 self-start md:self-end w-64 mb-4 md:mb-0">
        <!-- Camera Selector Deck -->
        <div class="glass-panel border border-cyan-500/20 p-4 rounded-xl font-mono text-[9px] text-cyan-400/50">
          <div class="flex justify-between border-b border-cyan-500/10 pb-1 mb-2">
            <span>SYS_INPUT_DEVICES</span>
            <span class="text-cyan-400 font-bold">DEVICE_CFG</span>
          </div>
          <div class="space-y-2">
            <label class="text-slate-400 block uppercase">{{ store.t('select_camera') }}</label>
            <div class="relative">
              <select 
                v-model="selectedCameraId"
                @change="changeCamera"
                class="w-full bg-slate-900 border border-cyan-500/30 hover:border-cyan-400 text-slate-200 text-[10px] py-1.5 px-2 rounded cursor-pointer focus:outline-none transition-all uppercase truncate"
              >
                <option v-for="cam in cameras" :key="cam.deviceId" :value="cam.deviceId">
                  {{ cam.label || `Holographic Input ${cameras.indexOf(cam) + 1}` }}
                </option>
                <option v-if="cameras.length === 0" value="">Searching for cameras...</option>
              </select>
            </div>
          </div>
        </div>

        <!-- Live Diagnostics Stream -->
        <div class="glass-panel border border-cyan-500/20 p-4 rounded-xl font-mono text-[9px] text-cyan-400/50 max-h-36 overflow-hidden">
          <div class="flex justify-between border-b border-cyan-500/10 pb-1 mb-2">
            <span>MR_CAMERA_FEED</span>
            <span class="text-green-400">ACTIVE [30 FPS]</span>
          </div>
          <div class="space-y-1">
            <div>FEED_SOURCE: {{ activeCameraName }}</div>
            <div>RES: 1280 x 720</div>
            <div>FOCUS: AUTO_NODE</div>
            <div class="text-cyan-300 animate-pulse">> WAITING_FOR_USER_ALIGNMENT...</div>
          </div>
        </div>
      </div>

      <!-- Right Side: Calibrator Deck & Control triggers -->
      <div class="flex flex-col gap-4 items-center md:items-end w-full max-w-sm">
        <TrackingStatus />

        <!-- Control Action Button -->
        <button 
          v-if="store.trackingStatus === 'idle'"
          @click="startScanning"
          class="relative w-full py-3.5 bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400 text-cyan-400 font-hud font-bold tracking-widest text-xs uppercase rounded transition-all glow-shadow-cyan flex items-center justify-center gap-2 cursor-pointer"
        >
          <Camera class="w-4 h-4" />
          {{ store.t('start_calibration') }}
          <div class="tech-corner tech-corner-tl opacity-60"></div>
          <div class="tech-corner tech-corner-br opacity-60"></div>
        </button>

        <div v-else-if="store.trackingStatus === 'requesting' || store.trackingStatus === 'tracking'" class="w-full flex items-center justify-center py-3 text-cyan-400 font-mono text-xs animate-pulse">
          {{ store.t('scanning_skeleton') }}
        </div>

        <button 
          v-else-if="store.trackingStatus === 'success'"
          @click="continueToSimulation"
          class="relative w-full py-3.5 bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400 text-emerald-400 font-hud font-bold tracking-widest text-xs uppercase rounded transition-all glow-shadow-healthy flex items-center justify-center gap-2 cursor-pointer"
        >
          <ArrowRight class="w-4 h-4 animate-bounce" />
          {{ store.t('continue_experience') }}
          <div class="tech-corner tech-corner-tl opacity-60"></div>
          <div class="tech-corner tech-corner-br opacity-60"></div>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useSimulationStore } from '@/stores/simulation'
import TrackingStatus from '@/components/TrackingStatus.vue'
import { Camera, ArrowRight } from 'lucide-vue-next'

const router = useRouter()
const store = useSimulationStore()
const videoRef = ref(null)
let cameraStream = null

const cameras = ref([])
const selectedCameraId = ref('')

const activeCameraName = computed(() => {
  const activeCam = cameras.value.find(c => c.deviceId === selectedCameraId.value)
  return activeCam ? activeCam.label : 'Default Input'
})

const getCamerasList = async () => {
  try {
    const devices = await navigator.mediaDevices.enumerateDevices()
    cameras.value = devices.filter(device => device.kind === 'videoinput')
  } catch (err) {
    console.error("Error listing cameras:", err)
  }
}

const initCamera = async () => {
  try {
    cameraStream = await navigator.mediaDevices.getUserMedia({ 
      video: { 
        width: 1280, 
        height: 720,
        facingMode: 'user'
      } 
    })
    
    if (videoRef.value) {
      videoRef.value.srcObject = cameraStream
    }

    // Now that permission is granted, query camera devices with full labels
    await getCamerasList()

    // Match the active track to pre-select it
    const activeTrack = cameraStream.getVideoTracks()[0]
    if (activeTrack) {
      const settings = activeTrack.getSettings()
      selectedCameraId.value = settings.deviceId || (cameras.value[0]?.deviceId || '')
    }
  } catch (err) {
    console.warn("Camera source not accessible. Proceeding with grid mesh simulation.", err)
  }
}

const changeCamera = async () => {
  if (!selectedCameraId.value) return

  // Stop active camera stream tracks
  if (cameraStream) {
    cameraStream.getTracks().forEach(track => track.stop())
  }

  try {
    cameraStream = await navigator.mediaDevices.getUserMedia({
      video: {
        deviceId: { exact: selectedCameraId.value },
        width: 1280,
        height: 720
      }
    })
    
    if (videoRef.value) {
      videoRef.value.srcObject = cameraStream
    }
  } catch (err) {
    console.error("Error switching to selected camera:", err)
    // Fallback back to default if selection fails
    initCamera()
  }
}

const startScanning = () => {
  store.startTracking()
}

const continueToSimulation = () => {
  store.setPage('simulation')
  router.push('/simulation')
}

onMounted(() => {
  initCamera()
  if (store.trackingStatus !== 'success') {
    store.resetTracking()
  }
})

onUnmounted(() => {
  if (cameraStream) {
    cameraStream.getTracks().forEach(track => track.stop())
  }
})
</script>
