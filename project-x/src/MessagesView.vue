<template>
  <div class="pt-6 px-4 pb-28 h-screen overflow-y-auto hide-scrollbar bg-gray-950 text-white">
    <h2 class="text-3xl font-black mb-6 tracking-tight">Bağlantılar</h2>
    
    <div class="flex overflow-x-auto gap-4 pb-6 mb-2 hide-scrollbar">
      <div class="flex flex-col items-center gap-2 min-w-[4.5rem] cursor-pointer">
        <div class="w-16 h-16 rounded-full border-2 border-cyan-500 p-0.5 relative shadow-[0_0_15px_rgba(6,182,212,0.3)]">
          <img src="https://i.pravatar.cc/150?img=5" class="w-full h-full rounded-full object-cover" />
          <span class="absolute bottom-0 right-0 w-4 h-4 bg-emerald-400 rounded-full border-2 border-black"></span>
        </div>
        <span class="text-xs font-bold">Lexi</span>
      </div>
      <div class="flex flex-col items-center gap-2 min-w-[4.5rem] cursor-pointer opacity-70">
        <div class="w-16 h-16 rounded-full border-2 border-gray-700 p-0.5">
          <img src="https://i.pravatar.cc/150?img=8" class="w-full h-full rounded-full object-cover grayscale" />
        </div>
        <span class="text-xs font-medium">Kael</span>
      </div>
    </div>

    <div class="flex flex-col gap-3">
      <router-link to="/sohbet/1" class="flex items-center gap-4 p-4 bg-gray-900/40 rounded-3xl border border-white/5 hover:bg-gray-800/50 transition-colors">
        <img src="https://i.pravatar.cc/150?img=5" class="w-14 h-14 rounded-full object-cover" />
        <div class="flex-1 overflow-hidden">
          <div class="flex justify-between items-center mb-1">
            <h3 class="font-bold text-sm text-cyan-50">Lexi</h3>
            <span class="text-[10px] text-cyan-500 font-bold">14:05</span>
          </div>
          <p class="text-xs text-gray-400 truncate">Siber partiye geliyor musun?</p>
        </div>
        <div class="w-2.5 h-2.5 bg-cyan-500 rounded-full shadow-[0_0_8px_rgba(6,182,212,0.8)]"></div>
      </router-link>
    </div>
  </div>
</template>