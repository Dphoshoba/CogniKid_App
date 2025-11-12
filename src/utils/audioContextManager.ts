import * as Tone from 'tone';
import { debugLog } from './logger';

// Audio Context Manager to handle Tone.js initialization properly
class AudioContextManager {
  private static instance: AudioContextManager;
  private isInitialized = false;
  private initializationPromise: Promise<void> | null = null;

  private constructor() {}

  static getInstance(): AudioContextManager {
    if (!AudioContextManager.instance) {
      AudioContextManager.instance = new AudioContextManager();
    }
    return AudioContextManager.instance;
  }

  async initializeAudioContext(): Promise<void> {
    if (this.isInitialized) {
      return;
    }

    if (this.initializationPromise) {
      return this.initializationPromise;
    }

    this.initializationPromise = this._initializeAudioContext();
    return this.initializationPromise;
  }

  private async _initializeAudioContext(): Promise<void> {
    try {
      // Only initialize Tone.js after user gesture
      await Tone.start();
      const ctx = Tone.getContext().rawContext as AudioContext;
      
      if (ctx.state !== 'running') {
        await ctx.resume();
      }
      
      this.isInitialized = true;
      debugLog('AudioContext initialized successfully');
    } catch (error) {
      console.warn('Failed to initialize AudioContext:', error);
      this.isInitialized = false;
      this.initializationPromise = null;
      throw error;
    }
  }

  isAudioContextReady(): boolean {
    return this.isInitialized;
  }

  async ensureAudioContext(): Promise<void> {
    if (!this.isInitialized) {
      await this.initializeAudioContext();
    }
  }
}

export const audioContextManager = AudioContextManager.getInstance();

// Helper function to safely initialize audio on user gesture
export const initializeAudioOnUserGesture = async (): Promise<boolean> => {
  try {
    await audioContextManager.initializeAudioContext();
    return true;
  } catch (error) {
    console.warn('Audio initialization failed:', error);
    return false;
  }
};
