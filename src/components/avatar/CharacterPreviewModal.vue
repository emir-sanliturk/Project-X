<template>
  <div class="fixed inset-0 z-50 flex flex-col bg-[#09090e] text-white overflow-hidden">
    <header class="w-full px-4 py-3 flex items-center justify-between border-b border-purple-900/30 bg-[#0a0a12]/90 z-10 backdrop-blur-md">
      <button @click="$emit('back')" class="p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 active:scale-95">
        <span class="text-lg">←</span>
      </button>
      <h2 class="text-sm font-bold text-white">Nihai Olarak Onayla</h2>
      <div class="px-3 py-1 rounded-full bg-emerald-900/30 border border-emerald-500/50 text-emerald-400 text-[10px] font-bold">⚡ HOLOGRAM V4.2 ONLINE</div>
    </header>

    <div ref="canvasContainer" class="flex-1 relative w-full cursor-grab active:cursor-grabbing">
      <div class="absolute right-3 top-1/2 -translate-y-1/2 flex flex-col gap-2 z-10">
        <button v-for="(btn, i) in uiButtons" :key="i" @click="btn.action" class="w-11 h-11 rounded-xl bg-gray-900/70 border border-gray-700 flex items-center justify-center text-lg hover:border-cyan-500 hover:text-cyan-400 transition-all active:scale-90" :class="{ 'border-cyan-500 text-cyan-400': btn.active }">{{ btn.icon }}</button>
      </div>
      <div class="absolute top-3 right-16 z-10 px-2 py-1 rounded-lg bg-black/50 border border-white/10 backdrop-blur-sm">
        <span class="text-[10px] text-gray-400 flex items-center gap-1"><span class="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>Three.js WebGL Engine</span>
      </div>
      <div v-if="loading" class="absolute inset-0 flex items-center justify-center z-0">
        <div class="w-12 h-12 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    </div>

    <footer class="w-full p-4 bg-[#0a0a12]/95 border-t border-purple-900/30 z-10 backdrop-blur-md space-y-3">
      <div class="flex gap-3 max-w-2xl mx-auto">
        <button @click="$emit('confirm')" class="flex-1 py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-sm shadow-[0_0_25px_rgba(147,51,234,0.4)] active:scale-95">Karakteri Nihai Olarak Onayla 🚀</button>
        <button @click="$emit('back')" class="px-6 py-3.5 rounded-2xl bg-gray-800/80 border border-gray-600 text-gray-300 font-bold text-sm active:scale-95">Geri Dön & Düzenle</button>
      </div>
      <div class="flex flex-wrap justify-center gap-2 max-w-2xl mx-auto">
        <span class="px-3 py-1.5 rounded-full bg-gray-900/80 border border-gray-700 text-[10px] text-gray-300">💇 Saç: <strong class="text-white">{{ character.hairStyle }}</strong></span>
        <span class="px-3 py-1.5 rounded-full bg-gray-900/80 border border-gray-700 text-[10px] text-gray-300">🧬 Cilt: <strong class="text-white">{{ character.skin }}</strong></span>
        <span class="px-3 py-1.5 rounded-full bg-gray-900/80 border border-gray-700 text-[10px] text-gray-300">👕 Tema: <strong class="text-white">{{ character.outfit }}</strong></span>
        <span class="px-3 py-1.5 rounded-full bg-gray-900/80 border border-gray-700 text-[10px]" :style="{ color: character.auraColor || '#9d4edd' }">⚡ Aura: <strong>{{ character.aura }}</strong></span>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

interface CharData {
  name: string
  hairStyle: string
  outfit: string
  skin: string
  aura: string
  auraColor?: string
  fullImage: string
  previewImage?: string
}

defineProps<{ character: CharData }>()
defineEmits(['back', 'confirm'])

const canvasContainer = ref<HTMLDivElement | null>(null)
const loading = ref(true)

// UI butonları - ismi 'controls' DEĞİL
const uiButtons = ref([
  { icon: '🔍', action: () => { if(cam) cam.position.z = Math.max(3, cam.position.z - 1) }, active: false },
  { icon: '🔄', action: () => { autoSpin = !autoSpin; if(orbit) orbit.autoRotate = autoSpin }, active: false },
  { icon: '👋', action: () => {}, active: false },
  { icon: '⏸️', action: () => { cancelAnimationFrame(animId); setTimeout(() => loop(performance.now()), 100) }, active: false },
  { icon: '⚙️', action: () => {}, active: false },
])

let scene: THREE.Scene, cam: THREE.PerspectiveCamera, renderer: THREE.WebGLRenderer, orbit: OrbitControls
let animId: number, charGroup: THREE.Group, ringA: THREE.Mesh, ringB: THREE.Mesh, pts: THREE.Points
let autoSpin = false

onMounted(() => init())
onBeforeUnmount(() => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize); if(renderer) renderer.dispose() })

function init() {
  scene = new THREE.Scene()
  scene.background = new THREE.Color('#09090e')
  scene.fog = new THREE.Fog('#09090e', 10, 25)

  cam = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100)
  cam.position.set(0, 1, 7)

  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  renderer.setSize(window.innerWidth, window.innerHeight)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  canvasContainer.value?.appendChild(renderer.domElement)

  orbit = new OrbitControls(cam, renderer.domElement)
  orbit.enableDamping = true
  orbit.dampingFactor = 0.05
  orbit.maxPolarAngle = Math.PI / 2 + 0.2
  orbit.minDistance = 3
  orbit.maxDistance = 12
  orbit.target.set(0, 0.5, 0)

  scene.add(new THREE.AmbientLight(0xffffff, 0.4))
  const dl = new THREE.DirectionalLight(0x9d4edd, 1.5); dl.position.set(5,8,5); scene.add(dl)
  const bl = new THREE.DirectionalLight(0x00f0ff, 0.8); bl.position.set(-5,3,-5); scene.add(bl)
  const pl = new THREE.PointLight(0x00f0ff, 1, 10); pl.position.set(0,-1,2); scene.add(pl)

  const grid = new THREE.GridHelper(30, 30, 0x00f0ff, 0x1a1a2e)
  grid.position.y = -2; scene.add(grid)

  const plat = new THREE.Mesh(
    new THREE.CylinderGeometry(2, 2.3, 0.15, 64),
    new THREE.MeshStandardMaterial({ color: 0x0a0a12, emissive: 0x00f0ff, emissiveIntensity: 0.25, metalness: 0.9, roughness: 0.15 })
  )
  plat.position.y = -2; scene.add(plat)

  const pr = new THREE.Mesh(new THREE.TorusGeometry(2.15, 0.04, 16, 100), new THREE.MeshBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.9 }))
  pr.rotation.x = Math.PI / 2; pr.position.y = -1.92; scene.add(pr)

  charGroup = new THREE.Group(); scene.add(charGroup)

  // KARAKTER GÖRSELI - Sprite olarak
  const propsChar = (document.querySelector('[data-char]') as any)?.__vueParentComponent?.props?.character
  // Üstteki props'a erişemeyiz burada, bu yüzden defineProps'tan gelen character.fullImage kullanılacak
  // Ama script içinde props'a erişmek için:
  // props değişkenine atayalım:
  
  const p = (uiButtons as any)._?.[0]?.v?.ctx?.$?.props || {}
  const imgUrl = p.character?.fullImage || p.character?.previewImage || 'https://images.unsplash.com/photo-1618641986557-1af230874510?w=600&q=80'

  const loader = new THREE.TextureLoader()
  loader.load(imgUrl, (tex) => {
    tex.colorSpace = THREE.SRGBColorSpace
    const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, alphaTest: 0.5, depthWrite: false })
    const spr = new THREE.Sprite(mat)
    const aspect = tex.image?.width / tex.image?.height || 0.66
    spr.scale.set(4 * aspect, 4, 1)
    spr.position.set(0, 0.2, 0)
    spr.center.set(0.5, 0.5)
    charGroup.add(spr)
    loading.value = false
  }, undefined, () => { loading.value = false })

  // Halkalar
  ringA = new THREE.Mesh(new THREE.TorusGeometry(2.8, 0.02, 16, 100), new THREE.MeshBasicMaterial({ color: 0x9d4edd, transparent: true, opacity: 0.7 }))
  ringA.rotation.x = Math.PI / 2; ringA.position.y = 0.5; charGroup.add(ringA)

  ringB = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.015, 16, 100), new THREE.MeshBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.5 }))
  ringB.rotation.x = Math.PI / 2; ringB.position.y = 0.5; charGroup.add(ringB)

  // Parçacıklar
  const geo = new THREE.BufferGeometry()
  const arr = new Float32Array(500 * 3)
  for(let i = 0; i < 500 * 3; i++) arr[i] = (Math.random() - 0.5) * 14
  geo.setAttribute('position', new THREE.BufferAttribute(arr, 3))
  pts = new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.04, color: new THREE.Color(p.character?.auraColor || '#9d4edd'), transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending }))
  scene.add(pts)

  window.addEventListener('resize', resize)
  loop(performance.now())
}

function resize() {
  if(!cam || !renderer) return
  cam.aspect = window.innerWidth / window.innerHeight
  cam.updateProjectionMatrix()
  renderer.setSize(window.innerWidth, window.innerHeight)
}

function loop(t: number) {
  animId = requestAnimationFrame(loop)
  const d = 0.016
  if(ringA) { ringA.rotation.z += 0.4*d; ringA.rotation.x = Math.PI/2 + Math.sin(t*0.0008)*0.15 }
  if(ringB) { ringB.rotation.z -= 0.7*d; ringB.rotation.x = Math.PI/2 + Math.cos(t*0.001)*0.1 }
  if(pts) pts.rotation.y += 0.08*d
  if(charGroup) charGroup.position.y = Math.sin(t*0.0015)*0.08
  orbit.update()
  renderer.render(scene, cam)
}
</script>
