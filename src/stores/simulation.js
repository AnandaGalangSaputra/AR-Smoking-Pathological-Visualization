import { defineStore } from 'pinia'
import { organData } from '@/services/organData'
import { translations } from '@/services/localization'

export const useSimulationStore = defineStore('simulation', {
  state: () => ({
    currentPage: 'welcome', // 'welcome' | 'tracking' | 'simulation' | 'compare' | 'results'
    trackingStatus: 'idle', // 'idle' | 'requesting' | 'tracking' | 'success' | 'failed'
    scanProgress: 0,
    isSimulating: false,
    currentOrganIndex: 0,
    selectedOrgan: null,
    showInfoPanel: false,
    simulationSpeed: 1, // multiplier
    intervalId: null,
    locale: localStorage.getItem('locale') || 'en'
  }),
  
  getters: {
    organs: () => organData,
    currentOrgan(state) {
      return organData[state.currentOrganIndex]
    },
    isLastStep(state) {
      return state.currentOrganIndex === organData.length - 1
    },
    isFirstStep(state) {
      return state.currentOrganIndex === 0
    },
    t: (state) => (key) => {
      return translations[state.locale]?.[key] || key
    }
  },
  
  actions: {
    setLocale(lang) {
      this.locale = lang
      localStorage.setItem('locale', lang)
    },
    setPage(page) {
      this.currentPage = page
      // Handle page-specific state resets
      if (page !== 'simulation') {
        this.pauseSimulation()
      }
    },
    
    startTracking() {
      this.trackingStatus = 'requesting'
      this.scanProgress = 0
      
      // Simulate camera tracking loading & skeleton scanning
      let duration = 3000 // 3 seconds
      let step = 100 / (duration / 50) // 50ms intervals
      
      const scanInterval = setInterval(() => {
        if (this.scanProgress < 100) {
          this.scanProgress = Math.min(100, this.scanProgress + step)
          if (this.scanProgress >= 30) {
            this.trackingStatus = 'tracking'
          }
        } else {
          clearInterval(scanInterval)
          this.trackingStatus = 'success'
        }
      }, 50)
    },
    
    resetTracking() {
      this.trackingStatus = 'idle'
      this.scanProgress = 0
    },
    
    setOrganIndex(index) {
      if (index >= 0 && index < organData.length) {
        this.currentOrganIndex = index
      }
    },
    
    nextStep() {
      if (this.currentOrganIndex < organData.length - 1) {
        this.currentOrganIndex++
      } else {
        this.pauseSimulation()
        this.setPage('results')
      }
    },
    
    prevStep() {
      if (this.currentOrganIndex > 0) {
        this.currentOrganIndex--
      }
    },
    
    selectOrgan(organ) {
      this.selectedOrgan = organ
      this.showInfoPanel = true
    },
    
    closeInfoPanel() {
      this.showInfoPanel = false
      this.selectedOrgan = null
    },
    
    startSimulation() {
      if (this.isSimulating) return
      this.isSimulating = true
      
      const intervalDuration = 5000 / this.simulationSpeed // 5 seconds per organ
      
      this.intervalId = setInterval(() => {
        this.nextStep()
      }, intervalDuration)
    },
    
    pauseSimulation() {
      this.isSimulating = false
      if (this.intervalId) {
        clearInterval(this.intervalId)
        this.intervalId = null
      }
    },
    
    toggleSimulation() {
      if (this.isSimulating) {
        this.pauseSimulation()
      } else {
        this.startSimulation()
      }
    },
    
    resetSimulation() {
      this.pauseSimulation()
      this.currentOrganIndex = 0
      this.closeInfoPanel()
    }
  }
})
