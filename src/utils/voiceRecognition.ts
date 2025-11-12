
interface VoiceRecognitionOptions {
  language?: string;
  pitch?: number;
  rate?: number;
}

class VoiceRecognition {
  private isListening: boolean = false;
  private language: string;
  private pitch: number;
  private rate: number;
  private recognition: SpeechRecognition | null = null;
  private synthesis: SpeechSynthesis | null = null;

  constructor(options: VoiceRecognitionOptions = {}) {
    this.language = options.language || 'en-US';
    this.pitch = options.pitch || 1;
    this.rate = options.rate || 1;

    if (typeof window !== 'undefined') {
      // Initialize Web Speech API
      const SpeechRecognitionAPI = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognitionAPI) {
        // Create a local instance to satisfy TypeScript's null analysis
        const recognition = new SpeechRecognitionAPI();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = this.language;
        this.recognition = recognition;
      }

      if ('speechSynthesis' in window) {
        this.synthesis = window.speechSynthesis;
      }
    }
  }

  async initialize(): Promise<void> {
    if (!this.recognition || !this.synthesis) {
      throw new Error('Speech recognition is not supported in this browser');
    }
  }

  async startListening(onResult: (text: string) => void): Promise<void> {
    if (!this.recognition) {
      throw new Error('Speech recognition not initialized');
    }

    if (this.isListening) {
      return;
    }

    this.isListening = true;
    this.recognition.onresult = (event: SpeechRecognitionEvent) => {
      const last = event.results.length - 1;
      const text = event.results[last][0].transcript;
      onResult(text);
    };

    this.recognition.start();
  }

  async stopListening(): Promise<void> {
    if (!this.recognition || !this.isListening) {
      return;
    }

    this.isListening = false;
    this.recognition.stop();
  }

  async speak(text: string): Promise<void> {
    if (!this.synthesis) {
      throw new Error('Speech synthesis not initialized');
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = this.language;
    utterance.pitch = this.pitch;
    utterance.rate = this.rate;

    return new Promise((resolve, reject) => {
      utterance.onend = () => resolve();
      utterance.onerror = (error) => reject(error);
      this.synthesis?.speak(utterance);
    });
  }

  isSupported(): boolean {
    return !!(this.recognition && this.synthesis);
  }
}

export default VoiceRecognition; 