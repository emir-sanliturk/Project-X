<template>
  <div class="fixed inset-0 z-50 flex flex-col bg-[#09090e] text-white overflow-hidden">
    
    <!-- Header -->
    <header class="w-full px-4 py-3 flex items-center justify-between border-b border-purple-900/30 bg-[#0a0a12]/90 z-10 backdrop-blur-md">
      <button @click="$emit('back')" class="p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all active:scale-95">
        <span class="text-lg">←</span>
      </button>
      <div class="text-center">
        <h2 class="text-sm font-bold tracking-wide text-white">Nihai Olarak Onayla</h2>
      </div>
      <div class="px-3 py-1 rounded-full bg-emerald-900/30 border border-emerald-500/50 text-emerald-400 text-[10px] font-bold">
        ⚡ HOLOGRAM V4.2 ONLINE
      </div>
    </header>

    <!-- Three.js Canvas Container -->
    <div ref="canvasContainer" class="flex-1 relative w-full cursor-grab active:cursor-grabbing">
      <!-- Sağ Kontrol Paneli -->
      <div class="absolute right-3 top-1/2 -translate-y-1/2 flex flex-col gap-2 z-10">
        <button 
          v-for="(btn, index) in uiControls" 
          :key="index"
          @click="btn.action()"
          class="w-11 h-11 rounded-xl bg-gray-900/70 border border-gray-700 flex items-center justify-center text-lg hover:border-cyan-500 hover:text-cyan-400 transition-all backdrop-blur-sm active:scale-90"
          :class="{ 'border-cyan-500 text-cyan-400': btn.active }"
        >
          {{ btn.icon }}
        </button>
      </div>

      <!-- Three.js WebGL Badge -->
      <div class="absolute top-3 right-16 z-10 px-2 py-1 rounded-lg bg-black/50 border border-white/10 backdrop-blur-sm">
        <span class="text-[10px] text-gray-400 flex items-center gap-1">
          <span class="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
          Three.js WebGL Engine v0.158
        </span>
      </div>

      <!-- Yükleniyor -->
      <div v-if="isLoading" class="absolute inset-0 flex items-center justify-center z-0">
        <div class="text-center">
          <div class="w-12 h-12 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
          <p class="text-xs text-gray-500">Hologram yükleniyor...</p>
        </div>
      </div>
    </div>

    <!-- Alt Panel -->
    <footer class="w-full p-4 bg-[#0a0a12]/95 border-t border-purple-900/30 z-10 backdrop-blur-md space-y-3">
      
      <!-- Butonlar -->
      <div class="flex gap-3 max-w-2xl mx-auto">
        <button 
          @click="$emit('confirm')"
          class="flex-1 py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-sm tracking-wide shadow-[0_0_25px_rgba(147,51,234,0.4)] hover:shadow-[0_0_35px_rgba(147,51,234,0.6)] transition-all active:scale-95 flex items-center justify-center gap-2"
        >
          Karakteri Nihai Olarak Onayla 🚀
        </button>
        <button 
          @click="$emit('back')"
          class="px-6 py-3.5 rounded-2xl bg-gray-800/80 border border-gray-600 text-gray-300 font-bold text-sm hover:bg-gray-700 transition-all active:scale-95"
        >
          Geri Dön & Düzenle
        </button>
      </div>

      <!-- Etiketler -->
      <div class="flex flex-wrap justify-center gap-2 max-w-2xl mx-auto">
        <span class="px-3 py-1.5 rounded-full bg-gray-900/80 border border-gray-700 text-[10px] text-gray-300">
          💇 Saç: <strong class="text-white">{{ character.hairStyle }}</strong>
        </span>
        <span class="px-3 py-1.5 rounded-full bg-gray-900/80 border border-gray-700 text-[10px] text-gray-300">
          🧬 Cilt: <strong class="text-white">{{ character.skin }}</strong>
        </span>
        <span class="px-3 py-1.5 rounded-full bg-gray-900/80 border border-gray-700 text-[10px] text-gray-300">
          👕 Tema: <strong class="text-white">{{ character.outfit }}</strong>
        </span>
        <span class="px-3 py-1.5 rounded-full bg-gray-900/80 border border-gray-700 text-[10px]" :style="{ color: character.auraColor || '#9d4edd' }">
          ⚡ Aura: <strong>{{ character.aura }}</strong>
        </span>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

// =====================
// TIP TANIMLARI
// =====================
interface CharacterData {
  name: string
  hairStyle: string
  outfit: string
  skin: string
  aura: string
  auraColor?: string
  fullImage: string
  previewImage?: string
}

interface UiControlButton {
  icon: string
  action: () => void
  active: boolean
}

// =====================
// PROPS & EMITS
// =====================
const props = defineProps<{
  character: CharacterData
}>()

const emit = defineEmits<{
  back: []
  confirm: []
}>()

// =====================
// REFS & STATE
// =====================
const canvasContainer = ref<HTMLDivElement | null>(null)
const isLoading = ref(true)
const isAutoRotating = ref(false)

// UI Kontrol butonları — ismi 'controls' DEĞİL 'uiControls' yaptım!
const uiControls = ref<UiControlButton[]>([
  { 
    icon: '🔍', 
    action: () => { 
      if (orbitCtrl && camera) {
        const targetZ = Math.max(3, camera.position.z - 1)
        camera.position.z = targetZ
      }
    }, 
    active: false 
  },
  { 
    icon: '🔄', 
    action: () => { 
      isAutoRotating.value = !isAutoRotating.value
      if (orbitCtrl) orbitCtrl.autoRotate = isAutoRotating.value
    }, 
    active: false 
  },
  { 
    icon: '👋', 
    action: () => {}, 
    active: false 
  },
  { 
    icon: '⏸️', 
    action: () => { 
      cancelAnimationFrame(animationId)
      setTimeout(() => { animate(performance.now()) }, 100)
    }, 
    active: false 
  },
  { 
    icon: '⚙️', 
    action: () => {}, 
    active: false 
  },
])

// =====================
// THREE.JS DEĞİŞKENLERİ
// =====================
let scene: THREE.Scene
let camera: THREE.PerspectiveCamera
let renderer: THREE.WebGLRenderer
let orbitCtrl: OrbitControls  // ← 'controls' yerine 'orbitCtrl' kullandım!
let animationId: number
let characterGroup: THREE.Group
let ring1: THREE.Mesh
let ring2: THREE.Mesh
let particles: THREE.Points

// =====================
// LIFECYCLE
// =====================
onMounted(() => {
  initThreeJS()
})

onBeforeUnmount(() => {
  cancelAnimationFrame(animationId)
  window.removeEventListener('resize', onWindowResize)
  if (renderer) {
    renderer.dispose()
    renderer.forceContextLoss()
  }
})

// =====================
// THREE.JS INIT
// =====================
function initThreeJS() {
  // 1. SAHNE
  scene = new THREE.Scene()
  scene.background = new THREE.Color('#09090e')
  scene.fog = new THREE.Fog('#09090e', 10, 25)

  // 2. KAMERA
  camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100)
  camera.position.set(0, 1, 7)

  // 3. RENDERER
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  renderer.setSize(window.innerWidth, window.innerHeight)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  if (canvasContainer.value) {
    canvasContainer.value.appendChild(renderer.domElement)
  }

  // 4. ORBIT CONTROLS — 'controls' DEĞİL 'orbitCtrl'!
  orbitCtrl = new OrbitControls(camera, renderer.domElement)
  orbitCtrl.enableDamping = true
  orbitCtrl.dampingFactor = 0.05
  orbitCtrl.maxPolarAngle = Math.PI / 2 + 0.2
  orbitCtrl.minDistance = 3
  orbitCtrl.maxDistance = 12
  orbitCtrl.target.set(0, 0.5, 0)

  // 5. IŞIKLANDIRMA
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.4)
  scene.add(ambientLight)

  const dirLight = new THREE.DirectionalLight(0x9d4edd, 1.5)
  dirLight.position.set(5, 8, 5)
  scene.add(dirLight)

  const backLight = new THREE.DirectionalLight(0x00f0ff, 0.8)
  backLight.position.set(-5, 3, -5)
  scene.add(backLight)

  const pointLight = new THREE.PointLight(0x00f0ff, 1, 10)
  pointLight.position.set(0, -1, 2)
  scene.add(pointLight)

  // 6. ZEMIN IZGARASI
  const gridHelper = new THREE.GridHelper(30, 30, 0x00f0ff, 0x1a1a2e)
  gridHelper.position.y = -2
  scene.add(gridHelper)

  // 7. NEON PLATFORM
  const platformGeo = new THREE.CylinderGeometry(2, 2.3, 0.15, 64)
  const platformMat = new THREE.MeshStandardMaterial({ 
    color: 0x0a0a12,
    emissive: 0x00f0ff,
    emissiveIntensity: 0.25,
    metalness: 0.9,
    roughness: 0.15
  })
  const platform = new THREE.Mesh(platformGeo, platformMat)
  platform.position.y = -2
  scene.add(platform)

  // Platform neon halkası
  const platformRingGeo = new THREE.TorusGeometry(2.15, 0.04, 16, 100)
  const platformRingMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.9 })
  const platformRing = new THREE.Mesh(platformRingGeo, platformRingMat)
  platformRing.rotation.x = Math.PI / 2
  platformRing.position.y = -1.92
  scene.add(platformRing)

  // 8. KARAKTER GRUBU
  characterGroup = new THREE.Group()
  scene.add(characterGroup)

  // === KARAKTER GÖRSELINI YÜKLE (SPRITE) ===
  const imageUrl = props.character.fullImage || props.character.previewImage || 'https://images.unsplash.com/photo-1618641986557-1af230874510?w=600&q=80'
  
  const textureLoader = new THREE.TextureLoader()
  textureLoader.load(
    imageUrl,
    (texture) => {
      texture.colorSpace = THREE.SRGBColorSpace
      
      const spriteMaterial = new THREE.SpriteMaterial({ 
        map: texture,
        transparent: true,
        alphaTest: 0.5,
        depthWrite: false
      })
      
      const sprite = new THREE.Sprite(spriteMaterial)
      const aspect = texture.image ? (texture.image.width / texture.image.height) : 0.66
      const height = 4
      sprite.scale.set(height * aspect, height, 1)
      sprite.position.set(0, 0.2, 0)
      sprite.center.set(0.5, 0.5)
      
      characterGroup.add(sprite)
      isLoading.value = false
    },
    undefined,
    (error) => {
      console.error('Karakter görseli yüklenemedi:', error)
      isLoading.value = false
    }
  )

  // 9. NEON HALKALAR
  const ringGeo1 = new THREE.TorusGeometry(2.8, 0.02, 16, 100)
  const ringMat1 = new THREE.MeshBasicMaterial({ color: 0x9d4edd, transparent: true, opacity: 0.7 })
  ring1 = new THREE.Mesh(ringGeo1, ringMat1)
  ring1.rotation.x = Math.PI / 2
  ring1.position.y = 0.5
  characterGroup.add(ring1)

  const ringGeo2 = new THREE.TorusGeometry(2.2, 0.015, 16, 100)
  const ringMat2 = new THREE.MeshBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.5 })
  ring2 = new THREE.Mesh(ringGeo2, ringMat2)
  ring2.rotation.x = Math.PI / 2
  ring2.position.y = 0.5
  characterGroup.add(ring2)

  // 10. UÇUŞAN PARÇACIKLAR
  const particleGeo = new THREE.BufferGeometry()
  const particleCount = 500
  const posArray = new Float32Array(particleCount * 3)
  for(let i = 0; i < particleCount * 3; i++) {
    posArray[i] = (Math.random() - 0.5) * 14
  }
  particleGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3))
  const particleMat = new THREE.PointsMaterial({ 
    size: 0.04, 
    color: new THREE.Color(props.character.auraColor || '#9d4edd'),
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending
  })
  particles = new THREE.Points(particleGeo, particleMat)
  scene.add(particles)

  window.addEventListener('resize', onWindowResize)
  
  // BAŞLAT
  animate(performance.now())
}

function onWindowResize() {
  if(!camera || !renderer) return
  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(window.innerWidth, window.innerHeight)
}

function animate(currentTime: number) {
  animationId = requestAnimationFrame(animate)
  const delta = 0.016

  if (ring1) {
    ring1.rotation.z += 0.4 * delta
    ring1.rotation.x = Math.PI / 2 + Math.sin(currentTime * 0.0008) * 0.15
  }
  if (ring2) {
    ring2.rotation.z -= 0.7 * delta
    ring2.rotation.x = Math.PI / 2 + Math.cos(currentTime * 0.001) * 0.1
  }
  if (particles) {
    particles.rotation.y += 0.08 * delta
  }
  if (characterGroup) {
    characterGroup.position.y = Math.sin(currentTime * 0.0015) * 0.08
  }

  orbitCtrl.update()
  renderer.render(scene, camera)
}
</script>

<style scoped>
/* Ekstra stiller gerekirse buraya */
</style>