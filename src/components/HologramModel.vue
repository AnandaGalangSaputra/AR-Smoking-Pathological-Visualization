<template>
  <primitive :object="scene" />
</template>

<script setup>
import { watch, onUnmounted } from 'vue'
import { useGLTF } from '@tresjs/cientos'
import * as THREE from 'three'

const props = defineProps({
  path: {
    type: String,
    required: true
  },
  status: {
    type: String,
    default: 'idle'
  }
})

// Load GLTF Model (uses cached resource)
const { scene } = await useGLTF(props.path, { draco: true })

// Hologram Cyan material - translucent solid is much more visible than wireframe
const hologramMaterial = new THREE.MeshBasicMaterial({
  color: new THREE.Color('#00f0ff'),
  wireframe: false,
  transparent: true,
  opacity: 0.25,
  blending: THREE.AdditiveBlending,
  side: THREE.DoubleSide
})

// Hologram Scanning Green material (when tracking succeeds)
const successMaterial = new THREE.MeshBasicMaterial({
  color: new THREE.Color('#10b981'),
  wireframe: false,
  transparent: true,
  opacity: 0.35,
  blending: THREE.NormalBlending,
  side: THREE.DoubleSide
})

// Map to store original materials to restore them when unmounting
const originalMaterials = new Map()

const applyHologram = (status) => {
  if (!scene) return
  scene.traverse((child) => {
    if (child.isMesh) {
      // Store original material before overriding if not already stored
      if (!originalMaterials.has(child.uuid)) {
        originalMaterials.set(child.uuid, child.material)
      }
      child.material = status === 'success' ? successMaterial : hologramMaterial
    }
  })
}

// Watch status changes to apply material effects
watch(() => props.status, (newStatus) => {
  applyHologram(newStatus)
}, { immediate: true })

// Restore original materials on unmount so the simulation view renders correctly
onUnmounted(() => {
  if (!scene) return
  scene.traverse((child) => {
    if (child.isMesh && originalMaterials.has(child.uuid)) {
      child.material = originalMaterials.get(child.uuid)
    }
  })
})
</script>
