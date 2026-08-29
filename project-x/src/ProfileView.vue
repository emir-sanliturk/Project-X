<template>
  <div class="pt-10 px-6 pb-28 h-screen overflow-y-auto hide-scrollbar flex flex-col items-center bg-gray-950 text-white relative">
    
    <div class="relative mb-4">
      <div class="w-32 h-32 rounded-full border-4 border-cyan-500 p-1 relative z-10 shadow-[0_0_30px_rgba(6,182,212,0.4)]">
        <img src="https://i.pravatar.cc/150?img=60" class="w-full h-full rounded-full object-cover" />
      </div>
      <button class="absolute bottom-0 right-0 z-20 w-10 h-10 bg-purple-500 rounded-full border-4 border-gray-950 flex items-center justify-center text-sm">✏️</button>
    </div>

    <h2 class="text-3xl font-black tracking-tight mb-1">Alex_Code</h2>
    <p class="text-cyan-400 text-sm font-medium mb-8 bg-cyan-500/10 px-4 py-1 rounded-full">Seviye 42 • Sınıf: Netrunner</p>

    <div class="w-full grid grid-cols-3 gap-4 mb-10">
      <div class="bg-gray-900/50 p-4 rounded-3xl text-center border border-white/5 backdrop-blur-sm">
        <div class="text-2xl font-black">128</div>
        <div class="text-[10px] text-gray-500 uppercase tracking-wider font-bold mt-1">Eşleşme</div>
      </div>
      <div class="bg-gray-900/50 p-4 rounded-3xl text-center border border-white/5 backdrop-blur-sm">
        <div class="text-2xl font-black">45</div>
        <div class="text-[10px] text-gray-500 uppercase tracking-wider font-bold mt-1">Gönderi</div>
      </div>
      <div class="bg-gray-900/50 p-4 rounded-3xl text-center border border-white/5 backdrop-blur-sm">
        <div class="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">PRO</div>
        <div class="text-[10px] text-gray-500 uppercase tracking-wider font-bold mt-1">Statü</div>
      </div>
    </div>

    <div class="w-full flex flex-col gap-3 mb-8">
      <button class="w-full p-4 bg-gray-900/40 rounded-2xl border border-white/5 flex justify-between items-center text-sm font-medium hover:bg-gray-800 transition">
        <span>⚙️ Sistem Ayarları</span> <span>❯</span>
      </button>
      <button class="w-full p-4 bg-gray-900/40 rounded-2xl border border-white/5 flex justify-between items-center text-sm font-medium hover:bg-gray-800 transition">
        <span>🔒 Gizlilik & Güvenlik</span> <span>❯</span>
      </button>
    </div>

    <button class="w-full py-4 bg-red-500/10 text-red-500 border border-red-500/20 rounded-2xl font-bold hover:bg-red-500/20 transition-colors">
      SİSTEMDEN ÇIKIŞ YAP
    </button>
  </div>
</template>