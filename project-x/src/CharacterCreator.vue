<template>
  <div class="min-h-screen bg-[#0a0a12] text-white font-sans overflow-hidden flex flex-col">
    
    <!-- Header -->
    <header class="px-6 py-4 flex items-center justify-between border-b border-white/5 bg-[#0a0a12]/90 backdrop-blur-md z-10">
      <div class="flex items-center gap-2">
        <div class="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center text-sm">🤖</div>
        <span class="text-lg font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">PROJECT X</span>
      </div>
      <h1 class="text-sm font-bold text-gray-300">Karakterini Yarat & Şekillendir</h1>
      <div class="w-8"></div>
    </header>

    <!-- Sekmeler -->
    <div class="flex justify-center gap-1 p-2 bg-[#0f0f1a] border-b border-white/5">
      <button 
        v-for="tab in tabs" 
        :key="tab.id"
        @click="activeTab = tab.id"
        class="px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5"
        :class="activeTab === tab.id ? 'bg-purple-600/30 text-purple-300 border border-purple-500/50' : 'text-gray-500 hover:text-gray-300'"
      >
        <span>{{ tab.icon }}</span>
        {{ tab.label }}
      </button>
    </div>

    <!-- Filtreler (sadece Görünüm sekmesinde) -->
    <div v-if="activeTab === 'appearance'" class="flex gap-2 px-6 py-3 overflow-x-auto hide-scrollbar">
      <span class="text-[10px] text-gray-500 uppercase tracking-wider self-center mr-2">Filtre:</span>
      <button 
        v-for="f in filters" 
        :key="f"
        @click="activeFilter = f"
        class="px-3 py-1 rounded-full text-[11px] font-bold transition-all whitespace-nowrap"
        :class="activeFilter === f ? 'bg-purple-600 text-white' : 'bg-white/5 text-gray-400 border border-white/10 hover:bg-white/10'"
      >
        {{ f }}
      </button>
    </div>

    <!-- İçerik Alanı -->
    <main class="flex-1 overflow-y-auto hide-scrollbar px-6 py-4 pb-32">
      
      <!-- GÖRÜNÜM -->
      <div v-if="activeTab === 'appearance'" class="space-y-6">
        <div class="flex items-center justify-between mb-3">
          <h2 class="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
            <span>✂️</span> Saç Stili
          </h2>
          <span class="text-[10px] text-gray-600">Kısa & Neon</span>
        </div>
        
        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          <div 
            v-for="hair in filteredHairStyles" 
            :key="hair.id"
            @click="selectHair(hair)"
            class="relative rounded-2xl overflow-hidden cursor-pointer transition-all group"
            :class="selectedHair?.id === hair.id ? 'ring-2 ring-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.4)]' : 'border border-white/10 hover:border-white/30'"
          >
            <div class="aspect-square bg-gray-900 relative">
              <img :src="hair.image" class="w-full h-full object-cover" :alt="hair.name" />
              <div v-if="selectedHair?.id === hair.id" class="absolute top-2 right-2 w-6 h-6 rounded-full bg-purple-600 flex items-center justify-center text-xs shadow-lg">✓</div>
            </div>
            <div class="p-2 bg-gray-950/80">
              <p class="text-[10px] font-bold text-gray-300 truncate">{{ hair.name }}</p>
              <p class="text-[9px] text-gray-600">{{ hair.genderLabel }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- TARZ -->
      <div v-if="activeTab === 'style'" class="space-y-6">
        <h2 class="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-2">
          <span>👕</span> Zırh & Kıyafet
        </h2>
        <div class="grid grid-cols-2 gap-3">
          <div 
            v-for="outfit in outfits" 
            :key="outfit.id"
            @click="selectedOutfit = outfit"
            class="relative rounded-2xl overflow-hidden cursor-pointer transition-all"
            :class="selectedOutfit?.id === outfit.id ? 'ring-2 ring-purple-500 shadow-[0_0_20px_rgba(147,51,234,0.4)]' : 'border border-white/10 hover:border-white/30'"
          >
            <div class="aspect-[4/3] bg-gray-900 relative">
              <img :src="outfit.image" class="w-full h-full object-cover" :alt="outfit.name" />
              <div v-if="selectedOutfit?.id === outfit.id" class="absolute top-2 right-2 w-6 h-6 rounded-full bg-purple-600 flex items-center justify-center text-xs shadow-lg">✓</div>
            </div>
            <div class="p-3 bg-gray-950/80">
              <p class="text-xs font-bold text-gray-200">{{ outfit.name }}</p>
              <p class="text-[10px] text-gray-500 mt-0.5">{{ outfit.desc }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- KARAKTER & AURA -->
      <div v-if="activeTab === 'aura'" class="space-y-8">
        
        <!-- Cilt -->
        <div>
          <h2 class="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-2">
            <span>🧬</span> Cilt Tipi
          </h2>
          <div class="flex flex-wrap gap-2">
            <button 
              v-for="skin in skins" 
              :key="skin.id"
              @click="selectedSkin = skin"
              class="px-4 py-2.5 rounded-xl text-xs font-bold transition-all border"
              :class="selectedSkin?.id === skin.id ? 'bg-cyan-600/20 border-cyan-500/50 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.3)]' : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'"
            >
              {{ skin.name }}
            </button>
          </div>
        </div>

        <!-- Aura -->
        <div>
          <h2 class="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-2">
            <span>⚡</span> Aura Rengi
          </h2>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div 
              v-for="aura in auras" 
              :key="aura.id"
              @click="selectedAura = aura"
              class="relative rounded-xl p-3 cursor-pointer transition-all border text-center"
              :class="selectedAura?.id === aura.id ? 'border-white/30 shadow-[0_0_20px_rgba(147,51,234,0.3)]' : 'border-white/5 hover:border-white/20'"
              :style="{ background: `linear-gradient(135deg, ${aura.color}20, transparent)` }"
            >
              <div v-if="selectedAura?.id === aura.id" class="absolute top-2 right-2 w-5 h-5 rounded-full bg-white flex items-center justify-center text-[10px] text-black font-bold">✓</div>
              <div class="w-8 h-8 rounded-full mx-auto mb-2 border-2 border-white/20 shadow-lg" :style="{ background: aura.color, boxShadow: `0 0 15px ${aura.color}` }"></div>
              <p class="text-[10px] font-bold text-gray-200">{{ aura.name }}</p>
            </div>
          </div>
        </div>
      </div>
    </main>

    <!-- Alt Buton -->
    <div class="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#0a0a12] via-[#0a0a12] to-transparent z-20">
      <button 
        @click="confirmCharacter"
        :disabled="!canConfirm"
        class="w-full max-w-md mx-auto py-4 rounded-2xl font-bold text-sm tracking-wide transition-all active:scale-95 flex items-center justify-center gap-2"
        :class="canConfirm ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-[0_0_30px_rgba(147,51,234,0.5)] hover:shadow-[0_0_40px_rgba(147,51,234,0.7)]' : 'bg-gray-800 text-gray-600 cursor-not-allowed'"
      >
        Karakteri Doğrula & 3D İncele 🚀
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const emit = defineEmits<{
  confirm: [character: any]
}>()

// Sekmeler
const activeTab = ref<'appearance' | 'style' | 'aura'>('appearance')
const tabs = [
  { id: 'appearance' as const, label: 'Görünüm', icon: '🎭' },
  { id: 'style' as const, label: 'Tarz', icon: '👕' },
  { id: 'aura' as const, label: 'Karakter & Aura', icon: '⚡' }
]

// Filtreler
const activeFilter = ref('Tümü')
const filters = ['Tümü', 'Erkek', 'Kadın', 'Unisex']

// ===== SAÇ STİLLERİ (TEKRAR YOK, HEPSİ BENZERSİZ) =====
const hairStyles = [
  // ERKEK
  { id: 'm1', name: 'Cyberpunk Kırpık', gender: 'Erkek', genderLabel: 'Erkek', image: 'https://images.unsplash.com/photo-1618641986557-1af230874510?w=400&q=80' },
  { id: 'm2', name: 'Neon Undercut', gender: 'Erkek', genderLabel: 'Erkek', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80' },
  { id: 'm3', name: 'Sıfır Numara LED Kafatası', gender: 'Erkek', genderLabel: 'Erkek', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80' },
  { id: 'm4', name: 'Alev Tepesi', gender: 'Erkek', genderLabel: 'Erkek', image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&q=80' },
  { id: 'm5', name: 'Asimetrik Holo-Şerit', gender: 'Erkek', genderLabel: 'Erkek', image: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=400&q=80' },
  // KADIN
  { id: 'f1', name: 'Siber Samuray Topuzu', gender: 'Kadın', genderLabel: 'Kadın', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80' },
  { id: 'f2', name: 'Biyolüminesans Bukle', gender: 'Kadın', genderLabel: 'Kadın', image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&q=80' },
  { id: 'f3', name: 'Plasma Tül Perde', gender: 'Kadın', genderLabel: 'Kadın', image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&q=80' },
  { id: 'f4', name: 'Holo-Kristal Örgü', gender: 'Kadın', genderLabel: 'Kadın', image: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=400&q=80' },
  { id: 'f5', name: 'Void Tüyleri', gender: 'Kadın', genderLabel: 'Kadın', image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&q=80' },
  // UNISEX
  { id: 'u1', name: 'Kuantum Dalgalar', gender: 'Unisex', genderLabel: 'Unisex', image: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=400&q=80' },
  { id: 'u2', name: 'Neon Mohawk', gender: 'Unisex', genderLabel: 'Unisex', image: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=400&q=80' },
]

const filteredHairStyles = computed(() => {
  if (activeFilter.value === 'Tümü') return hairStyles
  return hairStyles.filter(h => h.gender === activeFilter.value)
})

// ===== TARZ / KIYAFETLER =====
const outfits = [
  { id: 'o1', name: 'Siber Samuray Zırhı', desc: 'Tam zırh, neon işlemeli', image: 'https://images.unsplash.com/photo-1614726365723-49cfae9278b7?w=400&q=80' },
  { id: 'o2', name: 'Neon Gezgin Ceketi', desc: 'Açık, sokak stili', image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=400&q=80' },
  { id: 'o3', name: 'Holo-Plazma Pelerin', desc: 'Uzun, akışkan ışıklı', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80' },
  { id: 'o4', name: 'Kuantum Assassin', desc: 'Siyah, kırmızı led', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80' },
  { id: 'o5', name: 'Biyo-Mekanik Egzoskeleton', desc: 'Yarı robotik, açık panelli', image: 'https://images.unsplash.com/photo-1618641986557-1af230874510?w=400&q=80' },
  { id: 'o6', name: 'Crystal Weaver Elbisesi', desc: 'Kristal parçacıklı, zarif', image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&q=80' },
  { id: 'o7', name: 'Void Walker Montu', desc: 'Uzun, koyu, mor iç ışıklı', image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&q=80' },
  { id: 'o8', name: 'Neon Streetwear Set', desc: 'Günlük, neon detaylı', image: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=400&q=80' },
]

// ===== CİLT TİPLERİ =====
const skins = [
  { id: 's1', name: 'Standart İnsan' },
  { id: 's2', name: 'Metalik Kaplama' },
  { id: 's3', name: 'Biyolüminesans Damarlı' },
  { id: 's4', name: 'Holografik Yarı-Saydam' },
  { id: 's5', name: 'Karbon Fiber Doku' },
  { id: 's6', name: 'Neon Dövmeli' },
]

// ===== AURA RENKLERİ =====
const auras = [
  { id: 'a1', name: 'Electric Purple', color: '#9d4edd' },
  { id: 'a2', name: 'Neon Cyan', color: '#00f0ff' },
  { id: 'a3', name: 'Crimson Pulse', color: '#ff006e' },
  { id: 'a4', name: 'Golden Glitch', color: '#ffb703' },
  { id: 'a5', name: 'Frost Byte', color: '#90e0ef' },
  { id: 'a6', name: 'Solar Flare', color: '#fb8500' },
  { id: 'a7', name: 'Void Black', color: '#240046' },
  { id: 'a8', name: 'Radioactive Green', color: '#39ff14' },
]

// Seçimler
const selectedHair = ref(hairStyles[0])
const selectedOutfit = ref(outfits[0])
const selectedSkin = ref(skins[0])
const selectedAura = ref(auras[0])

const selectHair = (hair: any) => { selectedHair.value = hair }

const canConfirm = computed(() => selectedHair.value && selectedOutfit.value && selectedSkin.value && selectedAura.value)

const confirmCharacter = () => {
  if (!canConfirm.value) return
  emit('confirm', {
    id: Date.now().toString(),
    name: selectedHair.value.name,
    gender: selectedHair.value.gender,
    hairStyle: selectedHair.value.name,
    outfit: selectedOutfit.value.name,
    skin: selectedSkin.value.name,
    aura: selectedAura.value.name,
    auraColor: selectedAura.value.color,
    previewImage: selectedHair.value.image,
    fullImage: selectedHair.value.image // Gerçek projede tam boy görsel
  })
}
</script>

<style>
.hide-scrollbar::-webkit-scrollbar { display: none; }
.hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
</style>