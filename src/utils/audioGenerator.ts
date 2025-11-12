/**
 * Audio Generator Utility
 * Generates educational sounds programmatically using Web Audio API and Speech Synthesis
 */

// Text-to-Speech function
export const speakText = (text: string, rate: number = 0.9, pitch: number = 1.0): Promise<void> => {
  return new Promise((resolve, reject) => {
    if (!('speechSynthesis' in window)) {
      console.error('Speech synthesis not supported');
      reject(new Error('Speech synthesis not supported'));
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = rate;
    utterance.pitch = pitch;
    utterance.volume = 1.0;
    utterance.lang = 'en-US';

    utterance.onend = () => resolve();
    utterance.onerror = (error) => reject(error);

    window.speechSynthesis.speak(utterance);
  });
};

// Generate drum sound
export const playDrumSound = (audioContext?: AudioContext): Promise<void> => {
  return new Promise((resolve) => {
    const ctx = audioContext || new AudioContext();
    
    // Create oscillator for the drum body
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    // Drum sound: starts at 150Hz, quickly drops to 50Hz
    oscillator.frequency.setValueAtTime(150, ctx.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(50, ctx.currentTime + 0.1);
    
    // Envelope: quick attack, fast decay
    gainNode.gain.setValueAtTime(1, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
    
    oscillator.type = 'sine';
    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.3);
    
    setTimeout(() => resolve(), 400);
  });
};

// Generate bell sound
export const playBellSound = (audioContext?: AudioContext): Promise<void> => {
  return new Promise((resolve) => {
    const ctx = audioContext || new AudioContext();
    
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    // Bell sound: high frequency with shimmer
    oscillator.frequency.setValueAtTime(1000, ctx.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.5);
    
    gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 1.5);
    
    oscillator.type = 'sine';
    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 1.5);
    
    setTimeout(() => resolve(), 1600);
  });
};

// Generate animal sounds (simple approximations)
export const playAnimalSound = (animal: string, audioContext?: AudioContext): Promise<void> => {
  return new Promise((resolve) => {
    const ctx = audioContext || new AudioContext();
    
    switch (animal.toLowerCase()) {
      case 'cat':
        // Meow sound - rising then falling pitch
        playMeowSound(ctx).then(resolve);
        break;
      case 'dog':
        speakText('Woof woof!', 1.2, 0.8).then(resolve).catch(resolve);
        break;
      case 'cow':
        speakText('Moo!', 0.7, 0.6).then(resolve).catch(resolve);
        break;
      case 'duck':
        speakText('Quack quack!', 1.3, 1.2).then(resolve).catch(resolve);
        break;
      default:
        resolve();
    }
  });
};

// Helper for meow sound
const playMeowSound = (ctx: AudioContext): Promise<void> => {
  return new Promise((resolve) => {
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    // Meow: starts low, goes high, comes back down
    oscillator.frequency.setValueAtTime(300, ctx.currentTime);
    oscillator.frequency.linearRampToValueAtTime(800, ctx.currentTime + 0.15);
    oscillator.frequency.linearRampToValueAtTime(400, ctx.currentTime + 0.4);
    
    gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
    
    oscillator.type = 'sawtooth';
    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.4);
    
    setTimeout(() => resolve(), 450);
  });
};

// Generate letter sounds
export const speakLetter = (letter: string): Promise<void> => {
  const letterSounds: Record<string, string> = {
    'A': 'ay, as in apple',
    'B': 'bee, as in ball',
    'C': 'see, as in cat',
    'D': 'dee, as in dog',
    'E': 'ee, as in elephant',
    // Add more as needed
  };
  
  const sound = letterSounds[letter.toUpperCase()] || letter;
  return speakText(`The letter ${letter}. ${sound}`, 0.8, 1.1);
};

// Speak example words
export const speakWords = (words: string[]): Promise<void> => {
  return new Promise(async (resolve) => {
    for (const word of words) {
      await speakText(word, 0.9, 1.0);
      await new Promise(r => setTimeout(r, 500)); // Pause between words
    }
    resolve();
  });
};

// Play counting sequence
export const playCountingSequence = (maxNumber: number): Promise<void> => {
  return new Promise(async (resolve) => {
    for (let i = 1; i <= maxNumber; i++) {
      await speakText(i.toString(), 0.9, 1.1);
      await new Promise(r => setTimeout(r, 800));
    }
    resolve();
  });
};

// Create simple beep pattern
export const playBeepPattern = (pattern: number[], audioContext?: AudioContext): Promise<void> => {
  return new Promise(async (resolve) => {
    const ctx = audioContext || new AudioContext();
    
    for (const pitch of pattern) {
      await playBeep(ctx, pitch);
      await new Promise(r => setTimeout(r, 400));
    }
    resolve();
  });
};

const playBeep = (ctx: AudioContext, frequency: number): Promise<void> => {
  return new Promise((resolve) => {
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    oscillator.frequency.value = frequency;
    gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);
    
    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.2);
    
    setTimeout(() => resolve(), 250);
  });
};

// ---------------- Body Percussion Sounds ----------------
// Public API to play a body percussion sound
export const playBodyPercussion = (
  type: 'clap' | 'stomp' | 'snap' | 'pat' | 'click' | 'whistle',
  audioContext?: AudioContext
): Promise<void> => {
  const ctx = audioContext || new AudioContext();
  switch (type) {
    case 'clap':
      return playClapSound(ctx);
    case 'stomp':
      return playStompSound(ctx);
    case 'snap':
      return playSnapSound(ctx);
    case 'pat':
      return playChestPatSound(ctx);
    case 'click':
      return playTongueClickSound(ctx);
    case 'whistle':
      return playWhistleSound(ctx);
    default:
      return Promise.resolve();
  }
};

// Create a burst of white noise for clap
const playClapSound = (ctx: AudioContext): Promise<void> => {
  return new Promise((resolve) => {
    const bufferSize = ctx.sampleRate * 0.2; // 200ms
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      // Exponentially decaying noise
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 2);
    }
    const source = ctx.createBufferSource();
    const gain = ctx.createGain();
    source.buffer = buffer;
    source.connect(gain);
    gain.connect(ctx.destination);
    gain.gain.setValueAtTime(0.8, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);
    source.start();
    setTimeout(resolve, 220);
  });
};

// Low thump for stomp
const playStompSound = (ctx: AudioContext): Promise<void> => {
  return new Promise((resolve) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(90, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(50, ctx.currentTime + 0.12);
    gain.gain.setValueAtTime(1.0, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.18);
    osc.start();
    osc.stop(ctx.currentTime + 0.2);
    setTimeout(resolve, 210);
  });
};

// Sharp clicky snap
const playSnapSound = (ctx: AudioContext): Promise<void> => {
  return new Promise((resolve) => {
    const bufferSize = ctx.sampleRate * 0.05; // 50ms
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 3);
    }
    const source = ctx.createBufferSource();
    const bandpass = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    bandpass.type = 'bandpass';
    bandpass.frequency.value = 3000; // emphasize high frequencies
    bandpass.Q.value = 1.2;
    source.buffer = buffer;
    source.connect(bandpass);
    bandpass.connect(gain);
    gain.connect(ctx.destination);
    gain.gain.setValueAtTime(0.6, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.08);
    source.start();
    setTimeout(resolve, 90);
  });
};

// Chest pat: slightly higher than stomp, softer
const playChestPatSound = (ctx: AudioContext): Promise<void> => {
  return new Promise((resolve) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(140, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(80, ctx.currentTime + 0.1);
    gain.gain.setValueAtTime(0.6, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
    osc.start();
    osc.stop(ctx.currentTime + 0.16);
    setTimeout(resolve, 170);
  });
};

// Tongue click: very short high-frequency click
const playTongueClickSound = (ctx: AudioContext): Promise<void> => {
  return new Promise((resolve) => {
    const bufferSize = ctx.sampleRate * 0.03; // 30ms
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 4);
    }
    const source = ctx.createBufferSource();
    const highpass = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    highpass.type = 'highpass';
    highpass.frequency.value = 2500;
    source.buffer = buffer;
    source.connect(highpass);
    highpass.connect(gain);
    gain.connect(ctx.destination);
    gain.gain.setValueAtTime(0.5, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.05);
    source.start();
    setTimeout(resolve, 60);
  });
};

// Whistle: short sine around 1.2kHz with light vibrato
const playWhistleSound = (ctx: AudioContext): Promise<void> => {
  return new Promise((resolve) => {
    const osc = ctx.createOscillator();
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);
    osc.type = 'sine';
    osc.frequency.value = 1200;
    lfo.type = 'sine';
    lfo.frequency.value = 6; // vibrato speed
    lfoGain.gain.value = 20; // vibrato depth
    gain.gain.setValueAtTime(0.25, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.6);
    osc.start();
    lfo.start();
    osc.stop(ctx.currentTime + 0.6);
    setTimeout(resolve, 620);
  });
};
