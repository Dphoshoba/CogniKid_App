declare module 'expo-speech' {
  export interface SpeechOptions {
    language?: string;
    pitch?: number;
    rate?: number;
    voice?: string;
    volume?: number;
  }

  export function speak(text: string, options?: SpeechOptions): Promise<void>;
  export function stop(): void;
  export function isSpeakingAsync(): Promise<boolean>;
  export function getAvailableVoicesAsync(): Promise<SpeechSynthesisVoice[]>;
} 