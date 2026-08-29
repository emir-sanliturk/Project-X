<template>
  <div class="flex flex-col h-screen bg-gray-950 text-white relative">
    
    <header class="h-20 pt-8 px-4 flex items-center justify-between bg-gray-950/90 backdrop-blur-md border-b border-white/5 z-20">
      <div class="flex items-center gap-3">
        <router-link to="/sohbetler" class="w-10 h-10 flex items-center justify-center bg-gray-900 rounded-full text-sm hover:bg-gray-800 transition">❮</router-link>
        <div class="flex items-center gap-3">
          <img src="https://i.pravatar.cc/150?img=5" class="w-10 h-10 rounded-full object-cover" />
          <div>
            <h2 class="font-bold text-sm leading-tight">Lexi</h2>
            <span class="text-[10px] text-emerald-400">Sistemde</span>
          </div>
        </div>
      </div>
      <button class="text-xl">⋮</button>
    </header>

    <main class="flex-1 overflow-y-auto p-4 flex flex-col gap-4 pb-24">
      <div class="bg-gray-800 self-start p-4 rounded-3xl rounded-tl-sm max-w-[80%] text-sm shadow-md">
        Naber? Akşamki siber partiye geliyor musun?
      </div>
      <div class="bg-cyan-600 self-end p-4 rounded-3xl rounded-tr-sm max-w-[80%] text-sm text-white shadow-[0_5px_15px_rgba(6,182,212,0.2)]">
        Selam! Kesinlikle oradayım. Donanımı güncelledim.
      </div>
    </main>

    <footer class="absolute bottom-0 w-full p-4 bg-gray-950/90 backdrop-blur-md border-t border-white/5 flex gap-3 z-20 pb-safe">
      <button class="w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-2xl bg-purple-500/10 text-purple-400 border border-purple-500/30 text-xl hover:bg-purple-500/20 transition active:scale-95">🪄</button>
      <input type="text" placeholder="Sinyal gönder..." class="flex-1 bg-gray-900 border border-white/10 rounded-2xl px-5 text-sm focus:outline-none focus:border-cyan-400 transition-colors" />
      <button class="w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-2xl bg-cyan-500 text-black font-black text-xl hover:bg-cyan-400 transition active:scale-95">↑</button>
    </footer>
  </div>
</template>

<style scoped>
.pb-safe { padding-bottom: calc(1rem + env(safe-area-inset-bottom)); }
</style>