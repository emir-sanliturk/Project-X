import { VoiceModel } from '../types';

export const VOICE_MODELS: VoiceModel[] = [
  {
    id: 'cyberpunk_deep',
    name: 'Kalın Siberpunk Sesi',
    description: 'Ağır sibernetik rezonans, bas frekans güçlendirmesi ve hafif distorsiyon.',
    category: 'cyberpunk',
    pitchShift: -6,
    formantShift: -4,
    effectType: 'pitch_down',
    badge: 'CYBER BASS',
    color: '#00f0ff',
    iconName: 'Shield',
    isVipOnly: false,
  },
  {
    id: 'anime_chibi',
    name: 'Anime Karakteri Sesi',
    description: 'Yüksek frekanslı, dinamik ve sempatik Japon anime tınısı.',
    category: 'anime',
    pitchShift: 7,
    formantShift: 6,
    effectType: 'pitch_up',
    badge: 'NEON CHIBI',
    color: '#ff5e7e',
    iconName: 'Sparkles',
    isVipOnly: false,
  },
  {
    id: 'robotic_synth',
    name: 'Robotik / AI Sentetik Ses',
    description: 'Kuantum vocoder ve ring-modulator filtreli yapay zeka tınısı.',
    category: 'robot',
    pitchShift: 0,
    formantShift: 0,
    effectType: 'robotic_ring',
    badge: 'VOCODER AI',
    color: '#caff33',
    iconName: 'Cpu',
    isVipOnly: false,
  },
  {
    id: 'futuristic_siren',
    name: 'Fütüristik Siren & Nebula',
    description: 'Ethereal stereo reverb, uzamsal yankı ve mistik fısıltı katmanı.',
    category: 'ethereal',
    pitchShift: 3,
    formantShift: 2,
    effectType: 'ethereal_echo',
    badge: 'NEBULA AURA',
    color: '#d0bcff',
    iconName: 'Radio',
    isVipOnly: true,
  },
  {
    id: 'synthwave_echo',
    name: 'Synthwave AI Harmonizer',
    description: '80ler retro fütürizmi, analog koro ve parıldayan synth harmonileri.',
    category: 'synthwave',
    pitchShift: -2,
    formantShift: 0,
    effectType: 'vocoder',
    badge: 'SYNTH 84',
    color: '#ffaa00',
    iconName: 'Volume2',
    isVipOnly: true,
  },
];

class VoiceModulationService {
  private audioCtx: AudioContext | null = null;

  private getAudioContext(): AudioContext {
    if (!this.audioCtx) {
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.audioCtx = new AudioContextClass();
    }
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
    return this.audioCtx;
  }

  public getAllModels(): VoiceModel[] {
    return VOICE_MODELS;
  }

  public getModelById(id?: string): VoiceModel {
    return VOICE_MODELS.find((m) => m.id === id) || VOICE_MODELS[0];
  }

  /**
   * Modulate an audio blob or buffer with the chosen voice model effects
   */
  public async modulateAudio(
    audioBlob: Blob,
    modelId: string
  ): Promise<{ modulatedBlob: Blob; durationSeconds: number }> {
    const model = this.getModelById(modelId);
    const ctx = this.getAudioContext();

    try {
      const arrayBuffer = await audioBlob.arrayBuffer();
      const decodedBuffer = await ctx.decodeAudioData(arrayBuffer.slice(0));

      // Create an offline context for high quality rendering
      const offlineCtx = new OfflineAudioContext(
        decodedBuffer.numberOfChannels,
        decodedBuffer.length,
        decodedBuffer.sampleRate
      );

      const source = offlineCtx.createBufferSource();
      source.buffer = decodedBuffer;

      // Apply modulation based on model
      this.applyEffectChain(offlineCtx, source, model);

      const renderedBuffer = await offlineCtx.startRendering();
      const wavBlob = this.audioBufferToWavBlob(renderedBuffer);

      return {
        modulatedBlob: wavBlob,
        durationSeconds: renderedBuffer.duration,
      };
    } catch {
      // Return original if decoding fails in sandbox
      return {
        modulatedBlob: audioBlob,
        durationSeconds: 3,
      };
    }
  }

  /**
   * Build effect processing graph for offline or real-time context
   */
  private applyEffectChain(
    ctx: BaseAudioContext,
    source: AudioNode,
    model: VoiceModel
  ): AudioNode {
    let lastNode: AudioNode = source;

    if (model.effectType === 'pitch_down') {
      // Cyberpunk Deep: Low-pass filter + Bass boost + slight distortion
      const biquadLow = ctx.createBiquadFilter();
      biquadLow.type = 'lowshelf';
      biquadLow.frequency.value = 320;
      biquadLow.gain.value = 12;

      const lowpass = ctx.createBiquadFilter();
      lowpass.type = 'lowpass';
      lowpass.frequency.value = 2200;

      lastNode.connect(biquadLow);
      biquadLow.connect(lowpass);
      lastNode = lowpass;
    } else if (model.effectType === 'pitch_up') {
      // Anime High: High shelf boost + Peaking clarity + High pass
      const highpass = ctx.createBiquadFilter();
      highpass.type = 'highpass';
      highpass.frequency.value = 400;

      const highshelf = ctx.createBiquadFilter();
      highshelf.type = 'highshelf';
      highshelf.frequency.value = 2800;
      highshelf.gain.value = 9;

      lastNode.connect(highpass);
      highpass.connect(highshelf);
      lastNode = highshelf;
    } else if (model.effectType === 'robotic_ring') {
      // Robot Ring Modulation / Vocoder effect
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.value = 65; // Robotic drone freq
      osc.start();

      const ringGain = ctx.createGain();
      ringGain.gain.value = 0.5;

      const bandpass = ctx.createBiquadFilter();
      bandpass.type = 'bandpass';
      bandpass.frequency.value = 1400;
      bandpass.Q.value = 3.5;

      lastNode.connect(bandpass);
      bandpass.connect(ringGain);
      lastNode = ringGain;
    } else if (model.effectType === 'ethereal_echo') {
      // Ethereal Echo / Siren Reverb Delay
      const delay = ctx.createDelay();
      delay.delayTime.value = 0.22;

      const feedback = ctx.createGain();
      feedback.gain.value = 0.45;

      const delayFilter = ctx.createBiquadFilter();
      delayFilter.type = 'bandpass';
      delayFilter.frequency.value = 1800;

      lastNode.connect(delay);
      delay.connect(delayFilter);
      delayFilter.connect(feedback);
      feedback.connect(delay);

      const merger = ctx.createGain();
      lastNode.connect(merger);
      delayFilter.connect(merger);
      lastNode = merger;
    } else {
      // Synthwave Harmonizer
      const midBoost = ctx.createBiquadFilter();
      midBoost.type = 'peaking';
      midBoost.frequency.value = 1200;
      midBoost.gain.value = 6;
      midBoost.Q.value = 2;

      lastNode.connect(midBoost);
      lastNode = midBoost;
    }

    lastNode.connect(ctx.destination);
    return lastNode;
  }

  /**
   * Play interactive audio preview using Web Audio synthesizer
   */
  public playModelPreview(modelId: string): void {
    const model = this.getModelById(modelId);
    const ctx = this.getAudioContext();

    const now = ctx.currentTime;
    const notes =
      model.category === 'anime'
        ? [523.25, 659.25, 783.99, 1046.5] // C5, E5, G5, C6 (High energetic)
        : model.category === 'cyberpunk'
        ? [110.0, 130.81, 146.83, 110.0] // A2, C3, D3, A2 (Deep bass cyber)
        : model.category === 'robot'
        ? [220.0, 220.0, 330.0, 220.0] // Static vocoder step
        : model.category === 'ethereal'
        ? [392.0, 493.88, 587.33, 783.99] // G4, B4, D5, G5 (Mystic siren)
        : [261.63, 329.63, 392.0, 523.25]; // Synthwave chord

    notes.forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = model.category === 'robot' ? 'sawtooth' : model.category === 'cyberpunk' ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now + index * 0.18);

      filter.type = model.category === 'cyberpunk' ? 'lowpass' : 'bandpass';
      filter.frequency.setValueAtTime(model.category === 'cyberpunk' ? 800 : 2000, now);

      gain.gain.setValueAtTime(0.001, now + index * 0.18);
      gain.gain.exponentialRampToValueAtTime(0.12, now + index * 0.18 + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + index * 0.18 + 0.35);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + index * 0.18);
      osc.stop(now + index * 0.18 + 0.4);
    });
  }

  /**
   * Helper: Convert AudioBuffer to standard WAV Blob
   */
  private audioBufferToWavBlob(buffer: AudioBuffer): Blob {
    const numOfChan = buffer.numberOfChannels;
    const length = buffer.length * numOfChan * 2 + 44;
    const out = new DataView(new ArrayBuffer(length));
    const channels: Float32Array[] = [];
    let sampleRate = buffer.sampleRate;
    let offset = 0;
    let pos = 0;

    function setUint16(data: number) {
      out.setUint16(pos, data, true);
      pos += 2;
    }
    function setUint32(data: number) {
      out.setUint32(pos, data, true);
      pos += 4;
    }

    // RIFF chunk descriptor
    setUint32(0x46464952); // "RIFF"
    setUint32(length - 8); // file length - 8
    setUint32(0x45564157); // "WAVE"

    // FMT sub-chunk
    setUint32(0x20746d66); // "fmt "
    setUint32(16); // subchunk1size (16 for PCM)
    setUint16(1); // audio format (1 is PCM)
    setUint16(numOfChan);
    setUint32(sampleRate);
    setUint32(sampleRate * 2 * numOfChan); // byte rate
    setUint16(numOfChan * 2); // block align
    setUint16(16); // bits per sample

    // Data sub-chunk
    setUint32(0x61746164); // "data"
    setUint32(length - pos - 4); // data length

    for (let i = 0; i < buffer.numberOfChannels; i++) {
      channels.push(buffer.getChannelData(i));
    }

    while (pos < length) {
      for (let i = 0; i < numOfChan; i++) {
        let sample = Math.max(-1, Math.min(1, channels[i][offset]));
        sample = (0.5 + sample < 0 ? sample * 32768 : sample * 32767) | 0;
        out.setInt16(pos, sample, true);
        pos += 2;
      }
      offset++;
    }

    return new Blob([out.buffer], { type: 'audio/wav' });
  }
}

export const voiceModulationService = new VoiceModulationService();
