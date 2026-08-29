<template>
  <div class="pt-6 px-4 pb-28 h-screen overflow-y-auto hide-scrollbar bg-gray-950 text-white">
    <header class="flex justify-between items-center mb-6">
      <h2 class="text-3xl font-black tracking-tight">Akış</h2>
      <button class="w-10 h-10 rounded-full bg-gray-900 border border-white/10 flex items-center justify-center text-xl">➕</button>
    </header>

    <div class="bg-gray-900/50 p-5 rounded-3xl border border-white/5 mb-5 backdrop-blur-sm">
      <div class="flex items-center gap-3 mb-4">
        <img src="https://i.pravatar.cc/150?img=11" class="w-12 h-12 rounded-full border-2 border-cyan-500 object-cover" />
        <div>
          <h3 class="font-bold text-sm">Neon_Rider</h3>
          <p class="text-xs text-gray-500">2 saat önce Sektör 7'de</p>
        </div>
      </div>
      <p class="text-gray-300 text-sm mb-4 leading-relaxed">Yeni donanımları test ediyorum. Hız inanılmaz seviyede! ⚡️</p>
      <img src="https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=600&q=80" class="w-full h-56 object-cover rounded-2xl mb-4" />
      
      <div class="flex gap-6 text-sm font-medium text-gray-400">
        <button class="flex items-center gap-2 hover:text-cyan-400 transition-colors">🔥 124</button>
        <button class="flex items-center gap-2 hover:text-cyan-400 transition-colors">💬 12</button>
        <button class="flex items-center gap-2 ml-auto hover:text-purple-400 transition-colors">↗ Paylaş</button>
      </div>
    </div>
  </div>
</template>