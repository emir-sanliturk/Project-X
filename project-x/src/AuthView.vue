<template>
  <div class="flex flex-col items-center justify-center h-screen px-6 bg-gray-950 text-white relative overflow-hidden">
    <div class="absolute top-[-10%] left-[-10%] w-96 h-96 bg-cyan-500/20 rounded-full blur-[100px]"></div>
    <div class="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-purple-500/20 rounded-full blur-[100px]"></div>

    <h1 class="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 mb-10 tracking-tighter z-10">
      PROJECT X
    </h1>

    <div class="w-full max-w-sm bg-gray-900/60 p-8 rounded-[2rem] border border-white/10 backdrop-blur-md z-10 shadow-2xl">
      <h2 class="text-2xl font-bold mb-6 text-center">Sisteme Giriş</h2>
      
      <input type="email" placeholder="E-posta adresi" class="w-full mb-4 px-5 py-4 bg-black/50 border border-gray-800 rounded-2xl focus:border-cyan-400 focus:outline-none transition-colors text-sm" />
      <input type="password" placeholder="Şifre" class="w-full mb-8 px-5 py-4 bg-black/50 border border-gray-800 rounded-2xl focus:border-cyan-400 focus:outline-none transition-colors text-sm" />
      
      <button class="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold py-4 rounded-2xl hover:opacity-90 transition-opacity shadow-[0_0_20px_rgba(6,182,212,0.4)]">
        BAĞLANTIYI KUR
      </button>
    </div>
  </div>
</template>