import React, { useState, useEffect, useRef, useCallback } from 'react';
import BudgetingCalculator from './BudgetingCalculator';
import { usePerformanceOptimization } from '../../hooks/usePerformanceOptimization';
import { loadImageAsBlob } from '../../utils/imageLoader';
import styles from '../../styles/Components.module.css';
import { debugLog } from '../../utils/logger';

interface LessonStep {
  id: string;
  title: string;
  content: string;
  type: 'concept' | 'example' | 'interactive' | 'visual';
  interactiveElement?: string;
  visualAid?: string;
  examples?: string[];
}

interface InteractiveLessonProps {
  title: string;
  description: string;
  steps: LessonStep[];
  onComplete: () => void;
  ageGroup: 'infant-toddler' | 'early-childhood' | 'pre-teen' | 'teen-adult';
}

// Component to handle visual aid images with blob URL support
const VisualAidImage: React.FC<{ src: string; alt: string }> = ({ src, alt }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [imageError, setImageError] = useState(false);
  const [displaySrc, setDisplaySrc] = useState<string | null>(null);
  const blobUrlRef = useRef<string | null>(null);

  useEffect(() => {
    let canceled = false;
    const load = async () => {
      setIsLoading(true);
      setImageError(false);
      if (blobUrlRef.current) {
        URL.revokeObjectURL(blobUrlRef.current);
        blobUrlRef.current = null;
      }
      try {
        const result = await loadImageAsBlob(src);
        if (canceled) {
          if (result.isBlob) {
            URL.revokeObjectURL(result.url);
          }
          return;
        }
        if (result.isBlob) {
          blobUrlRef.current = result.url;
        }
        setDisplaySrc(result.url);
        setIsLoading(false);
        setImageError(false);
      } catch (error) {
        console.error('VisualAidImage: failed to load image via fetch', src, error);
        if (!canceled) {
          setIsLoading(false);
          setImageError(true);
          setDisplaySrc(null);
        }
      }
    };
    void load();
    return () => {
      canceled = true;
      if (blobUrlRef.current) {
        URL.revokeObjectURL(blobUrlRef.current);
        blobUrlRef.current = null;
      }
    };
  }, [src]);

  if (imageError) {
    return (
      <div className={styles.visualAid}>
        <div className={styles.imageStatusMessage}>Image not available</div>
      </div>
    );
  }

  return (
    <div className={styles.visualAid}>
      {isLoading && <div className={styles.imageLoadingOverlay}>Loading image...</div>}
      {!isLoading && displaySrc && (
        <img src={displaySrc} alt={alt} className={styles.visualImage} loading="lazy" />
      )}
    </div>
  );
};

const InteractiveLesson: React.FC<InteractiveLessonProps> = ({ 
  title, 
  description, 
  steps, 
  onComplete, 
  ageGroup 
}) => {
  debugLog('InteractiveLesson received:', { title, description, steps, ageGroup });
  const [currentStep, setCurrentStep] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [userProgress, setUserProgress] = useState<Record<string, boolean>>({});
  const [autoAdvanceStepId, setAutoAdvanceStepId] = useState<string | null>(null);
  const autoAdvanceTimeoutRef = useRef<number | null>(null);

  // Performance optimization
  const {
    createDebouncedFunction,
    getPerformanceMetrics,
    logPerformanceAnalysis
  } = usePerformanceOptimization({
    componentName: 'InteractiveLesson',
    enableMonitoring: true,
    enableBundleAnalysis: false
  });

  const clearAutoAdvanceTimer = useCallback(() => {
    if (autoAdvanceTimeoutRef.current !== null) {
      window.clearTimeout(autoAdvanceTimeoutRef.current);
      autoAdvanceTimeoutRef.current = null;
    }
    setAutoAdvanceStepId(null);
  }, []);

  const nextStep = useCallback(() => {
    clearAutoAdvanceTimer();
    // Ensure any running loops are stopped before navigating
    if (metronomeIntervalRef.current) {
      clearInterval(metronomeIntervalRef.current);
      metronomeIntervalRef.current = null;
    }
    setIsMetronomeOn(false);
    patternAbortRef.current = true;
    setIsPlayingPattern(false);
    debugLog('InteractiveLesson nextStep called - currentStep:', currentStep, 'steps.length:', steps.length);
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
      // scroll to the top of the lesson for clarity
      try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch {}
    } else {
      debugLog('InteractiveLesson completed! Calling onComplete');
      setIsCompleted(true);
      onComplete();
    }
  }, [clearAutoAdvanceTimer, currentStep, steps.length, onComplete]);

  const handleStepComplete = useCallback((stepId: string) => {
    debugLog('InteractiveLesson handleStepComplete called for step:', stepId);
    let alreadyCompleted = false;
    setUserProgress(prev => {
      if (prev[stepId]) {
        alreadyCompleted = true;
        return prev;
      }
      return { ...prev, [stepId]: true };
    });

    if (alreadyCompleted) {
      return;
    }

    const currentStepId = steps[currentStep]?.id;
    if (currentStepId === stepId) {
      clearAutoAdvanceTimer();
      setAutoAdvanceStepId(stepId);
      autoAdvanceTimeoutRef.current = window.setTimeout(() => {
        autoAdvanceTimeoutRef.current = null;
        setAutoAdvanceStepId(null);
        nextStep();
      }, 1200);
    }
  }, [steps, currentStep, nextStep, clearAutoAdvanceTimer]);

  useEffect(() => {
    return () => {
      clearAutoAdvanceTimer();
    };
  }, [clearAutoAdvanceTimer]);

  const playPattern = async () => {
    const pattern = ['piano', 'drum', 'bell', 'guitar'];
    for (let i = 0; i < pattern.length; i++) {
      setTimeout(() => {
        void playSound(pattern[i]);
      }, i * 500);
    }
  };

  const clearPattern = () => {
    // Visual feedback for clearing pattern
    debugLog('Pattern cleared!');
  };

  // Rhythm demo state
  const [currentPattern, setCurrentPattern] = useState<string[]>([]);
  const [gameMode, setGameMode] = useState<string>('');

  // Musical instrument demo state
  interface Instrument {
    emoji: string;
    name: string;
  }

  interface InstrumentFamily {
    name: string;
    description: string;
    instruments: Instrument[];
  }

  interface InstrumentData {
    name: string;
    description: string;
    tips: string[];
  }

  interface SoundOption {
    emoji: string;
    name: string;
    sound: string;
  }

interface SoundFeedback {
  correct: boolean;
  message: string;
}

type SteadyTempo = 'slow' | 'medium' | 'fast';

const [selectedFamily, setSelectedFamily] = useState<InstrumentFamily | null>(null);
const [selectedInstrument, setSelectedInstrument] = useState<InstrumentData | null>(null);
const [selectedSound, setSelectedSound] = useState<SoundOption | null>(null);
const [soundFeedback, setSoundFeedback] = useState<SoundFeedback | null>(null);
const [currentSound, setCurrentSound] = useState<SoundOption | null>(null);

// Steady beat playback control
const steadyBeatIntervalRef = useRef<number | null>(null);
const steadyBeatTimeoutRef = useRef<number | null>(null);
const [activeSteadyTempo, setActiveSteadyTempo] = useState<SteadyTempo | null>(null);
const slowBeatActive = activeSteadyTempo === 'slow';
const mediumBeatActive = activeSteadyTempo === 'medium';
const fastBeatActive = activeSteadyTempo === 'fast';

// Shared audio context
const audioContextRef = useRef<AudioContext | null>(null);

const getAudioContext = useCallback(async (): Promise<AudioContext> => {
  if (!audioContextRef.current || audioContextRef.current.state === 'closed') {
    audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
  }

  if (audioContextRef.current.state === 'suspended') {
    try {
      await audioContextRef.current.resume();
    } catch (error) {
      console.warn('InteractiveLesson: failed to resume AudioContext', error);
    }
  }

  return audioContextRef.current;
}, []);

// Music demo functions
const playSound = useCallback(async (instrument: string) => {
  try {
    const audioContext = await getAudioContext();

    if (instrument === 'drum') {
      const bufferSize = audioContext.sampleRate * 0.2;
      const buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 2);
      }
      const source = audioContext.createBufferSource();
      const gain = audioContext.createGain();
      const filter = audioContext.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 220;
      source.buffer = buffer;
      source.connect(filter);
      filter.connect(gain);
      gain.connect(audioContext.destination);
      gain.gain.setValueAtTime(0.8, audioContext.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
      source.start();
      source.stop(audioContext.currentTime + 0.2);
    } else {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      const filter = audioContext.createBiquadFilter();

      oscillator.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(audioContext.destination);

      const instrumentConfig = {
        piano: { freq: 440, type: 'sine', duration: 0.8, filterFreq: 2000 },
        guitar: { freq: 220, type: 'sawtooth', duration: 0.6, filterFreq: 1500 },
        bell: { freq: 880, type: 'sine', duration: 1.2, filterFreq: 3000 },
        flute: { freq: 660, type: 'sine', duration: 1.0, filterFreq: 4000 }
      };

      const config = instrumentConfig[instrument as keyof typeof instrumentConfig] || instrumentConfig.piano;

      oscillator.frequency.setValueAtTime(config.freq, audioContext.currentTime);
      oscillator.type = config.type as OscillatorType;

      filter.type = 'lowpass';
      filter.frequency.value = config.filterFreq;

      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + config.duration);

      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + config.duration);
    }
  } catch (error) {
    console.error('Error playing sound:', error);
  }
}, [getAudioContext]);

  // Body percussion demo state
  const [isMetronomeOn, setIsMetronomeOn] = useState(false);
  const [tempo, setTempo] = useState(120); // BPM
  const [isRecording, setIsRecording] = useState(false);
  const [recordedPattern, setRecordedPattern] = useState<string[]>([]);
  const [isPlayingPattern, setIsPlayingPattern] = useState(false);
  const metronomeIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const patternAbortRef = useRef<boolean>(false);

const clearSteadyBeat = useCallback(() => {
  if (steadyBeatIntervalRef.current !== null) {
    window.clearInterval(steadyBeatIntervalRef.current);
    steadyBeatIntervalRef.current = null;
  }
  if (steadyBeatTimeoutRef.current !== null) {
    window.clearTimeout(steadyBeatTimeoutRef.current);
    steadyBeatTimeoutRef.current = null;
  }
  setActiveSteadyTempo(null);
}, []);

// Rhythm demo functions
const playSteadyBeat = async (tempo: SteadyTempo) => {
  try {
    const audioContext = await getAudioContext();

    clearSteadyBeat();
    setActiveSteadyTempo(tempo);

    const tempos: Record<SteadyTempo, number> = {
      slow: 60,
      medium: 120,
      fast: 180
    } as const;

    const accentFrequencies: Record<SteadyTempo, number> = {
      slow: 320,
      medium: 420,
      fast: 520
    };

    const secondaryFrequencies: Record<SteadyTempo, number> = {
      slow: 240,
      medium: 340,
      fast: 440
    };

    const bpm = tempos[tempo];
    const beatInterval = 60000 / bpm;
    const beatsPerCycle = 8;
    let beatCount = 0;

    const triggerBeat = () => {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      const isAccent = beatCount % 4 === 0;
      const frequency = isAccent ? accentFrequencies[tempo] : secondaryFrequencies[tempo];
      const gainValue = isAccent ? 0.4 : 0.25;

      oscillator.type = 'square';
      oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
      gainNode.gain.setValueAtTime(gainValue, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.12);

      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.12);

      const beatIndicator = document.querySelector(`.${styles.beatIndicator}`) as HTMLElement | null;
      if (beatIndicator) {
        beatIndicator.classList.add('pulse');
        beatIndicator.setAttribute('data-beat', ((beatCount % 4) + 1).toString());
        window.setTimeout(() => beatIndicator.classList.remove('pulse'), 140);
      }

      beatCount += 1;
      if (beatCount >= beatsPerCycle) {
        clearSteadyBeat();
      }
    };

    triggerBeat();

    steadyBeatIntervalRef.current = window.setInterval(() => {
      triggerBeat();
    }, beatInterval);

    steadyBeatTimeoutRef.current = window.setTimeout(() => {
      clearSteadyBeat();
    }, beatInterval * beatsPerCycle + 50);
  } catch (error) {
    console.error('Error playing steady beat:', error);
    clearSteadyBeat();
  }
};

useEffect(() => {
  return () => {
    clearSteadyBeat();
    if (audioContextRef.current) {
      audioContextRef.current.close().catch(() => undefined);
      audioContextRef.current = null;
    }
  };
}, [clearSteadyBeat]);

const playPatternNote = useCallback(async (note: string) => {
  if (note === 'rest') {
    return;
  }
  const instrument = note === 'clap' || note === 'stomp' ? 'drum' : 'bell';
  await playSound(instrument);
}, [playSound]);

const addToPattern = (note: string) => {
  setCurrentPattern(prev => {
    const updated = [...prev, note];
    console.debug('RhythmPatterns: current pattern updated', updated);
    return updated;
  });
  void playPatternNote(note);
};

const playRhythmPattern = async () => {
  if (currentPattern.length === 0 || isPlayingPattern) return;
    // stop metronome to avoid overlap
    if (metronomeIntervalRef.current) {
      clearInterval(metronomeIntervalRef.current);
      metronomeIntervalRef.current = null;
      setIsMetronomeOn(false);
    }
    setIsPlayingPattern(true);
    patternAbortRef.current = false;
    for (let i = 0; i < currentPattern.length; i++) {
      if (patternAbortRef.current) break;
      const note = currentPattern[i];
      if (note !== 'rest') {
      await playPatternNote(note);
      }
      if (i < currentPattern.length - 1) {
        await new Promise(resolve => setTimeout(resolve, 500)); // 500ms between notes
      }
    }
    setIsPlayingPattern(false);
  };

  const clearRhythmPattern = () => {
  patternAbortRef.current = true;
  setIsPlayingPattern(false);
  setCurrentPattern([]);
  };

  const playTempo = async (tempo: 'slow' | 'medium' | 'fast' | 'very-fast') => {
    const tempos = {
      slow: 60,
      medium: 120,
      fast: 180,
      'very-fast': 240
    };
    
    const bpm = tempos[tempo];
    const beatInterval = 60000 / bpm;
    
    // Visual feedback
    const tempoBar = document.querySelector(`.${styles.tempoBar}`) as HTMLElement;
    if (tempoBar) {
      tempoBar.style.animation = `tempo-${tempo} ${beatInterval}ms linear infinite`;
    }
    
    // Play a simple rhythm pattern at the selected tempo
    for (let i = 0; i < 4; i++) {
      await playSound('drum');
      await new Promise(resolve => setTimeout(resolve, beatInterval));
    }
  };

  const startGame = (game: string) => {
    setGameMode(game);
    debugLog(`Starting rhythm game: ${game}`);
  };

  // Musical instrument demo functions
  const instrumentFamilies = {
    string: {
      name: 'String',
      description: 'Instruments with strings that vibrate to make sound. You can pluck, bow, or strum them!',
      instruments: [
        { emoji: '🎸', name: 'Guitar' },
        { emoji: '🎻', name: 'Violin' },
        { emoji: '🎵', name: 'Harp' },
        { emoji: '🪕', name: 'Banjo' }
      ]
    },
    wind: {
      name: 'Wind',
      description: 'Instruments you blow into to make sound. The air vibrates inside the instrument!',
      instruments: [
        { emoji: '🎺', name: 'Trumpet' },
        { emoji: '🎵', name: 'Flute' },
        { emoji: '🎷', name: 'Saxophone' },
        { emoji: '🎼', name: 'Clarinet' }
      ]
    },
    percussion: {
      name: 'Percussion',
      description: 'Instruments you hit, shake, or strike to make sound. They create rhythm and beat!',
      instruments: [
        { emoji: '🥁', name: 'Drum' },
        { emoji: '🔔', name: 'Bell' },
        { emoji: '🎼', name: 'Xylophone' },
        { emoji: '🎵', name: 'Tambourine' }
      ]
    },
    keyboard: {
      name: 'Keyboard',
      description: 'Instruments with keys you press to make sound. Each key plays a different note!',
      instruments: [
        { emoji: '🎹', name: 'Piano' },
        { emoji: '🎛️', name: 'Organ' },
        { emoji: '🎵', name: 'Harpsichord' },
        { emoji: '🎼', name: 'Synthesizer' }
      ]
    },
    electronic: {
      name: 'Electronic',
      description: 'Modern instruments that use electricity and computers to make sound!',
      instruments: [
        { emoji: '🎛️', name: 'Synthesizer' },
        { emoji: '🎵', name: 'Drum Machine' },
        { emoji: '🎼', name: 'Sampler' },
        { emoji: '🎸', name: 'Electric Guitar' }
      ]
    }
  };

  const instrumentData = {
    drum: {
      name: 'Drum',
      description: 'Drums are percussion instruments that you hit with sticks or your hands. They make deep, rhythmic sounds!',
      tips: [
        'Hold the sticks loosely but firmly',
        'Hit the center of the drum for the best sound',
        'Try different rhythms and patterns',
        'Listen to the sound you create'
      ]
    },
    piano: {
      name: 'Piano',
      description: 'The piano has 88 keys and can play many notes at once. It\'s like having a whole orchestra in one instrument!',
      tips: [
        'Sit up straight at the piano',
        'Use your fingers, not your whole hand',
        'Press keys gently for soft sounds',
        'Press harder for loud sounds'
      ]
    },
    guitar: {
      name: 'Guitar',
      description: 'Guitars have strings that you pluck or strum. They can play melodies and chords!',
      tips: [
        'Hold the guitar comfortably',
        'Use your fingertips to pluck strings',
        'Try strumming up and down',
        'Practice different finger positions'
      ]
    },
    flute: {
      name: 'Flute',
      description: 'The flute is a wind instrument. You blow across the hole to make beautiful, smooth sounds!',
      tips: [
        'Hold the flute horizontally',
        'Blow gently across the hole',
        'Cover holes with your fingers',
        'Practice breathing control'
      ]
    },
    xylophone: {
      name: 'Xylophone',
      description: 'A xylophone has wooden bars that you hit with mallets. Each bar makes a different musical note!',
      tips: [
        'Hold mallets like drumsticks',
        'Hit the center of each bar',
        'Try playing simple melodies',
        'Listen to the different pitches'
      ]
    },
    violin: {
      name: 'Violin',
      description: 'The violin is a string instrument that you play with a bow. It can make beautiful, singing sounds!',
      tips: [
        'Hold the violin under your chin',
        'Use the bow to make smooth sounds',
        'Press strings with your fingers',
        'Practice bowing technique'
      ]
    }
  };

  const soundOptions = [
    { emoji: '🥁', name: 'Drum', sound: 'drum' },
    { emoji: '🎹', name: 'Piano', sound: 'piano' },
    { emoji: '🎸', name: 'Guitar', sound: 'guitar' },
    { emoji: '🎵', name: 'Flute', sound: 'flute' },
    { emoji: '🔔', name: 'Bell', sound: 'bell' }
  ];

  const rhythmPatternOptions = [
    { id: 'clap', label: 'Clap', emoji: '👏', hint: 'High clap sound', sound: 'drum' },
    { id: 'stomp', label: 'Stomp', emoji: '👣', hint: 'Low stomp beat', sound: 'drum' },
    { id: 'snap', label: 'Snap', emoji: '👌', hint: 'Short snap click', sound: 'bell' },
    { id: 'rest', label: 'Rest', emoji: '⏸️', hint: 'Add a pause', sound: 'rest' }
  ];

  const showFamily = async (familyType: string) => {
    setSelectedFamily(instrumentFamilies[familyType as keyof typeof instrumentFamilies]);
    
    // Play a representative sound for each instrument family
    const familySounds = {
      string: 'guitar',
      wind: 'flute', 
      percussion: 'drum',
      keyboard: 'piano',
      electronic: 'bell'
    };
    
    const soundToPlay = familySounds[familyType as keyof typeof familySounds];
    if (soundToPlay) {
      await playSound(soundToPlay);
    }
  };

  const exploreInstrument = (instrumentType: string) => {
    setSelectedInstrument(instrumentData[instrumentType as keyof typeof instrumentData]);
    playSound(instrumentType === 'drum' ? 'drum' : instrumentType === 'piano' ? 'piano' : instrumentType === 'guitar' ? 'guitar' : 'bell');
  };

  const playRandomSound = async () => {
    const randomOption = soundOptions[Math.floor(Math.random() * soundOptions.length)];
    setCurrentSound(randomOption);
    await playSound(randomOption.sound);
    setSoundFeedback(null);
  };

  const selectSound = (option: SoundOption) => {
    setSelectedSound(option);
    if (currentSound) {
      const isCorrect = option.sound === currentSound.sound;
      setSoundFeedback({
        correct: isCorrect,
        message: isCorrect ? '🎉 Correct! Great listening!' : `❌ Try again! The sound was ${currentSound.name}`
      });
    }
  };

  const playBodySound = async (soundType: string) => {
    try {
      const { audioContextManager } = await import('../../utils/audioContextManager');
      await audioContextManager.initializeAudioContext();
      const { playBodyPercussion } = await import('../../utils/audioGenerator');
      
      // Record the sound if recording is active
      recordSound(soundType);
      
      // Map UI actions to specific synthesized body percussion sounds
      switch (soundType) {
        case 'clap':
          await playBodyPercussion('clap');
          break;
        case 'stomp':
          await playBodyPercussion('stomp');
          break;
        case 'snap':
          await playBodyPercussion('snap');
          break;
        case 'pat':
          await playBodyPercussion('pat');
          break;
        case 'click':
          await playBodyPercussion('click');
          break;
        case 'whistle':
          await playBodyPercussion('whistle');
          break;
        default:
          await playBodyPercussion('clap');
      }
    } catch (e) {
      console.error('Error playing body percussion sound', e);
    }
  };

  const playBodyPattern = async () => {
    const pattern = ['clap', 'stomp', 'snap', 'clap'];
    for (let i = 0; i < pattern.length; i++) {
      await playBodySound(pattern[i]);
      await new Promise(resolve => setTimeout(resolve, 500));
    }
  };

  // Metronome functions
  const startMetronome = async () => {
    try {
      const { audioContextManager } = await import('../../utils/audioContextManager');
      await audioContextManager.initializeAudioContext();
      const { playBodyPercussion } = await import('../../utils/audioGenerator');
      // guard against multiple intervals
      if (metronomeIntervalRef.current) return;
      setIsMetronomeOn(true);
      const interval = 60000 / tempo; // Convert BPM to milliseconds
      
      const tick = async () => {
        await playBodyPercussion('click'); // Use tongue click for metronome
      };
      
      metronomeIntervalRef.current = setInterval(tick, interval);
    } catch (error) {
      console.error('Error starting metronome:', error);
    }
  };

  const stopMetronome = () => {
    if (metronomeIntervalRef.current) {
      clearInterval(metronomeIntervalRef.current);
      metronomeIntervalRef.current = null;
    }
    setIsMetronomeOn(false);
  };

  const handleTempoChange = (newTempo: number) => {
    setTempo(newTempo);
    if (isMetronomeOn) {
      stopMetronome();
      setTimeout(() => startMetronome(), 100);
    }
  };

  // Pattern recording functions
  const startRecording = () => {
    setIsRecording(true);
    setRecordedPattern([]);
  };

  const stopRecording = () => {
    setIsRecording(false);
  };

  const recordSound = (soundType: string) => {
    if (isRecording) {
      setRecordedPattern(prev => [...prev, soundType]);
    }
  };

  const playRecordedPattern = async () => {
    if (recordedPattern.length === 0) return;
    
    setIsPlayingPattern(true);
    const interval = 60000 / tempo; // Use current tempo
    
    for (let i = 0; i < recordedPattern.length; i++) {
      await playBodySound(recordedPattern[i]);
      if (i < recordedPattern.length - 1) {
        await new Promise(resolve => setTimeout(resolve, interval));
      }
    }
    setIsPlayingPattern(false);
  };

  const clearRecordedPattern = () => {
    setRecordedPattern([]);
  };

  useEffect(() => {
    // Set CSS custom property for progress width
    const progressFill = document.querySelector(`.${styles.progressFill}`);
    if (progressFill) {
      const progress = ((currentStep + 1) / steps.length) * 100;
      (progressFill as HTMLElement).style.setProperty('--progress', `${progress}%`);
    }
  }, [currentStep, steps.length]);

  // Cleanup metronome on unmount
  useEffect(() => {
    return () => {
      if (metronomeIntervalRef.current) {
        clearInterval(metronomeIntervalRef.current);
      }
      patternAbortRef.current = true;
    };
  }, []);

  // Log performance analysis on component mount
  useEffect(() => {
    logPerformanceAnalysis();
  }, [logPerformanceAnalysis]);

  const prevStep = useCallback(() => {
    clearAutoAdvanceTimer();
    // Ensure any running loops are stopped before navigating
    if (metronomeIntervalRef.current) {
      clearInterval(metronomeIntervalRef.current);
      metronomeIntervalRef.current = null;
    }
    setIsMetronomeOn(false);
    patternAbortRef.current = true;
    setIsPlayingPattern(false);
    debugLog('InteractiveLesson prevStep called - currentStep:', currentStep);
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
      // scroll to the top of the lesson for clarity
      try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch {}
    }
  }, [clearAutoAdvanceTimer, currentStep]);

  const renderAutoAdvanceIndicator = (stepId: string) => {
    if (autoAdvanceStepId !== stepId) {
      return null;
    }
    return (
      <div className={styles.autoAdvanceMessage} role="status">
        <span className={styles.autoAdvanceSpinner} aria-hidden="true" />
        Advancing to the next step…
      </div>
    );
  };

  const renderStepContent = (step: LessonStep) => {
    switch (step.type) {
      case 'concept':
        return (
          <div className={styles.conceptStep}>
            <h3 className={styles.stepTitle}>{step.title}</h3>
            <div className={styles.conceptContent}>
              {step.visualAid && (
                <VisualAidImage src={step.visualAid} alt={step.title} />
              )}
              <p className={styles.conceptText}>{step.content}</p>
              {step.examples && (
                <div className={styles.examplesContainer}>
                  <h4>Examples:</h4>
                  <ul className={styles.examplesList}>
                    {step.examples.map((example, index) => (
                      <li key={index} className={styles.exampleItem}>{example}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            <button 
              className={styles.completeButton}
              onClick={() => handleStepComplete(step.id)}
            >
              Continue Learning
            </button>
            {renderAutoAdvanceIndicator(step.id)}
          </div>
        );

      case 'example':
        return (
          <div className={styles.exampleStep}>
            <h3 className={styles.stepTitle}>{step.title}</h3>
            <div className={styles.exampleContent}>
              <div className={styles.exampleBox}>
                {step.visualAid && (
                  <VisualAidImage src={step.visualAid} alt={step.title} />
                )}
                <p className={styles.exampleText}>{step.content}</p>
                {step.examples && (
                  <div className={styles.examplesContainer}>
                    <h4>Step-by-Step Breakdown:</h4>
                    <ul className={styles.examplesList}>
                      {step.examples.map((example, index) => (
                        <li key={index} className={styles.exampleItem}>{example}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
            <button 
              className={styles.completeButton}
              onClick={() => handleStepComplete(step.id)}
            >
              Continue Learning
            </button>
            {renderAutoAdvanceIndicator(step.id)}
          </div>
        );

      case 'interactive':
        return (
          <div className={styles.interactiveStep}>
            <h3 className={styles.stepTitle}>{step.title}</h3>
            <div className={styles.interactiveContent}>
              {step.visualAid && (
                <VisualAidImage src={step.visualAid} alt={step.title} />
              )}
              <p className={styles.interactiveDescription}>{step.content}</p>
              <div className={styles.interactiveElement}>
                {step.interactiveElement === 'budgeting-calculator' ? (
                  <BudgetingCalculator onComplete={() => handleStepComplete(step.id)} />
                ) : step.interactiveElement === 'investment-demo' ? (
                  <div className={styles.interactivePreview}>
                    <h4>Investment Types Demo</h4>
                    <div className={styles.demoContent}>
                      <div className={styles.investmentCard}>
                        <h5>📈 Stocks</h5>
                        <p>Ownership in companies</p>
                        <p><strong>Risk:</strong> High | <strong>Return:</strong> 7-10% annually</p>
                      </div>
                      <div className={styles.investmentCard}>
                        <h5>🏛️ Bonds</h5>
                        <p>Loans to companies/governments</p>
                        <p><strong>Risk:</strong> Low | <strong>Return:</strong> 2-4% annually</p>
                      </div>
                      <div className={styles.investmentCard}>
                        <h5>📊 Index Funds</h5>
                        <p>Diversified collection of stocks</p>
                        <p><strong>Risk:</strong> Medium | <strong>Return:</strong> 6-8% annually</p>
                      </div>
                    </div>
                    <button 
                      className={styles.completeButton}
                      onClick={() => handleStepComplete(step.id)}
                    >
                      Continue Learning
                    </button>
                  </div>
                ) : step.interactiveElement === 'html-demo' ? (
                  <div className={styles.interactivePreview}>
                    <h4>HTML Elements Demo</h4>
                    <div className={styles.demoContent}>
                      <div className={styles.codeExample}>
                        <h5>Try these HTML elements:</h5>
                        <pre>{`<h1>Main Heading</h1>
<p>This is a paragraph</p>
<a href="#">Clickable Link</a>
<img src="image.jpg" alt="Description">
<button>Click Me</button>`}</pre>
                      </div>
                    </div>
                    <button 
                      className={styles.completeButton}
                      onClick={() => handleStepComplete(step.id)}
                    >
                      Continue Learning
                    </button>
                  </div>
                ) : step.interactiveElement === 'css-demo' ? (
                  <div className={styles.interactivePreview}>
                    <h4>CSS Styling Demo</h4>
                    <div className={styles.demoContent}>
                      <div className={styles.codeExample}>
                        <h5>Try these CSS properties:</h5>
                        <pre>{`.button {
  background-color: #2196F3;
  color: white;
  padding: 12px 24px;
  border-radius: 8px;
  cursor: pointer;
}`}</pre>
                      </div>
                    </div>
                    <button 
                      className={styles.completeButton}
                      onClick={() => handleStepComplete(step.id)}
                    >
                      Continue Learning
                    </button>
                  </div>
                ) : step.interactiveElement === 'programming-demo' ? (
                  <div className={styles.interactivePreview}>
                    <h4>Programming Logic Demo</h4>
                    <div className={styles.demoContent}>
                      <div className={styles.programmingSteps}>
                        <h5>Try these programming steps:</h5>
                        <div className={styles.stepCard}>
                          <span className={styles.stepNumber}>1</span>
                          <span>Get bread from pantry</span>
                        </div>
                        <div className={styles.stepCard}>
                          <span className={styles.stepNumber}>2</span>
                          <span>Open peanut butter jar</span>
                        </div>
                        <div className={styles.stepCard}>
                          <span className={styles.stepNumber}>3</span>
                          <span>Spread peanut butter on bread</span>
                        </div>
                        <div className={styles.stepCard}>
                          <span className={styles.stepNumber}>4</span>
                          <span>Close sandwich</span>
                        </div>
                      </div>
                    </div>
                    <button 
                      className={styles.completeButton}
                      onClick={() => handleStepComplete(step.id)}
                    >
                      Continue Learning
                    </button>
                  </div>
                ) : step.interactiveElement === 'marketing-demo' ? (
                  <div className={styles.interactivePreview}>
                    <h4>Marketing Funnel Demo</h4>
                    <div className={styles.demoContent}>
                      <div className={styles.funnelDemo}>
                        <h5>Customer Journey Through the Funnel:</h5>
                        <div className={styles.funnelStage}>
                          <div className={styles.stageHeader}>🎯 AWARENESS</div>
                          <div className={styles.stageContent}>
                            <p><strong>Content:</strong> Blog posts, social media, ads</p>
                            <p><strong>Goal:</strong> Get noticed by potential customers</p>
                          </div>
                        </div>
                        <div className={styles.funnelStage}>
                          <div className={styles.stageHeader}>💡 INTEREST</div>
                          <div className={styles.stageContent}>
                            <p><strong>Content:</strong> Email signup, follow, lead magnets</p>
                            <p><strong>Goal:</strong> Capture contact information</p>
                          </div>
                        </div>
                        <div className={styles.funnelStage}>
                          <div className={styles.stageHeader}>🔥 DESIRE</div>
                          <div className={styles.stageContent}>
                            <p><strong>Content:</strong> Case studies, testimonials, demos</p>
                            <p><strong>Goal:</strong> Create want and urgency</p>
                          </div>
                        </div>
                        <div className={styles.funnelStage}>
                          <div className={styles.stageHeader}>💰 ACTION</div>
                          <div className={styles.stageContent}>
                            <p><strong>Content:</strong> Clear CTAs, offers, checkout</p>
                            <p><strong>Goal:</strong> Convert to paying customers</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <button 
                      className={styles.completeButton}
                      onClick={() => handleStepComplete(step.id)}
                    >
                      Continue Learning
                    </button>
                  </div>
                ) : step.interactiveElement === 'content-creation-demo' ? (
                  <div className={styles.interactivePreview}>
                    <h4>Content Creation Demo</h4>
                    <div className={styles.demoContent}>
                      <div className={styles.contentCreationDemo}>
                        <h5>Create Your Hook:</h5>
                        <div className={styles.hookExamples}>
                          <div className={styles.hookCard}>
                            <div className={styles.hookType}>🎯 Bold Statement</div>
                            <div className={styles.hookExample}>"I made $10,000 in one month"</div>
                          </div>
                          <div className={styles.hookCard}>
                            <div className={styles.hookType}>❓ Question</div>
                            <div className={styles.hookExample}>"Want to know the secret?"</div>
                          </div>
                          <div className={styles.hookCard}>
                            <div className={styles.hookType}>⚡ Pattern Interrupt</div>
                            <div className={styles.hookExample}>"I quit my job to..."</div>
                          </div>
                        </div>
                        <div className={styles.thumbnailDemo}>
                          <h5>Thumbnail Design Tips:</h5>
                          <div className={styles.thumbnailTips}>
                            <div className={styles.tipItem}>✅ High contrast (bright vs. dark)</div>
                            <div className={styles.tipItem}>✅ Faces with emotion (shocked/excited)</div>
                            <div className={styles.tipItem}>✅ 3-6 words MAX in large text</div>
                            <div className={styles.tipItem}>✅ Consistent style for brand recognition</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <button 
                      className={styles.completeButton}
                      onClick={() => handleStepComplete(step.id)}
                    >
                      Continue Learning
                    </button>
                  </div>
                ) : step.interactiveElement === 'color-mood-quiz' ? (
                  <ColorMoodQuiz
                    onComplete={() => handleStepComplete(step.id)}
                  />
            ) : step.interactiveElement === 'pincer-grasp-demo' ? (
              <div className={styles.interactivePreview}>
                <h4>Pincer Grasp Practice</h4>
                <p>Practice picking up small objects with your thumb and forefinger - just like the picture shows!</p>
                <div className={styles.demoContent}>
                  <div className={styles.placeholderBox}>🤏</div>
                  <p>Use your thumb and forefinger together to pick up small objects</p>
                </div>
                <button 
                  className={styles.completeButton}
                  onClick={() => handleStepComplete(step.id)}
                >
                  Continue Learning
                </button>
              </div>
            ) : step.interactiveElement === 'hand-strength-demo' ? (
              <div className={styles.interactivePreview}>
                <h4>Hand Strength Practice</h4>
                <p>Build your hand strength through fun activities!</p>
                <div className={styles.demoContent}>
                  <div className={styles.placeholderBox}>💪</div>
                  <p>Practice squeezing, gripping, and manipulating objects</p>
                </div>
                <button 
                  className={styles.completeButton}
                  onClick={() => handleStepComplete(step.id)}
                >
                  Continue Learning
                </button>
              </div>
            ) : step.interactiveElement === 'audience-growth-demo' ? (
              <div className={styles.interactivePreview}>
                <h4>Audience Growth Simulator</h4>
                <div className={styles.demoContent}>
                  <div className={styles.audienceGrowthDemo}>
                    <h5>Growth Strategy Simulator:</h5>
                    <div className={styles.strategyOptions}>
                      <div className={styles.strategy}>
                        <h6>Consistent Posting</h6>
                        <p>Post 3x per week</p>
                        <div className={styles.growthBar}>
                          <div className={styles.growthFill} style={{width: '75%'}}></div>
                          <span>75% Growth</span>
                        </div>
                      </div>
                      <div className={styles.strategy}>
                        <h6>High Engagement</h6>
                        <p>Respond to all comments</p>
                        <div className={styles.growthBar}>
                          <div className={styles.growthFill} style={{width: '90%'}}></div>
                          <span>90% Growth</span>
                        </div>
                      </div>
                      <div className={styles.strategy}>
                        <h6>Collaboration</h6>
                        <p>Partner with other creators</p>
                        <div className={styles.growthBar}>
                          <div className={styles.growthFill} style={{width: '85%'}}></div>
                          <span>85% Growth</span>
                        </div>
                      </div>
                    </div>
                    <div className={styles.growthFormula}>
                      <h6>Growth Formula:</h6>
                      <p>Consistency + Engagement + Value + Community = Sustainable Growth</p>
                    </div>
                  </div>
                </div>
                <button 
                  className={styles.completeButton}
                  onClick={() => handleStepComplete(step.id)}
                >
                  Continue Learning
                </button>
              </div>
            ) : step.interactiveElement === 'compound-interest-demo' ? (
              <CompoundInterestDemo onComplete={() => handleStepComplete(step.id)} />
            ) : step.interactiveElement === 'time-value-demo' ? (
              <TimeValueDemo onComplete={() => handleStepComplete(step.id)} />
            ) : step.interactiveElement === 'retirement-accounts-demo' ? (
              <RetirementAccountsDemo onComplete={() => handleStepComplete(step.id)} />
            ) : step.interactiveElement === 'retirement-calculator' ? (
              <RetirementCalculatorDemo onComplete={() => handleStepComplete(step.id)} />
            ) : step.interactiveElement === 'shape-recognition-demo' ? (
              <ShapeRecognitionDemo onComplete={() => handleStepComplete(step.id)} />
            ) : step.interactiveElement === 'basic-shapes-demo' ? (
              <BasicShapesDemo onComplete={() => handleStepComplete(step.id)} />
            ) : step.interactiveElement === 'shape-properties-demo' ? (
              <ShapePropertiesDemo onComplete={() => handleStepComplete(step.id)} />
            ) : step.interactiveElement === 'shapes-real-world-demo' ? (
              <ShapesRealWorldDemo onComplete={() => handleStepComplete(step.id)} />
            ) : step.interactiveElement === 'letter-a-demo' ? (
              <LetterDemo letter="A" sound="ay" words={['Apple', 'Ant', 'Airplane']} emojis={['🍎', '🐜', '✈️']} onComplete={() => handleStepComplete(step.id)} />
            ) : step.interactiveElement === 'letter-b-demo' ? (
              <LetterDemo letter="B" sound="buh" words={['Ball', 'Bear', 'Book']} emojis={['⚽', '🐻', '📚']} onComplete={() => handleStepComplete(step.id)} />
            ) : step.interactiveElement === 'letter-c-demo' ? (
              <LetterDemo letter="C" sound="kuh" words={['Cat', 'Car', 'Cake']} emojis={['🐱', '🚗', '🍰']} onComplete={() => handleStepComplete(step.id)} />
            ) : step.interactiveElement === 'letter-d-demo' ? (
              <LetterDemo letter="D" sound="duh" words={['Dog', 'Duck', 'Drum']} emojis={['🐶', '🦆', '🥁']} onComplete={() => handleStepComplete(step.id)} />
            ) : step.interactiveElement === 'letter-e-demo' ? (
              <LetterDemo letter="E" sound="eh" words={['Egg', 'Elephant', 'Eagle']} emojis={['🥚', '🐘', '🦅']} onComplete={() => handleStepComplete(step.id)} />
            ) : step.interactiveElement === 'game-loop-demo' ? (
              <GameLoopDemo onComplete={() => handleStepComplete(step.id)} />
            ) : step.interactiveElement === 'basic-game-loop-demo' ? (
              <BasicGameLoopDemo onComplete={() => handleStepComplete(step.id)} />
            ) : step.interactiveElement === 'delta-time-demo' ? (
              <DeltaTimeDemo onComplete={() => handleStepComplete(step.id)} />
            ) : step.interactiveElement === 'performance-monitoring-demo' ? (
              <PerformanceMonitoringDemo onComplete={() => handleStepComplete(step.id)} />
            ) : step.interactiveElement === 'advanced-physics-demo' ? (
              <AdvancedPhysicsDemo onComplete={() => handleStepComplete(step.id)} />
            ) : step.interactiveElement === 'seo-optimization-checklist' ? (
              <div className={styles.interactivePreview}>
                <h4>SEO Optimization Checklist</h4>
                <div className={styles.demoContent}>
                  <div className={styles.seoChecklist}>
                    <h5>Complete SEO Audit Checklist:</h5>
                    <div className={styles.checklistSections}>
                      <div className={styles.checklistSection}>
                        <h6>📝 On-Page SEO</h6>
                        <div className={styles.checklistItems}>
                          <label className={styles.checklistItem}>
                            <input type="checkbox" />
                            <span>Title tags optimized (50-60 characters)</span>
                          </label>
                          <label className={styles.checklistItem}>
                            <input type="checkbox" />
                            <span>Meta descriptions written (150-160 characters)</span>
                          </label>
                          <label className={styles.checklistItem}>
                            <input type="checkbox" />
                            <span>Header tags properly structured (H1, H2, H3)</span>
                          </label>
                          <label className={styles.checklistItem}>
                            <input type="checkbox" />
                            <span>Primary keyword in title and first paragraph</span>
                          </label>
                          <label className={styles.checklistItem}>
                            <input type="checkbox" />
                            <span>Internal linking implemented</span>
                          </label>
                        </div>
                      </div>
                      <div className={styles.checklistSection}>
                        <h6>⚙️ Technical SEO</h6>
                        <div className={styles.checklistItems}>
                          <label className={styles.checklistItem}>
                            <input type="checkbox" />
                            <span>Page speed optimized (&lt; 3 seconds)</span>
                          </label>
                          <label className={styles.checklistItem}>
                            <input type="checkbox" />
                            <span>Mobile-friendly design</span>
                          </label>
                          <label className={styles.checklistItem}>
                            <input type="checkbox" />
                            <span>SSL certificate installed (HTTPS)</span>
                          </label>
                          <label className={styles.checklistItem}>
                            <input type="checkbox" />
                            <span>XML sitemap submitted to Google</span>
                          </label>
                          <label className={styles.checklistItem}>
                            <input type="checkbox" />
                            <span>Robots.txt file configured</span>
                          </label>
                        </div>
                      </div>
                      <div className={styles.checklistSection}>
                        <h6>📊 Content Quality</h6>
                        <div className={styles.checklistItems}>
                          <label className={styles.checklistItem}>
                            <input type="checkbox" />
                            <span>Content is original and valuable</span>
                          </label>
                          <label className={styles.checklistItem}>
                            <input type="checkbox" />
                            <span>Images have descriptive alt text</span>
                          </label>
                          <label className={styles.checklistItem}>
                            <input type="checkbox" />
                            <span>Content matches search intent</span>
                          </label>
                          <label className={styles.checklistItem}>
                            <input type="checkbox" />
                            <span>Content is regularly updated</span>
                          </label>
                          <label className={styles.checklistItem}>
                            <input type="checkbox" />
                            <span>Readability optimized for target audience</span>
                          </label>
                        </div>
                      </div>
                      <div className={styles.checklistSection}>
                        <h6>🔗 Authority Building</h6>
                        <div className={styles.checklistItems}>
                          <label className={styles.checklistItem}>
                            <input type="checkbox" />
                            <span>Quality backlinks from relevant sites</span>
                          </label>
                          <label className={styles.checklistItem}>
                            <input type="checkbox" />
                            <span>Author bio and credentials displayed</span>
                          </label>
                          <label className={styles.checklistItem}>
                            <input type="checkbox" />
                            <span>Contact information easily accessible</span>
                          </label>
                          <label className={styles.checklistItem}>
                            <input type="checkbox" />
                            <span>Social media profiles linked</span>
                          </label>
                          <label className={styles.checklistItem}>
                            <input type="checkbox" />
                            <span>Customer reviews and testimonials</span>
                          </label>
                        </div>
                      </div>
                    </div>
                    <div className={styles.checklistProgress}>
                      <h6>Progress: <span>0/20</span> items completed</h6>
                      <div className={styles.progressBar}>
                        <div className={styles.progressFill} style={{width: '0%'}}></div>
                      </div>
                    </div>
                    <div className={styles.checklistTips}>
                      <h6>💡 Pro Tips:</h6>
                      <ul>
                        <li>Focus on high-impact items first (title tags, page speed, mobile-friendly)</li>
                        <li>Use tools like Google PageSpeed Insights and Mobile-Friendly Test</li>
                        <li>Check your work with Google Search Console</li>
                        <li>Monitor your progress monthly and adjust strategy</li>
                      </ul>
                    </div>
                  </div>
                </div>
                <button 
                  className={styles.completeButton}
                  onClick={() => handleStepComplete(step.id)}
                >
                  Continue Learning
                </button>
              </div>
            ) : step.interactiveElement === 'seo-demo' ? (
                  <div className={styles.interactivePreview}>
                    <h4>SEO Optimization Demo</h4>
                    <div className={styles.demoContent}>
                      <div className={styles.seoDemo}>
                        <h5>Keyword Research Tools:</h5>
                        <div className={styles.seoTools}>
                          <div className={styles.toolCard}>
                            <div className={styles.toolName}>🔍 Google Keyword Planner</div>
                            <div className={styles.toolDescription}>Free tool to find search volumes and competition</div>
                          </div>
                          <div className={styles.toolCard}>
                            <div className={styles.toolName}>📊 SEMrush</div>
                            <div className={styles.toolDescription}>Comprehensive SEO analysis and competitor research</div>
                          </div>
                          <div className={styles.toolCard}>
                            <div className={styles.toolName}>🎯 Answer The Public</div>
                            <div className={styles.toolDescription}>Find questions people ask about your topic</div>
                          </div>
                        </div>
                        <div className={styles.seoOptimization}>
                          <h5>On-Page SEO Checklist:</h5>
                          <div className={styles.optimizationTips}>
                            <div className={styles.seoTip}>✅ Include target keyword in title tag</div>
                            <div className={styles.seoTip}>✅ Write compelling meta description</div>
                            <div className={styles.seoTip}>✅ Use H1, H2, H3 headings properly</div>
                            <div className={styles.seoTip}>✅ Add alt text to all images</div>
                            <div className={styles.seoTip}>✅ Include internal and external links</div>
                            <div className={styles.seoTip}>✅ Optimize for mobile and page speed</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <button 
                      className={styles.completeButton}
                      onClick={() => handleStepComplete(step.id)}
                    >
                      Continue Learning
                    </button>
                  </div>
                ) : step.interactiveElement === 'music-demo' ? (
                  <div className={styles.interactivePreview}>
                    <h4>🎵 Music Learning Demo</h4>
                    <div className={styles.demoContent}>
                      <div className={styles.gameCanvas}>
                        <div className={styles.gameInfo}>
                          <h6>Let's Make Music Together!</h6>
                          <p>Click the instruments to create beautiful sounds</p>
                        </div>
                        <div className={styles.musicInstruments}>
                          <button className={styles.musicButton} onClick={() => playSound('piano')}>
                            🎹 Piano
                          </button>
                          <button className={styles.musicButton} onClick={() => playSound('drum')}>
                            🥁 Drum
                          </button>
                          <button className={styles.musicButton} onClick={() => playSound('bell')}>
                            🔔 Bell
                          </button>
                          <button className={styles.musicButton} onClick={() => playSound('guitar')}>
                            🎸 Guitar
                          </button>
                        </div>
                        <div className={styles.musicPattern}>
                          <h6>Try this pattern:</h6>
                          <div className={styles.patternButtons}>
                            <button className={styles.patternButton} onClick={() => playPattern()}>
                              🎵 Play Pattern
                            </button>
                            <button className={styles.patternButton} onClick={() => clearPattern()}>
                              🗑️ Clear
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                    <button 
                      className={styles.completeButton}
                      onClick={onComplete}
                    >
                      Continue Learning
                    </button>
                  </div>
                ) : step.interactiveElement === 'rhythm-steady-beat-demo' ? (
                  <div className={styles.interactivePreview}>
                    <h4>🥁 Steady Beat Practice</h4>
                    <div className={styles.demoContent}>
                      <div className={styles.gameCanvas}>
                        <div className={styles.gameInfo}>
                          <h6>Feel the Steady Beat!</h6>
                          <p>Click to hear different steady beats and try to clap along</p>
                        </div>
                        <div className={styles.rhythmControls}>
                          <button
                            className={`${styles.rhythmButton} ${styles.rhythmButtonSlow} ${slowBeatActive ? styles.rhythmButtonActive : ''}`}
                            onClick={() => playSteadyBeat('slow')}
                            title="Play a slow steady beat"
                          >
                            🐢 Slow Beat
                          </button>
                          <button
                            className={`${styles.rhythmButton} ${styles.rhythmButtonMedium} ${mediumBeatActive ? styles.rhythmButtonActive : ''}`}
                            onClick={() => playSteadyBeat('medium')}
                            title="Play a medium steady beat"
                          >
                            🚶 Medium Beat
                          </button>
                          <button
                            className={`${styles.rhythmButton} ${styles.rhythmButtonFast} ${fastBeatActive ? styles.rhythmButtonActive : ''}`}
                            onClick={() => playSteadyBeat('fast')}
                            title="Play a fast steady beat"
                          >
                            🏃 Fast Beat
                          </button>
                        </div>
                        <div className={styles.rhythmVisualizer}>
                          <div className={styles.beatIndicator}>●</div>
                          <p>Watch the dot pulse with the beat!</p>
                        </div>
                      </div>
                    </div>
                    <button 
                      className={styles.completeButton}
                      onClick={onComplete}
                    >
                      Continue Learning
                    </button>
                  </div>
                ) : step.interactiveElement === 'rhythm-patterns-demo' ? (
                  <div className={styles.interactivePreview}>
                    <h4>🎼 Rhythm Patterns</h4>
                    <div className={styles.demoContent}>
                      <div className={styles.gameCanvas}>
                        <div className={styles.gameInfo}>
                          <h6>Create Your Own Rhythm Patterns!</h6>
                          <p>Click the buttons to build rhythm patterns with sounds and silences</p>
                        </div>
                        <div className={styles.patternBuilder}>
                          <div className={styles.patternOptionGrid}>
                            {rhythmPatternOptions.map(option => (
                              <button
                                key={option.id}
                                className={styles.patternOptionButton}
                                onClick={() => addToPattern(option.id)}
                                type="button"
                              >
                                <span className={styles.patternOptionEmoji}>{option.emoji}</span>
                                <span className={styles.patternOptionLabel}>{option.label}</span>
                                <span className={styles.patternOptionHint}>{option.hint}</span>
                              </button>
                            ))}
                          </div>
                          <div className={styles.patternDisplay}>
                            <h6>Your Pattern:</h6>
                            <div className={styles.patternSequence}>
                              {currentPattern.length === 0 ? (
                                <span className={styles.patternPlaceholder}>Tap the buttons above to add beats</span>
                              ) : (
                                currentPattern.map((note, index) => (
                                  <span key={index} className={styles.patternNote}>
                                    {note === 'clap' ? '👏' : note === 'rest' ? '⏸️' : note === 'stomp' ? '👣' : '👌'}
                                  </span>
                                ))
                              )}
                            </div>
                          </div>
                          <div className={styles.patternControls}>
                            <button className={styles.playPatternBtn} onClick={() => playRhythmPattern()}>
                              ▶️ Play Pattern
                            </button>
                            <button className={styles.clearPatternBtn} onClick={() => clearRhythmPattern()}>
                              🗑️ Clear
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                    <button 
                      className={styles.completeButton}
                      onClick={onComplete}
                    >
                      Continue Learning
                    </button>
                  </div>
                ) : step.interactiveElement === 'rhythm-tempo-demo' ? (
                  <div className={styles.interactivePreview}>
                    <h4>⚡ Tempo Changes</h4>
                    <div className={styles.demoContent}>
                      <div className={styles.gameCanvas}>
                        <div className={styles.gameInfo}>
                          <h6>Feel the Difference in Speed!</h6>
                          <p>Listen to the same rhythm at different tempos</p>
                        </div>
                        <div className={styles.tempoControls}>
                          <button className={styles.tempoButton} onClick={() => playTempo('slow')}>
                            🐢 Slow (Turtle)
                          </button>
                          <button className={styles.tempoButton} onClick={() => playTempo('medium')}>
                            🚶 Medium (Walking)
                          </button>
                          <button className={styles.tempoButton} onClick={() => playTempo('fast')}>
                            🏃 Fast (Running)
                          </button>
                          <button className={styles.tempoButton} onClick={() => playTempo('very-fast')}>
                            🚀 Very Fast (Rocket!)
                          </button>
                        </div>
                        <div className={styles.tempoVisualizer}>
                          <div className={styles.tempoIndicator}>
                            <div className={styles.tempoBar}></div>
                          </div>
                          <p>Watch the bar move faster or slower!</p>
                        </div>
                      </div>
                    </div>
                    <button 
                      className={styles.completeButton}
                      onClick={onComplete}
                    >
                      Continue Learning
                    </button>
                  </div>
                ) : step.interactiveElement === 'rhythm-games-demo' ? (
                  <div className={styles.interactivePreview}>
                    <h4>🎮 Rhythm Games</h4>
                    <div className={styles.demoContent}>
                      <div className={styles.gameCanvas}>
                        <div className={styles.gameInfo}>
                          <h6>Let's Play Rhythm Games!</h6>
                          <p>Choose a game to practice your rhythm skills</p>
                        </div>
                        <div className={styles.rhythmGames}>
                          <button className={styles.gameButton} onClick={() => startGame('copy')}>
                            🎯 Copy the Rhythm
                          </button>
                          <button className={styles.gameButton} onClick={() => startGame('call-response')}>
                            📞 Call & Response
                          </button>
                          <button className={styles.gameButton} onClick={() => startGame('body-percussion')}>
                            👤 Body Percussion
                          </button>
                          <button className={styles.gameButton} onClick={() => startGame('rhythm-story')}>
                            📚 Rhythm Stories
                          </button>
                        </div>
                        <div className={styles.gameArea}>
                          {gameMode && (
                            <div className={styles.gameContent}>
                              <h6>Game: {gameMode}</h6>
                              <p>Follow the instructions and have fun!</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    <button 
                      className={styles.completeButton}
                      onClick={onComplete}
                    >
                      Continue Learning
                    </button>
                  </div>
                ) : step.interactiveElement === 'instrument-families-demo' ? (
                  <div className={styles.interactivePreview}>
                    <h4>🎼 Instrument Families</h4>
                    <div className={styles.demoContent}>
                      <div className={styles.gameCanvas}>
                        <div className={styles.gameInfo}>
                          <h6>Learn About Instrument Families!</h6>
                          <p>Click on each family to learn how they make sound</p>
                        </div>
                        <div className={styles.instrumentFamilies}>
                          <button className={styles.familyButton} onClick={() => showFamily('string')}>
                            🎸 String Family
                          </button>
                          <button className={styles.familyButton} onClick={() => showFamily('wind')}>
                            🎺 Wind Family
                          </button>
                          <button className={styles.familyButton} onClick={() => showFamily('percussion')}>
                            🥁 Percussion Family
                          </button>
                          <button className={styles.familyButton} onClick={() => showFamily('keyboard')}>
                            🎹 Keyboard Family
                          </button>
                          <button className={styles.familyButton} onClick={() => showFamily('electronic')}>
                            🎛️ Electronic Family
                          </button>
                        </div>
                        <div className={styles.familyInfo}>
                          {selectedFamily && (
                            <div className={styles.familyDetails}>
                              <h6>{selectedFamily.name} Family</h6>
                              <p>{selectedFamily.description}</p>
                              <div className={styles.familyInstruments}>
                                {selectedFamily.instruments.map((instrument, index) => (
                                  <div 
                                    key={index} 
                                    className={styles.instrumentItem}
                                    onClick={() => {
                                      // Map instrument names to sound types
                                      const soundMap: { [key: string]: string } = {
                                        'Guitar': 'guitar',
                                        'Violin': 'guitar', // Use guitar sound for violin
                                        'Harp': 'piano',    // Use piano sound for harp
                                        'Banjo': 'guitar',  // Use guitar sound for banjo
                                        'Trumpet': 'flute', // Use flute sound for trumpet
                                        'Flute': 'flute',
                                        'Saxophone': 'flute', // Use flute sound for saxophone
                                        'Clarinet': 'flute',  // Use flute sound for clarinet
                                        'Drum': 'drum',
                                        'Bell': 'bell',
                                        'Xylophone': 'bell', // Use bell sound for xylophone
                                        'Tambourine': 'drum', // Use drum sound for tambourine
                                        'Piano': 'piano',
                                        'Organ': 'piano',     // Use piano sound for organ
                                        'Harpsichord': 'piano', // Use piano sound for harpsichord
                                        'Synthesizer': 'bell', // Use bell sound for synthesizer
                                        'Drum Machine': 'drum', // Use drum sound for drum machine
                                        'Sampler': 'bell',     // Use bell sound for sampler
                                        'Electric Guitar': 'guitar'
                                      };
                                      const soundType = soundMap[instrument.name] || 'piano';
                                      playSound(soundType);
                                    }}
                                    style={{ cursor: 'pointer' }}
                                  >
                                    <span className={styles.instrumentEmoji}>{instrument.emoji}</span>
                                    <span className={styles.instrumentName}>{instrument.name}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    <button 
                      className={styles.completeButton}
                      onClick={onComplete}
                    >
                      Continue Learning
                    </button>
                  </div>
                ) : step.interactiveElement === 'instrument-exploration-demo' ? (
                  <div className={styles.interactivePreview}>
                    <h4>🎵 Instrument Exploration</h4>
                    <div className={styles.demoContent}>
                      <div className={styles.gameCanvas}>
                        <div className={styles.gameInfo}>
                          <h6>Explore Different Instruments!</h6>
                          <p>Click on instruments to hear their sounds and learn how to play them</p>
                        </div>
                        <div className={styles.instrumentGrid}>
                          <button className={styles.instrumentCard} onClick={() => exploreInstrument('drum')}>
                            <div className={styles.instrumentEmoji}>🥁</div>
                            <div className={styles.instrumentName}>Drum</div>
                            <div className={styles.playMethod}>Hit with sticks</div>
                          </button>
                          <button className={styles.instrumentCard} onClick={() => exploreInstrument('piano')}>
                            <div className={styles.instrumentEmoji}>🎹</div>
                            <div className={styles.instrumentName}>Piano</div>
                            <div className={styles.playMethod}>Press keys</div>
                          </button>
                          <button className={styles.instrumentCard} onClick={() => exploreInstrument('guitar')}>
                            <div className={styles.instrumentEmoji}>🎸</div>
                            <div className={styles.instrumentName}>Guitar</div>
                            <div className={styles.playMethod}>Pluck strings</div>
                          </button>
                          <button className={styles.instrumentCard} onClick={() => exploreInstrument('flute')}>
                            <div className={styles.instrumentEmoji}>🎵</div>
                            <div className={styles.instrumentName}>Flute</div>
                            <div className={styles.playMethod}>Blow across hole</div>
                          </button>
                          <button className={styles.instrumentCard} onClick={() => exploreInstrument('xylophone')}>
                            <div className={styles.instrumentEmoji}>🎼</div>
                            <div className={styles.instrumentName}>Xylophone</div>
                            <div className={styles.playMethod}>Hit with mallets</div>
                          </button>
                          <button className={styles.instrumentCard} onClick={() => exploreInstrument('violin')}>
                            <div className={styles.instrumentEmoji}>🎻</div>
                            <div className={styles.instrumentName}>Violin</div>
                            <div className={styles.playMethod}>Bow the strings</div>
                          </button>
                        </div>
                        <div className={styles.instrumentInfo}>
                          {selectedInstrument && (
                            <div className={styles.instrumentDetails}>
                              <h6>{selectedInstrument.name}</h6>
                              <p>{selectedInstrument.description}</p>
                              <div className={styles.instrumentTips}>
                                <h6>How to Play:</h6>
                                <ul>
                                  {selectedInstrument.tips.map((tip, index) => (
                                    <li key={index}>{tip}</li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    <button 
                      className={styles.completeButton}
                      onClick={onComplete}
                    >
                      Continue Learning
                    </button>
                  </div>
                ) : step.interactiveElement === 'sound-recognition-demo' ? (
                  <div className={styles.interactivePreview}>
                    <h4>👂 Sound Recognition</h4>
                    <div className={styles.demoContent}>
                      <div className={styles.gameCanvas}>
                        <div className={styles.gameInfo}>
                          <h6>Train Your Musical Ears!</h6>
                          <p>Listen to the sound and guess which instrument is playing</p>
                        </div>
                        <div className={styles.soundGame}>
                          <button className={styles.playSoundBtn} onClick={() => playRandomSound()}>
                            🔊 Play Sound
                          </button>
                          <div className={styles.soundOptions}>
                            {soundOptions.map((option, index) => (
                              <button 
                                key={index} 
                                className={`${styles.soundOption} ${selectedSound === option ? styles.selected : ''}`}
                                onClick={() => selectSound(option)}
                              >
                                {option.emoji} {option.name}
                              </button>
                            ))}
                          </div>
                          <div className={styles.soundFeedback}>
                            {soundFeedback && (
                              <div className={`${styles.feedback} ${soundFeedback.correct ? styles.correct : styles.incorrect}`}>
                                {soundFeedback.message}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                    <button 
                      className={styles.completeButton}
                      onClick={onComplete}
                    >
                      Continue Learning
                    </button>
                  </div>
                ) : step.interactiveElement === 'body-percussion-demo' ? (
                  <div className={styles.interactivePreview}>
                    <h4>👤 Body Percussion</h4>
                    <div className={styles.demoContent}>
                      <div className={styles.gameCanvas}>
                        <div className={styles.gameInfo}>
                          <h6>Make Music with Your Body!</h6>
                          <p>Use different parts of your body to create rhythm and sound</p>
                        </div>
                        
                        {/* Metronome Controls */}
                        <div className={styles.metronomeControls}>
                          <h6>🎵 Metronome</h6>
                          <div className={styles.tempoControl}>
                            <label>Tempo: {tempo} BPM</label>
                            <input
                              type="range"
                              min="60"
                              max="180"
                              value={tempo}
                              onChange={(e) => handleTempoChange(parseInt(e.target.value))}
                              className={styles.tempoSlider}
                              aria-label="Tempo"
                            />
                          </div>
                          <div className={styles.metronomeButtons}>
                            <button 
                              className={`${styles.metronomeBtn} ${isMetronomeOn ? styles.active : ''}`}
                              onClick={isMetronomeOn ? stopMetronome : startMetronome}
                            >
                              {isMetronomeOn ? '⏹️ Stop' : '▶️ Start'} Metronome
                            </button>
                          </div>
                        </div>

                        {/* Body Percussion Buttons */}
                        <div className={styles.bodyPercussion}>
                          <button className={styles.bodyButton} onClick={() => playBodySound('clap')}>
                            👏 Clap Hands
                          </button>
                          <button className={styles.bodyButton} onClick={() => playBodySound('stomp')}>
                            👣 Stomp Feet
                          </button>
                          <button className={styles.bodyButton} onClick={() => playBodySound('snap')}>
                            👌 Snap Fingers
                          </button>
                          <button className={styles.bodyButton} onClick={() => playBodySound('pat')}>
                            🤚 Pat Chest
                          </button>
                          <button className={styles.bodyButton} onClick={() => playBodySound('click')}>
                            👅 Click Tongue
                          </button>
                          <button className={styles.bodyButton} onClick={() => playBodySound('whistle')}>
                            🎵 Whistle
                          </button>
                        </div>

                        {/* Pattern Recording */}
                        <div className={styles.patternRecording}>
                          <h6>🎙️ Record Your Pattern</h6>
                          <div className={styles.recordingControls}>
                            <button 
                              className={`${styles.recordBtn} ${isRecording ? styles.recording : ''}`}
                              onClick={isRecording ? stopRecording : startRecording}
                            >
                              {isRecording ? '⏹️ Stop Recording' : '🔴 Start Recording'}
                            </button>
                            <button 
                              className={styles.playRecordedBtn}
                              onClick={playRecordedPattern}
                              disabled={recordedPattern.length === 0 || isPlayingPattern}
                            >
                              {isPlayingPattern ? '⏳ Playing...' : '▶️ Play Recorded'}
                            </button>
                            <button 
                              className={styles.clearRecordedBtn}
                              onClick={clearRecordedPattern}
                              disabled={recordedPattern.length === 0}
                            >
                              🗑️ Clear
                            </button>
                          </div>
                          {recordedPattern.length > 0 && (
                            <div className={styles.recordedPattern}>
                              <h6>Your Pattern ({recordedPattern.length} sounds):</h6>
                              <div className={styles.patternDisplay}>
                                {recordedPattern.map((sound, index) => (
                                  <span key={index} className={styles.patternStep}>
                                    {sound === 'clap' ? '👏' : 
                                     sound === 'stomp' ? '👣' : 
                                     sound === 'snap' ? '👌' : 
                                     sound === 'pat' ? '🤚' : 
                                     sound === 'click' ? '👅' : '🎵'}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Sample Pattern */}
                        <div className={styles.bodyPattern}>
                          <h6>Try This Body Percussion Pattern:</h6>
                          <div className={styles.patternDisplay}>
                            <span className={styles.patternStep}>👏</span>
                            <span className={styles.patternStep}>👣</span>
                            <span className={styles.patternStep}>👌</span>
                            <span className={styles.patternStep}>👏</span>
                          </div>
                          <button className={styles.playPatternBtn} onClick={() => playBodyPattern()}>
                            ▶️ Play Pattern
                          </button>
                        </div>
                      </div>
                    </div>
                    <button 
                      className={styles.completeButton}
                      onClick={onComplete}
                    >
                      Continue Learning
                    </button>
                  </div>
                ) : step.interactiveElement === 'counting-demo' ? (
                  <div className={styles.interactivePreview}>
                    <h4>Counting Practice Demo</h4>
                    <div className={styles.demoContent}>
                      <div className={styles.countingDemo}>
                        <h5>Let's Count Together:</h5>
                        <div className={styles.countingObjects}>
                          <div className={styles.countingCard}>
                            <div className={styles.objectIcon}>🍎</div>
                            <div className={styles.countNumber}>1</div>
                            <div className={styles.objectName}>Apple</div>
                          </div>
                          <div className={styles.countingCard}>
                            <div className={styles.objectIcon}>🍎</div>
                            <div className={styles.countNumber}>2</div>
                            <div className={styles.objectName}>Apple</div>
                          </div>
                          <div className={styles.countingCard}>
                            <div className={styles.objectIcon}>🍎</div>
                            <div className={styles.countNumber}>3</div>
                            <div className={styles.objectName}>Apple</div>
                          </div>
                          <div className={styles.countingCard}>
                            <div className={styles.objectIcon}>🍎</div>
                            <div className={styles.countNumber}>4</div>
                            <div className={styles.objectName}>Apple</div>
                          </div>
                          <div className={styles.countingCard}>
                            <div className={styles.objectIcon}>🍎</div>
                            <div className={styles.countNumber}>5</div>
                            <div className={styles.objectName}>Apple</div>
                          </div>
                        </div>
                        <div className={styles.countingTips}>
                          <h5>Counting Tips:</h5>
                          <div className={styles.tipList}>
                            <div className={styles.countingTip}>✅ Point to each object as you count</div>
                            <div className={styles.countingTip}>✅ Say the number out loud</div>
                            <div className={styles.countingTip}>✅ Count slowly and carefully</div>
                            <div className={styles.countingTip}>✅ Practice with different objects</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <button 
                      className={styles.completeButton}
                      onClick={() => handleStepComplete(step.id)}
                    >
                      Continue Learning
                    </button>
                  </div>
                ) : step.interactiveElement === 'game-design-demo' ? (
                  <div className={styles.interactivePreview}>
                    <h4>Game Design Demo</h4>
                    <div className={styles.demoContent}>
                      <div className={styles.gameDesignDemo}>
                        <h5>Design Your Game Core Loop:</h5>
                        <div className={styles.gameElements}>
                          <div className={styles.gameElement}>
                            <div className={styles.elementIcon}>🎯</div>
                            <div className={styles.elementName}>Objective</div>
                            <div className={styles.elementDescription}>What does the player try to achieve?</div>
                          </div>
                          <div className={styles.gameElement}>
                            <div className={styles.elementIcon}>⚡</div>
                            <div className={styles.elementName}>Action</div>
                            <div className={styles.elementDescription}>What does the player do repeatedly?</div>
                          </div>
                          <div className={styles.gameElement}>
                            <div className={styles.elementIcon}>🏆</div>
                            <div className={styles.elementName}>Reward</div>
                            <div className={styles.elementDescription}>What makes the player feel good?</div>
                          </div>
                        </div>
                        <div className={styles.gameDesignTips}>
                          <h5>Game Design Tips:</h5>
                          <div className={styles.tipList}>
                            <div className={styles.gameTip}>✅ Make the core loop fun to repeat 1000+ times</div>
                            <div className={styles.gameTip}>✅ Balance challenge with player skill level</div>
                            <div className={styles.gameTip}>✅ Use variable rewards to keep players engaged</div>
                            <div className={styles.gameTip}>✅ Add satisfying feedback to every action</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <button 
                      className={styles.completeButton}
                      onClick={() => handleStepComplete(step.id)}
                    >
                      Continue Learning
                    </button>
                  </div>
                ) : step.interactiveElement === 'mobile-design-demo' ? (
                  <div className={styles.interactivePreview}>
                    <h4>Mobile App Design Demo</h4>
                    <div className={styles.demoContent}>
                      <div className={styles.mobileDesignDemo}>
                        <h5>Design Mobile App Interface:</h5>
                        <div className={styles.mobileElements}>
                          <div className={styles.mobileElement}>
                            <div className={styles.elementIcon}>📱</div>
                            <div className={styles.elementName}>Touch Targets</div>
                            <div className={styles.elementDescription}>44x44px minimum for easy tapping</div>
                          </div>
                          <div className={styles.mobileElement}>
                            <div className={styles.elementIcon}>👆</div>
                            <div className={styles.elementName}>Thumb Zone</div>
                            <div className={styles.elementDescription}>Place important actions in bottom 1/3</div>
                          </div>
                          <div className={styles.mobileElement}>
                            <div className={styles.elementIcon}>⚡</div>
                            <div className={styles.elementName}>Fast Loading</div>
                            <div className={styles.elementDescription}>3 seconds or users leave</div>
                          </div>
                        </div>
                        <div className={styles.mobileDesignTips}>
                          <h5>Mobile Design Tips:</h5>
                          <div className={styles.tipList}>
                            <div className={styles.mobileTip}>✅ Design for thumbs, not mice</div>
                            <div className={styles.mobileTip}>✅ Use tab bars for primary navigation</div>
                            <div className={styles.mobileTip}>✅ Include pull-to-refresh and swipe gestures</div>
                            <div className={styles.mobileTip}>✅ Add haptic feedback for interactions</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <button 
                      className={styles.completeButton}
                      onClick={() => handleStepComplete(step.id)}
                    >
                      Continue Learning
                    </button>
                  </div>
                ) : step.interactiveElement === 'security-demo' ? (
                  <div className={styles.interactivePreview}>
                    <h4>Security Check Demo</h4>
                    <div className={styles.demoContent}>
                      <div className={styles.securityDemo}>
                        <h5>Security Best Practices:</h5>
                        <div className={styles.securityElements}>
                          <div className={styles.securityElement}>
                            <div className={styles.elementIcon}>🔒</div>
                            <div className={styles.elementName}>Strong Passwords</div>
                            <div className={styles.elementDescription}>Use mixed characters, numbers, symbols</div>
                          </div>
                          <div className={styles.securityElement}>
                            <div className={styles.elementIcon}>🛡️</div>
                            <div className={styles.elementName}>Two-Factor Auth</div>
                            <div className={styles.elementDescription}>Add extra layer of protection</div>
                          </div>
                          <div className={styles.securityElement}>
                            <div className={styles.elementIcon}>🔍</div>
                            <div className={styles.elementName}>Phishing Awareness</div>
                            <div className={styles.elementDescription}>Never click suspicious links</div>
                          </div>
                        </div>
                        <div className={styles.securityTips}>
                          <h5>Security Tips:</h5>
                          <div className={styles.tipList}>
                            <div className={styles.securityTip}>✅ Use unique passwords for each account</div>
                            <div className={styles.securityTip}>✅ Enable 2FA on all important accounts</div>
                            <div className={styles.securityTip}>✅ Avoid sensitive activities on public WiFi</div>
                            <div className={styles.securityTip}>✅ Keep software and apps updated</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <button 
                      className={styles.completeButton}
                      onClick={() => handleStepComplete(step.id)}
                    >
                      Continue Learning
                    </button>
                  </div>
                ) : step.interactiveElement === 'problem-solving-demo' ? (
                  <div className={styles.interactivePreview}>
                    <h4>Problem Solving Demo</h4>
                    <div className={styles.demoContent}>
                      <div className={styles.problemSolvingDemo}>
                        <h5>Logic Puzzle Practice:</h5>
                        <div className={styles.puzzleElements}>
                          <div className={styles.puzzleElement}>
                            <div className={styles.elementIcon}>🌉</div>
                            <div className={styles.elementName}>River Crossing</div>
                            <div className={styles.elementDescription}>Plan carefully to avoid conflicts</div>
                          </div>
                          <div className={styles.puzzleElement}>
                            <div className={styles.elementIcon}>🤔</div>
                            <div className={styles.elementName}>Truthteller/Liar</div>
                            <div className={styles.elementDescription}>Use logical reasoning to handle uncertainty</div>
                          </div>
                          <div className={styles.puzzleElement}>
                            <div className={styles.elementIcon}>📊</div>
                            <div className={styles.elementName}>Sequence Patterns</div>
                            <div className={styles.elementDescription}>Find mathematical relationships</div>
                          </div>
                        </div>
                        <div className={styles.problemSolvingTips}>
                          <h5>Problem-Solving Strategies:</h5>
                          <div className={styles.tipList}>
                            <div className={styles.problemTip}>✅ Break complex problems into smaller steps</div>
                            <div className={styles.problemTip}>✅ Consider all constraints and possibilities</div>
                            <div className={styles.problemTip}>✅ Use systematic approaches to find solutions</div>
                            <div className={styles.problemTip}>✅ Think logically about cause and effect</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <button 
                      className={styles.completeButton}
                      onClick={() => handleStepComplete(step.id)}
                    >
                      Continue Learning
                    </button>
                  </div>
                ) : step.interactiveElement === 'ai-demo' ? (
                  <div className={styles.interactivePreview}>
                    <h4>AI Applications Demo</h4>
                    <div className={styles.demoContent}>
                      <div className={styles.aiDemo}>
                        <h5>Machine Learning Types:</h5>
                        <div className={styles.aiElements}>
                          <div className={styles.aiElement}>
                            <div className={styles.elementIcon}>🎯</div>
                            <div className={styles.elementName}>Supervised Learning</div>
                            <div className={styles.elementDescription}>Learn from labeled examples (spam detection)</div>
                          </div>
                          <div className={styles.aiElement}>
                            <div className={styles.elementIcon}>🔍</div>
                            <div className={styles.elementName}>Unsupervised Learning</div>
                            <div className={styles.elementDescription}>Find patterns in unlabeled data (clustering)</div>
                          </div>
                          <div className={styles.aiElement}>
                            <div className={styles.elementIcon}>🎮</div>
                            <div className={styles.elementName}>Reinforcement Learning</div>
                            <div className={styles.elementDescription}>Learn through trial and error (game playing)</div>
                          </div>
                        </div>
                        <div className={styles.aiTips}>
                          <h5>AI Applications:</h5>
                          <div className={styles.tipList}>
                            <div className={styles.aiTip}>✅ Healthcare: Medical diagnosis and drug discovery</div>
                            <div className={styles.aiTip}>✅ Transportation: Self-driving cars and traffic optimization</div>
                            <div className={styles.aiTip}>✅ Business: Recommendation systems and fraud detection</div>
                            <div className={styles.aiTip}>✅ Technology: Natural language processing and computer vision</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <button 
                      className={styles.completeButton}
                      onClick={() => handleStepComplete(step.id)}
                    >
                      Continue Learning
                    </button>
                  </div>
                ) : step.interactiveElement === 'javascript-demo' ? (
                  <div className={styles.interactivePreview}>
                    <h4>JavaScript Code Demo</h4>
                    <div className={styles.demoContent}>
                      <div className={styles.javascriptDemo}>
                        <h5>Try JavaScript Code:</h5>
                        <div className={styles.codeExamples}>
                          <div className={styles.codeExample}>
                            <div className={styles.elementIcon}>📝</div>
                            <div className={styles.elementName}>Variables</div>
                            <div className={styles.codeSnippet}>
                              <pre>{`let name = "Alex";
const age = 16;`}</pre>
                            </div>
                          </div>
                          <div className={styles.codeExample}>
                            <div className={styles.elementIcon}>⚙️</div>
                            <div className={styles.elementName}>Functions</div>
                            <div className={styles.codeSnippet}>
                              <pre>{`function greet(person) {
  return "Hello, " + person + "!";
}`}</pre>
                            </div>
                          </div>
                          <div className={styles.codeExample}>
                            <div className={styles.elementIcon}>🎯</div>
                            <div className={styles.elementName}>Event Listeners</div>
                            <div className={styles.codeSnippet}>
                              <pre>{`button.addEventListener("click", () => {
  alert("Button clicked!");
});`}</pre>
                            </div>
                          </div>
                        </div>
                        <div className={styles.javascriptTips}>
                          <h5>JavaScript Tips:</h5>
                          <div className={styles.tipList}>
                            <div className={styles.javascriptTip}>✅ Use let for variables that change, const for constants</div>
                            <div className={styles.javascriptTip}>✅ Functions package reusable code blocks</div>
                            <div className={styles.javascriptTip}>✅ Event listeners respond to user interactions</div>
                            <div className={styles.javascriptTip}>✅ DOM manipulation changes page content dynamically</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <button 
                      className={styles.completeButton}
                      onClick={() => handleStepComplete(step.id)}
                    >
                      Continue Learning
                    </button>
                  </div>
                ) : step.interactiveElement === 'central-tendency-demo' ? (
                  <div className={styles.interactivePreview}>
                    <h4>Central Tendency Calculator</h4>
                    <div className={styles.demoContent}>
                      <div className={styles.centralTendencyDemo}>
                        <h5>How Outliers Affect Different Measures:</h5>
                        <div className={styles.dataSetExample}>
                          <h6>Sample Data: [85, 90, 88, 92, 95, 89]</h6>
                          <div className={styles.measures}>
                            <div className={styles.measure}>
                              <h6>Mean: 89.8</h6>
                              <p>Sum ÷ Count = 539 ÷ 6</p>
                            </div>
                            <div className={styles.measure}>
                              <h6>Median: 89.5</h6>
                              <p>Middle value: (89 + 90) ÷ 2</p>
                            </div>
                            <div className={styles.measure}>
                              <h6>Mode: None</h6>
                              <p>No repeated values</p>
                            </div>
                          </div>
                        </div>
                        <div className={styles.outlierExample}>
                          <h6>With Outlier: [85, 90, 88, 92, 95, 89, 150]</h6>
                          <div className={styles.measures}>
                            <div className={styles.measure}>
                              <h6>Mean: 98.4 ⚠️</h6>
                              <p>Greatly affected by 150!</p>
                            </div>
                            <div className={styles.measure}>
                              <h6>Median: 90 ✅</h6>
                              <p>Still represents the middle</p>
                            </div>
                            <div className={styles.measure}>
                              <h6>Mode: None ✅</h6>
                              <p>Unaffected by outliers</p>
                            </div>
                          </div>
                        </div>
                        <div className={styles.conclusion}>
                          <p><strong>Key Insight:</strong> The mean is most affected by outliers because it includes all values in its calculation!</p>
                        </div>
                      </div>
                    </div>
                    <button 
                      className={styles.completeButton}
                      onClick={() => handleStepComplete(step.id)}
                    >
                      Continue Learning
                    </button>
                  </div>
                ) : step.interactiveElement === 'data-visualization-demo' ? (
                  <div className={styles.interactivePreview}>
                    <h4>Data Visualization Demo</h4>
                    <div className={styles.demoContent}>
                      <div className={styles.dataVisualizationDemo}>
                        <h5>Interactive Chart Types:</h5>
                        <div className={styles.chartTypes}>
                          <div className={styles.chartType}>
                            <div className={styles.chartIcon}>📊</div>
                            <h6>Bar Chart</h6>
                            <p>Compare different categories</p>
                          </div>
                          <div className={styles.chartType}>
                            <div className={styles.chartIcon}>📈</div>
                            <h6>Line Graph</h6>
                            <p>Show trends over time</p>
                          </div>
                          <div className={styles.chartType}>
                            <div className={styles.chartIcon}>🥧</div>
                            <h6>Pie Chart</h6>
                            <p>Show parts of a whole</p>
                          </div>
                        </div>
                        <div className={styles.dataExample}>
                          <h6>Sample Data Set:</h6>
                          <p>Student Test Scores: 85, 92, 78, 96, 88, 91, 83</p>
                          <p>Mean: 87.6 | Median: 88 | Mode: None</p>
                        </div>
                      </div>
                    </div>
                    <button 
                      className={styles.completeButton}
                      onClick={() => handleStepComplete(step.id)}
                    >
                      Continue Learning
                    </button>
                  </div>
                ) : step.interactiveElement === 'practice-demo' ? (
                  <div className={styles.interactivePreview}>
                    <h4>Practice Demo</h4>
                    <div className={styles.demoContent}>
                      <p>Interactive content will appear here</p>
                    </div>
                    <button 
                      className={styles.completeButton}
                      onClick={() => handleStepComplete(step.id)}
                    >
                      Continue Learning
                    </button>
                  </div>
                ) : step.interactiveElement === 'noun-categorization-demo' ? (
                  <div className={styles.interactivePreview}>
                    <h4>📝 Noun Categorization</h4>
                    <div className={styles.demoContent}>
                      <div className={styles.nounDemo}>
                        <h5>Drag words into the correct category:</h5>
                        <div className={styles.categoryGame}>
                          <div className={styles.wordPool}>
                            <div className={styles.wordCard}>London</div>
                            <div className={styles.wordCard}>city</div>
                            <div className={styles.wordCard}>love</div>
                            <div className={styles.wordCard}>apple</div>
                          </div>
                          <div className={styles.categories}>
                            <div className={styles.categoryBox}>
                              <h6>Common Nouns</h6>
                              <div className={styles.categoryDrop}></div>
                            </div>
                            <div className={styles.categoryBox}>
                              <h6>Proper Nouns</h6>
                              <div className={styles.categoryDrop}></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <button className={styles.completeButton} onClick={() => handleStepComplete(step.id)}>
                      Continue Learning
                    </button>
                  </div>
                ) : step.interactiveElement === 'noun-counting-demo' ? (
                  <div className={styles.interactivePreview}>
                    <h4>🔢 Countable vs Uncountable Nouns</h4>
                    <div className={styles.demoContent}>
                      <div className={styles.countingDemo}>
                        <h5>Count the nouns:</h5>
                        <div className={styles.countingGrid}>
                          <div className={styles.countingItem}>
                            <span>📚</span>
                            <p>Book → Books</p>
                            <span className={styles.badge}>Countable</span>
                          </div>
                          <div className={styles.countingItem}>
                            <span>💧</span>
                            <p>Water</p>
                            <span className={styles.badge}>Uncountable</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <button className={styles.completeButton} onClick={() => handleStepComplete(step.id)}>
                      Continue Learning
                    </button>
                  </div>
                ) : step.interactiveElement === 'noun-building-demo' ? (
                  <div className={styles.interactivePreview}>
                    <h4>🔨 Build Compound Nouns</h4>
                    <div className={styles.demoContent}>
                      <div className={styles.buildingDemo}>
                        <h5>Combine words to make compound nouns:</h5>
                        <div className={styles.wordCombiner}>
                          <div className={styles.wordPart}>Sun</div>
                          <span>+</span>
                          <div className={styles.wordPart}>Flower</div>
                          <span>=</span>
                          <div className={styles.compoundResult}>Sunflower</div>
                        </div>
                      </div>
                    </div>
                    <button className={styles.completeButton} onClick={() => handleStepComplete(step.id)}>
                      Continue Learning
                    </button>
                  </div>
                ) : step.interactiveElement === 'collective-nouns-demo' ? (
                  <div className={styles.interactivePreview}>
                    <h4>👥 Collective Nouns</h4>
                    <div className={styles.demoContent}>
                      <div className={styles.collectiveDemo}>
                        <h5>Match the group with its collective noun:</h5>
                        <div className={styles.collectivePairs}>
                          <div className={styles.collectivePair}>
                            <div className={styles.groupItem}>🦅🦅🦅</div>
                            <div className={styles.collectiveWord}>A flock of birds</div>
                          </div>
                          <div className={styles.collectivePair}>
                            <div className={styles.groupItem}>🐺🐺🐺</div>
                            <div className={styles.collectiveWord}>A pack of wolves</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <button className={styles.completeButton} onClick={() => handleStepComplete(step.id)}>
                      Continue Learning
                    </button>
                  </div>
                ) : step.interactiveElement === 'phrasal-verb-demo' ? (
                  <div className={styles.interactivePreview}>
                    <h4>🔀 Phrasal Verbs</h4>
                    <div className={styles.demoContent}>
                      {step.visualAid && (
                        <div className={styles.phrasalVisualAid}>
                          <VisualAidImage src={step.visualAid} alt={step.title} />
                        </div>
                      )}
                      <div className={styles.phrasalDemo}>
                        <h5>Combine verbs with prepositions:</h5>
                        <div className={styles.phrasalBuilder}>
                          <div className={styles.verbCard}>Turn</div>
                          <div className={styles.prepositionCard}>On</div>
                          <div className={styles.resultCard}>= Turn On (activate)</div>
                        </div>
                      </div>
                    </div>
                    <button className={styles.completeButton} onClick={() => handleStepComplete(step.id)}>
                      Continue Learning
                    </button>
                  </div>
                ) : step.interactiveElement === 'fruit-exploration-demo' ? (
                  <div className={styles.interactivePreview}>
                    <h4>🍎 Fruit Explorer</h4>
                    <div className={styles.demoContent}>
                      <div className={styles.fruitDemo}>
                        <h5>Click to explore fruits:</h5>
                        <div className={styles.fruitGrid}>
                          <div className={styles.fruitCard}>🍉 Watermelon</div>
                          <div className={styles.fruitCard}>🥭 Mango</div>
                          <div className={styles.fruitCard}>🍓 Strawberry</div>
                          <div className={styles.fruitCard}>🫐 Blueberry</div>
                        </div>
                      </div>
                    </div>
                    <button className={styles.completeButton} onClick={() => handleStepComplete(step.id)}>
                      Continue Learning
                    </button>
                  </div>
                ) : step.interactiveElement === 'truck-exploration-demo' ? (
                  <div className={styles.interactivePreview}>
                    <h4>🚛 Truck Explorer</h4>
                    <div className={styles.demoContent}>
                      <div className={styles.truckDemo}>
                        <h5>Learn about different trucks:</h5>
                        <div className={styles.truckGrid}>
                          <div className={styles.truckCard}>🚚 Dump Truck</div>
                          <div className={styles.truckCard}>🏗️ Excavator</div>
                          <div className={styles.truckCard}>⛽ Fuel Truck</div>
                          <div className={styles.truckCard}>🚧 Concrete Mixer</div>
                        </div>
                      </div>
                    </div>
                    <button className={styles.completeButton} onClick={() => handleStepComplete(step.id)}>
                      Continue Learning
                    </button>
                  </div>
                ) : step.interactiveElement === 'animal-habitat-demo' ? (
                  <div className={styles.interactivePreview}>
                    <h4>🌳 Animal Habitats</h4>
                    <div className={styles.demoContent}>
                      <div className={styles.habitatDemo}>
                        <h5>Match animals to their habitats:</h5>
                        <div className={styles.habitatGrid}>
                          <div className={styles.habitatCard}>
                            <div className={styles.animalIcon}>🐰</div>
                            <div className={styles.habitatName}>Forest</div>
                          </div>
                          <div className={styles.habitatCard}>
                            <div className={styles.animalIcon}>🦉</div>
                            <div className={styles.habitatName}>Forest</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <button className={styles.completeButton} onClick={() => handleStepComplete(step.id)}>
                      Continue Learning
                    </button>
                  </div>
                ) : step.interactiveElement ? (
                  <div className={styles.interactivePreview}>
                    <h4>Interactive Demo</h4>
                    <p>This interactive element will help you understand the concept better.</p>
                    <div className={styles.placeholderContent}>
                      <div className={styles.placeholderBox}>📚</div>
                      <div className={styles.placeholderBox}>🎯</div>
                      <div className={styles.placeholderBox}>✨</div>
                    </div>
                    <button 
                      className={styles.completeButton}
                      onClick={() => handleStepComplete(step.id)}
                    >
                      Continue Learning
                    </button>
                  </div>
                ) : null}
              </div>
            </div>
            {renderAutoAdvanceIndicator(step.id)}
          </div>
        );

      case 'visual':
        return (
          <div className={styles.visualStep}>
            <h3 className={styles.stepTitle}>{step.title}</h3>
            <div className={styles.visualContent}>
              {step.visualAid && (
                <VisualAidImage src={step.visualAid} alt={step.title} />
              )}
              <p className={styles.visualDescription}>{step.content}</p>
            </div>
            <button 
              className={styles.completeButton}
              onClick={() => handleStepComplete(step.id)}
            >
              Continue Learning
            </button>
            {renderAutoAdvanceIndicator(step.id)}
          </div>
        );

      default:
        return null;
    }
  };

  const getAgeGroupStyles = () => {
    switch (ageGroup) {
      case 'infant-toddler':
        return styles.infantToddlerLesson;
      case 'early-childhood':
        return styles.earlyChildhoodLesson;
      case 'pre-teen':
        return styles.preTeenLesson;
      case 'teen-adult':
        return styles.teenAdultLesson;
      default:
        return styles.defaultLesson;
    }
  };

  if (isCompleted) {
    return (
      <div className={`${styles.lessonContainer} ${getAgeGroupStyles()}`}>
        <div className={styles.completionContainer}>
          <div className={styles.completionIcon}>🎉</div>
          <h2 className={styles.completionTitle}>Lesson Complete!</h2>
          <p className={styles.completionMessage}>
            Great job! You've learned about {title.toLowerCase()}. 
            You're ready to test your knowledge with some questions.
          </p>
          <button 
            className={styles.continueButton}
            onClick={onComplete}
          >
            Continue to Quiz
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`${styles.lessonContainer} ${getAgeGroupStyles()}`}>
      <div className={styles.lessonHeader}>
        <h2 className={styles.lessonTitle}>{title}</h2>
        <p className={styles.lessonDescription}>{description}</p>
        <div className={styles.progressBar}>
          <div 
            className={styles.progressFill}
            style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          />
        </div>
        <div className={styles.stepIndicator}>
          Step {currentStep + 1} of {steps.length}
        </div>
      </div>

      <div className={styles.lessonContent}>
        {renderStepContent(steps[currentStep])}
      </div>

      <div className={styles.lessonNavigation}>
        <button 
          type="button"
          className={styles.navButton}
          onClick={prevStep}
          disabled={currentStep === 0}
        >
          ← Previous
        </button>
        
        <div className={styles.stepDots}>
          {steps.map((_, index) => (
            <div 
              key={index}
              className={`${styles.stepDot} ${index === currentStep ? styles.activeDot : ''} ${userProgress[steps[index].id] ? styles.completedDot : ''}`}
              onClick={() => {
                if (index !== currentStep) {
                  clearAutoAdvanceTimer();
                  setCurrentStep(index);
                  try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch {}
                }
              }}
              style={{ cursor: index !== currentStep ? 'pointer' : 'default' }}
              aria-label={`Go to step ${index + 1}`}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if ((e.key === 'Enter' || e.key === ' ') && index !== currentStep) {
                  e.preventDefault();
                  clearAutoAdvanceTimer();
                  setCurrentStep(index);
                  try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch {}
                }
              }}
            />
          ))}
        </div>

        <button 
          type="button"
          className={styles.navButton}
          onClick={nextStep}
        >
          {currentStep === steps.length - 1 ? 'Complete Lesson' : 'Next →'}
        </button>
      </div>
    </div>
  );
};

interface MoodQuestion {
  name: string;
  color: string;
  prompt: string;
  options: string[];
  answer: string;
  feedback: {
    correct: string;
    incorrect: string;
  };
}

const colorMoodQuestions: MoodQuestion[] = [
  {
    name: 'Blue',
    color: '#3B82F6',
    prompt: 'Which feeling does the color blue usually create in artwork?',
    options: ['Calm and peaceful', 'Hot and energetic', 'Hungry and excited'],
    answer: 'Calm and peaceful',
    feedback: {
      correct: 'Exactly! Blue reminds us of skies and oceans, which feel calm and peaceful.',
      incorrect: 'Think about the sky and the ocean—how do they usually make you feel?'
    }
  },
  {
    name: 'Red',
    color: '#EF4444',
    prompt: 'What mood do artists use red to create?',
    options: ['Relaxed and sleepy', 'Energetic and bold', 'Cold and distant'],
    answer: 'Energetic and bold',
    feedback: {
      correct: 'Yes! Red is full of energy and grabs attention right away.',
      incorrect: 'Imagine a bright red stop sign or superhero cape—what mood do they give off?'
    }
  },
  {
    name: 'Green',
    color: '#22C55E',
    prompt: 'Green is great for showing which type of feeling?',
    options: ['Mystery and magic', 'Growth and balance', 'Fear and danger'],
    answer: 'Growth and balance',
    feedback: {
      correct: 'Right! Green reminds us of forests and nature, which feel balanced and growing.',
      incorrect: 'Green makes us think of plants, forests, and fresh spaces—what mood comes from those?'
    }
  }
];

const ColorMoodQuiz: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'correct' | 'incorrect'>('idle');

  const currentQuestion = colorMoodQuestions[currentIndex];
  const isLastQuestion = currentIndex === colorMoodQuestions.length - 1;
  const feedbackMessage =
    status === 'correct'
      ? currentQuestion.feedback.correct
      : status === 'incorrect'
        ? currentQuestion.feedback.incorrect
        : 'Choose the feeling that matches this color best.';

  const handleOptionClick = (option: string) => {
    setSelectedOption(option);
    if (option === currentQuestion.answer) {
      setStatus('correct');
    } else {
      setStatus('incorrect');
    }
  };

  const handleNext = () => {
    if (status !== 'correct') {
      return;
    }
    if (isLastQuestion) {
      onComplete();
      return;
    }
    setCurrentIndex(prev => prev + 1);
    setSelectedOption(null);
    setStatus('idle');
  };

  return (
    <div className={styles.colorMoodQuiz}>
      <div className={styles.colorMoodCard}>
        <div
          className={styles.colorMoodSwatch}
          style={{ background: currentQuestion.color }}
          aria-hidden="true"
        />
        <div className={styles.colorMoodPromptBox}>
          <h4 className={styles.colorMoodTitle}>{currentQuestion.name}</h4>
          <p className={styles.colorMoodPrompt}>{currentQuestion.prompt}</p>
        </div>
      </div>

      <div className={styles.quizOptionGrid} role="group" aria-label="Color mood options">
        {currentQuestion.options.map(option => {
          const isSelected = selectedOption === option;
          const optionClass = [
            styles.quizOptionButton,
            isSelected ? styles.quizOptionButtonSelected : '',
            status === 'correct' && isSelected ? styles.quizOptionButtonCorrect : '',
            status === 'incorrect' && isSelected ? styles.quizOptionButtonIncorrect : ''
          ].filter(Boolean).join(' ');
          return (
            <button
              key={option}
              type="button"
              className={optionClass}
              onClick={() => handleOptionClick(option)}
            >
              {option}
            </button>
          );
        })}
      </div>

  <div className={styles.quizFeedback} role="status">
        {feedbackMessage}
      </div>

      <button
        type="button"
        className={styles.quizContinueButton}
        onClick={handleNext}
        disabled={status !== 'correct'}
      >
        {isLastQuestion ? 'Finish Quiz' : 'Next Question'}
      </button>
    </div>
  );
};

// Game Loop Demo Component
const GameLoopDemo: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [currentPhase, setCurrentPhase] = useState<'input' | 'update' | 'render' | 'idle'>('idle');
  const [frameCount, setFrameCount] = useState(0);
  const [fps, setFps] = useState(0);
  const [deltaTime, setDeltaTime] = useState(0);
  const [phaseTimes, setPhaseTimes] = useState({ input: 0, update: 0, render: 0 });
  const animationRef = useRef<number>();
  const lastTimeRef = useRef<number>(0);
  const frameTimeRef = useRef<number>(16.67); // 60 FPS

  const phases = [
    { id: 'input', name: 'INPUT', icon: '⌨️', description: 'Capture player actions', duration: 2, color: '#007bff' },
    { id: 'update', name: 'UPDATE', icon: '⚙️', description: 'Process game logic', duration: 8, color: '#28a745' },
    { id: 'render', name: 'RENDER', icon: '🎨', description: 'Draw everything', duration: 6, color: '#ffc107' }
  ];

  const startLoop = () => {
    debugLog('Starting game loop simulation...');
    setIsRunning(true);
    setIsPaused(false);
    setFrameCount(0);
    setCurrentPhase('idle');
    lastTimeRef.current = performance.now();
    animate();
  };

  const pauseLoop = () => {
    setIsPaused(!isPaused);
  };

  const resetLoop = () => {
    setIsRunning(false);
    setIsPaused(false);
    setCurrentPhase('idle');
    setFrameCount(0);
    setFps(0);
    setDeltaTime(0);
    setPhaseTimes({ input: 0, update: 0, render: 0 });
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
  };

  const animate = () => {
    if (!isRunning || isPaused) return;

    const currentTime = performance.now();
    const delta = currentTime - lastTimeRef.current;
    
    if (delta >= frameTimeRef.current) {
      // Simulate the game loop phases
      simulateGameLoop();
      lastTimeRef.current = currentTime;
      setDeltaTime(delta);
      setFps(Math.round(1000 / delta));
      debugLog(`Game loop frame: ${frameCount + 1}, FPS: ${Math.round(1000 / delta)}, Phase: ${currentPhase}`);
    }
    
    animationRef.current = requestAnimationFrame(animate);
  };

  const simulateGameLoop = () => {
    setFrameCount(prev => prev + 1);
    
    // Simulate input phase
    setCurrentPhase('input');
    setPhaseTimes(prev => ({ ...prev, input: 2 }));
    
    // Use shorter timeouts for more responsive animation
    setTimeout(() => {
      // Simulate update phase
      setCurrentPhase('update');
      setPhaseTimes(prev => ({ ...prev, update: 8 }));
      
      setTimeout(() => {
        // Simulate render phase
        setCurrentPhase('render');
        setPhaseTimes(prev => ({ ...prev, render: 6 }));
        
        setTimeout(() => {
          setCurrentPhase('idle');
        }, 50); // Brief pause between cycles
      }, 80);
    }, 20);
  };

  useEffect(() => {
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  // Handle pause/resume
  useEffect(() => {
    if (isRunning && !isPaused) {
      if (!animationRef.current) {
        animate();
      }
    } else if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = undefined;
    }
  }, [isRunning, isPaused]);

  return (
    <div className={styles.interactivePreview}>
      <h4>Live Game Loop Simulator</h4>
      <div className={styles.demoContent}>
        <div className={styles.gameLoopDemo}>
          <h5>Interactive Game Loop Demonstration:</h5>
          <div className={styles.gameLoopVisualization}>
            {phases.map((phase) => (
              <div 
                key={phase.id} 
                className={`${styles.gameLoopPhase} ${currentPhase === phase.id ? styles.activePhase : ''}`}
              >
                <div className={styles.phaseIcon}>{phase.icon}</div>
                <h6>{phase.name}</h6>
                <p>{phase.description}</p>
                <div className={styles.phaseProgress}>
                  <div 
                    className={styles.progressBar} 
                    style={{
                      width: currentPhase === phase.id ? '100%' : (currentPhase === 'idle' ? '0%' : '20%'),
                      backgroundColor: phase.color,
                      transition: currentPhase === phase.id ? 'width 0.1s ease-in-out' : 'width 0.3s ease-out'
                    }}
                  ></div>
                </div>
                <span>{phaseTimes[phase.id as keyof typeof phaseTimes]}ms</span>
              </div>
            ))}
          </div>
          
          <div className={styles.frameRateDisplay}>
            <h6>Frame Rate: <span>{fps} FPS</span></h6>
            <p>Total Frame Time: {deltaTime.toFixed(2)}ms</p>
            <p>Frame Count: {frameCount}</p>
            <p>Status: {isRunning ? (isPaused ? 'PAUSED' : 'RUNNING') : 'STOPPED'}</p>
            <p>Current Phase: {currentPhase.toUpperCase()}</p>
          </div>
          
          <div className={styles.gameLoopControls}>
            <button 
              className={styles.playButton}
              onClick={startLoop}
              disabled={isRunning && !isPaused}
            >
              {isRunning && !isPaused ? '🔄 Running' : '▶️ Start Loop'}
            </button>
            <button 
              className={styles.pauseButton}
              onClick={pauseLoop}
              disabled={!isRunning}
            >
              {isPaused ? '▶️ Resume' : '⏸️ Pause'}
            </button>
            <button 
              className={styles.resetButton}
              onClick={resetLoop}
            >
              🔄 Reset
            </button>
          </div>
          
          <div className={styles.gameLoopCode}>
            <h6>Live Code Example:</h6>
            <pre>
{`function gameLoop(currentTime) {
  const deltaTime = currentTime - lastTime;
  
  if (deltaTime >= frameTime) {
    handleInput();    // ${phaseTimes.input}ms
    update(deltaTime); // ${phaseTimes.update}ms  
    render();         // ${phaseTimes.render}ms
    lastTime = currentTime;
  }
  
  requestAnimationFrame(gameLoop);
}`}
            </pre>
          </div>
          
          <div className={styles.gameLoopStats}>
            <h6>Performance Statistics:</h6>
            <div className={styles.statsGrid}>
              <div className={styles.statItem}>
                <span className={styles.statLabel}>Current Phase:</span>
                <span className={styles.statValue}>{currentPhase.toUpperCase()}</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statLabel}>Total Frames:</span>
                <span className={styles.statValue}>{frameCount}</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statLabel}>Frame Time:</span>
                <span className={styles.statValue}>{deltaTime.toFixed(2)}ms</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statLabel}>Target FPS:</span>
                <span className={styles.statValue}>60 FPS</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <button 
        className={styles.completeButton}
        onClick={onComplete}
      >
        Continue Learning
      </button>
    </div>
  );
};

// Basic Game Loop Demo Component
const BasicGameLoopDemo: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [isRunning, setIsRunning] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 100 });
  const [speed] = useState(2);
  const animationRef = useRef<number>();

  const startGame = () => {
    setIsRunning(true);
    setPosition({ x: 0, y: 100 });
    animate();
  };

  const stopGame = () => {
    setIsRunning(false);
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
  };

  const animate = useCallback(() => {
    if (!isRunning) return;

    setPosition(prev => {
      let newX = prev.x + speed;
      if (newX > 800) newX = 0;
      return { x: newX, y: prev.y };
    });

    animationRef.current = requestAnimationFrame(animate);
  }, [isRunning, speed]);

  useEffect(() => {
    if (isRunning) {
      animationRef.current = requestAnimationFrame(animate);
    } else {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    }
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isRunning, animate]);

  return (
    <div className={styles.interactivePreview}>
      <h4>🎮 Basic Game Loop Simulator</h4>
      <div className={styles.demoContent}>
        <div className={styles.gameCanvas}>
          <div 
            className={styles.gameObject}
            style={{
              left: `${position.x}px`,
              top: `${position.y}px`,
              backgroundColor: '#007bff',
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              position: 'absolute',
              transition: isRunning ? 'none' : 'all 0.3s ease'
            }}
          />
          <div className={styles.gameInfo}>
            <p><strong>Position:</strong> ({position.x.toFixed(1)}, {position.y})</p>
            <p><strong>Speed:</strong> {speed} pixels per frame</p>
            <p><strong>Status:</strong> {isRunning ? '🔄 Running' : '⏸️ Stopped'}</p>
          </div>
          <div className={styles.gameControls}>
            <button 
              className={styles.playButton}
              onClick={isRunning ? stopGame : startGame}
            >
              {isRunning ? '⏸️ Stop' : '▶️ Start'}
            </button>
          </div>
        </div>
        <div className={styles.codeExample}>
          <h6>Live Code:</h6>
          <pre>
{`class SimpleGame {
  constructor() {
    this.x = 0;
    this.y = 100;
    this.speed = 2;
  }
  
  gameLoop() {
    this.update();
    this.render();
    requestAnimationFrame(() => this.gameLoop());
  }
  
  update() {
    this.x += this.speed;
    if (this.x > 800) this.x = 0;
  }
}`}
          </pre>
        </div>
      </div>
      <button 
        className={styles.completeButton}
        onClick={onComplete}
      >
        Continue Learning
      </button>
    </div>
  );
};

// Delta Time Demo Component
const DeltaTimeDemo: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [isRunning, setIsRunning] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 100 });
  const [speed] = useState(100); // pixels per second
  const [fps, setFps] = useState(0);
  const [deltaTime, setDeltaTime] = useState(0);
  const animationRef = useRef<number>();
  const lastTimeRef = useRef<number>(0);

  const startGame = () => {
    setIsRunning(true);
    setPosition({ x: 0, y: 100 });
    lastTimeRef.current = performance.now();
    requestAnimationFrame(animate);
  };

  const stopGame = () => {
    setIsRunning(false);
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
  };

  const animate = useCallback((currentTime: number) => {
    if (!isRunning) return;

    const delta = (currentTime - lastTimeRef.current) / 1000; // Convert to seconds
    lastTimeRef.current = currentTime;
    setDeltaTime(delta);
    setFps(Math.round(1 / delta));

    setPosition(prev => {
      let newX = prev.x + (speed * delta);
      if (newX > 800) newX = 0;
      return { x: newX, y: prev.y };
    });

    animationRef.current = requestAnimationFrame(animate);
  }, [isRunning, speed]);

  useEffect(() => {
    if (isRunning) {
      animationRef.current = requestAnimationFrame(animate);
    } else {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    }
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isRunning, animate]);

  return (
    <div className={styles.interactivePreview}>
      <h4>⏱️ Delta Time Magic</h4>
      <div className={styles.demoContent}>
        <div className={styles.gameCanvas}>
          <div 
            className={styles.gameObject}
            style={{
              left: `${position.x}px`,
              top: `${position.y}px`,
              backgroundColor: '#28a745',
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              position: 'absolute',
              transition: isRunning ? 'none' : 'all 0.3s ease'
            }}
          />
          <div className={styles.gameInfo}>
            <p><strong>Position:</strong> ({position.x.toFixed(1)}, {position.y})</p>
            <p><strong>Speed:</strong> {speed} pixels per second</p>
            <p><strong>Delta Time:</strong> {(deltaTime * 1000).toFixed(2)}ms</p>
            <p><strong>FPS:</strong> {fps}</p>
            <p><strong>Status:</strong> {isRunning ? '🔄 Running' : '⏸️ Stopped'}</p>
          </div>
          <div className={styles.gameControls}>
            <button 
              className={styles.playButton}
              onClick={isRunning ? stopGame : startGame}
            >
              {isRunning ? '⏸️ Stop' : '▶️ Start'}
            </button>
          </div>
        </div>
        <div className={styles.codeExample}>
          <h6>Frame-Rate Independent Code:</h6>
          <pre>
{`class DeltaTimeGame {
  constructor() {
    this.x = 0;
    this.y = 100;
    this.speed = 100; // pixels per second
    this.lastTime = 0;
  }
  
  gameLoop(currentTime) {
    const deltaTime = (currentTime - this.lastTime) / 1000;
    this.lastTime = currentTime;
    
    this.update(deltaTime);
    this.render();
    requestAnimationFrame((time) => this.gameLoop(time));
  }
  
  update(deltaTime) {
    this.x += this.speed * deltaTime;
    if (this.x > 800) this.x = 0;
  }
}`}
          </pre>
        </div>
      </div>
      <button 
        className={styles.completeButton}
        onClick={onComplete}
      >
        Continue Learning
      </button>
    </div>
  );
};

// Performance Monitoring Demo Component
const PerformanceMonitoringDemo: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [isRunning, setIsRunning] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 100 });
  const [speed] = useState(100);
  const [fps, setFps] = useState(0);
  const [frameCount, setFrameCount] = useState(0);
  const [deltaTime, setDeltaTime] = useState(0);
  const animationRef = useRef<number>();
  const lastTimeRef = useRef<number>(0);
  const fpsUpdateTimeRef = useRef<number>(0);

  const startGame = () => {
    setIsRunning(true);
    setPosition({ x: 0, y: 100 });
    setFrameCount(0);
    lastTimeRef.current = performance.now();
    fpsUpdateTimeRef.current = lastTimeRef.current;
    requestAnimationFrame(animate);
  };

  const stopGame = () => {
    setIsRunning(false);
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
  };

  const animate = useCallback((currentTime: number) => {
    if (!isRunning) return;

    const delta = (currentTime - lastTimeRef.current) / 1000;
    lastTimeRef.current = currentTime;
    setDeltaTime(delta);
    setFrameCount(prev => prev + 1);

    // Update FPS every second
    if (currentTime - fpsUpdateTimeRef.current >= 1000) {
      setFps(frameCount);
      setFrameCount(0);
      fpsUpdateTimeRef.current = currentTime;
    }

    setPosition(prev => {
      let newX = prev.x + (speed * delta);
      if (newX > 800) newX = 0;
      return { x: newX, y: prev.y };
    });

    animationRef.current = requestAnimationFrame(animate);
  }, [isRunning, speed, frameCount]);

  useEffect(() => {
    if (isRunning) {
      animationRef.current = requestAnimationFrame(animate);
    } else {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    }
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isRunning, animate]);

  return (
    <div className={styles.interactivePreview}>
      <h4>📊 Performance Monitoring</h4>
      <div className={styles.demoContent}>
        <div className={styles.gameCanvas}>
          <div 
            className={styles.gameObject}
            style={{
              left: `${position.x}px`,
              top: `${position.y}px`,
              backgroundColor: '#ffc107',
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              position: 'absolute',
              transition: isRunning ? 'none' : 'all 0.3s ease'
            }}
          />
          <div className={styles.performanceStats}>
            <div className={styles.statCard}>
              <h6>FPS</h6>
              <span className={styles.statValue}>{fps}</span>
            </div>
            <div className={styles.statCard}>
              <h6>Frame Time</h6>
              <span className={styles.statValue}>{(deltaTime * 1000).toFixed(1)}ms</span>
            </div>
            <div className={styles.statCard}>
              <h6>Total Frames</h6>
              <span className={styles.statValue}>{frameCount}</span>
            </div>
          </div>
          <div className={styles.gameControls}>
            <button 
              className={styles.playButton}
              onClick={isRunning ? stopGame : startGame}
            >
              {isRunning ? '⏸️ Stop' : '▶️ Start'}
            </button>
          </div>
        </div>
        <div className={styles.codeExample}>
          <h6>Performance Monitoring Code:</h6>
          <pre>
{`class PerformanceGame {
  constructor() {
    this.x = 0;
    this.y = 100;
    this.speed = 100;
    this.lastTime = 0;
    this.frameCount = 0;
    this.fps = 0;
    this.fpsUpdateTime = 0;
  }
  
  gameLoop(currentTime) {
    const deltaTime = (currentTime - this.lastTime) / 1000;
    this.lastTime = currentTime;
    
    this.update(deltaTime);
    this.updateFPS(currentTime);
    this.render();
    requestAnimationFrame((time) => this.gameLoop(time));
  }
  
  updateFPS(currentTime) {
    this.frameCount++;
    if (currentTime - this.fpsUpdateTime >= 1000) {
      this.fps = this.frameCount;
      this.frameCount = 0;
      this.fpsUpdateTime = currentTime;
    }
  }
}`}
          </pre>
        </div>
      </div>
      <button 
        className={styles.completeButton}
        onClick={onComplete}
      >
        Continue Learning
      </button>
    </div>
  );
};

// Advanced Physics Demo Component
const AdvancedPhysicsDemo: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [isRunning, setIsRunning] = useState(false);
  const [position, setPosition] = useState({ x: 50, y: 50 });
  const [velocity, setVelocity] = useState({ x: 80, y: 0 });
  const [gravity] = useState(300);
  const [fps, setFps] = useState(0);
  const [frameCount, setFrameCount] = useState(0);
  const animationRef = useRef<number>();
  const lastTimeRef = useRef<number>(0);
  const accumulatorRef = useRef<number>(0);
  const positionRef = useRef({ x: 50, y: 50 });
  const velocityRef = useRef({ x: 80, y: 0 });
  const fixedTimeStep = 1/60; // 60 Hz physics

  const startGame = () => {
    setIsRunning(true);
    positionRef.current = { x: 50, y: 50 };
    velocityRef.current = { x: 80, y: 0 };
    setPosition({ x: 50, y: 50 });
    setVelocity({ x: 80, y: 0 });
    setFrameCount(0);
    lastTimeRef.current = performance.now() / 1000;
    accumulatorRef.current = 0;
    animate();
  };

  const stopGame = () => {
    setIsRunning(false);
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
  };

  const animate = useCallback(() => {
    if (!isRunning) return;

    const currentTime = performance.now() / 1000;
    let deltaTime = currentTime - lastTimeRef.current;
    lastTimeRef.current = currentTime;

    // Prevent spiral of death
    if (deltaTime > 0.25) deltaTime = 0.25;

    accumulatorRef.current += deltaTime;
    setFrameCount(prev => prev + 1);

    // Fixed time step for physics
    while (accumulatorRef.current >= fixedTimeStep) {
      // Apply gravity to velocity
      velocityRef.current.y += gravity * fixedTimeStep;
      
      // Update position based on velocity
      positionRef.current.x += velocityRef.current.x * fixedTimeStep;
      positionRef.current.y += velocityRef.current.y * fixedTimeStep;
      
      // Ground collision
      if (positionRef.current.y > 170) {
        positionRef.current.y = 170;
        velocityRef.current.y = -velocityRef.current.y * 0.8; // Bounce
      }
      
      // Reset if off screen (canvas is about 800px wide)
      if (positionRef.current.x > 750) {
        positionRef.current.x = 50;
        positionRef.current.y = 50;
        velocityRef.current.x = 80;
        velocityRef.current.y = 0;
      }
      
      // Update state for display
      setPosition({ ...positionRef.current });
      setVelocity({ ...velocityRef.current });

      accumulatorRef.current -= fixedTimeStep;
    }

    // Update FPS
    if (frameCount % 60 === 0) {
      setFps(Math.round(1 / deltaTime));
    }

    animationRef.current = requestAnimationFrame(animate);
  }, [isRunning, gravity, fixedTimeStep, frameCount]);

  useEffect(() => {
    if (isRunning) {
      animationRef.current = requestAnimationFrame(animate);
    } else {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    }
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isRunning, animate]);

  return (
    <div className={styles.interactivePreview}>
      <h4>🚀 Advanced Physics Loop</h4>
      <div className={styles.demoContent}>
        <div className={styles.gameCanvas}>
          <div 
            className={styles.gameObject}
            style={{
              left: `${position.x}px`,
              top: `${position.y}px`,
              backgroundColor: '#dc3545',
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              position: 'absolute',
              transition: isRunning ? 'none' : 'all 0.3s ease'
            }}
          />
          <div className={styles.ground} style={{
            position: 'absolute',
            bottom: '30px',
            left: '0',
            right: '0',
            height: '2px',
            backgroundColor: '#333'
          }} />
          <div className={styles.physicsStats}>
            <div className={styles.statCard}>
              <h6>Position</h6>
              <span className={styles.statValue}>({position.x.toFixed(1)}, {position.y.toFixed(1)})</span>
            </div>
            <div className={styles.statCard}>
              <h6>Velocity</h6>
              <span className={styles.statValue}>({velocity.x.toFixed(1)}, {velocity.y.toFixed(1)})</span>
            </div>
            <div className={styles.statCard}>
              <h6>FPS</h6>
              <span className={styles.statValue}>{fps}</span>
            </div>
          </div>
          <div className={styles.gameControls}>
            <button 
              className={styles.playButton}
              onClick={isRunning ? stopGame : startGame}
            >
              {isRunning ? '⏸️ Stop' : '▶️ Start'}
            </button>
          </div>
        </div>
        <div className={styles.codeExample}>
          <h6>Fixed Time Step Physics:</h6>
          <pre>
{`class AdvancedGame {
  constructor() {
    this.x = 50;
    this.y = 50;
    this.velocityX = 80;
    this.velocityY = 0;
    this.gravity = 300;
    this.accumulator = 0;
    this.fixedTimeStep = 1/60; // 60 Hz physics
  }
  
  gameLoop() {
    const currentTime = performance.now() / 1000;
    let deltaTime = currentTime - this.lastTime;
    this.lastTime = currentTime;
    
    this.accumulator += deltaTime;
    
    // Fixed time step for physics
    while (this.accumulator >= this.fixedTimeStep) {
      this.fixedUpdate();
      this.accumulator -= this.fixedTimeStep;
    }
    
    this.render();
    requestAnimationFrame(() => this.gameLoop());
  }
  
  fixedUpdate() {
    this.velocityY += this.gravity * this.fixedTimeStep;
    this.x += this.velocityX * this.fixedTimeStep;
    this.y += this.velocityY * this.fixedTimeStep;
    
    // Ground collision
    if (this.y > 170) {
      this.y = 170;
      this.velocityY = -this.velocityY * 0.8;
    }
    
    // Reset if off screen
    if (this.x > 750) {
      this.x = 50;
      this.y = 50;
      this.velocityX = 80;
      this.velocityY = 0;
    }
  }
}`}
          </pre>
        </div>
      </div>
      <button 
        className={styles.completeButton}
        onClick={onComplete}
      >
        Continue Learning
      </button>
    </div>
  );
};

// Compound Interest Demo Component
const CompoundInterestDemo: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [isRunning, setIsRunning] = useState(false);
  const [currentYear, setCurrentYear] = useState(0);
  const [totalInvested, setTotalInvested] = useState(0);
  const [totalValue, setTotalValue] = useState(0);
  const [monthlyAmount, setMonthlyAmount] = useState(200);
  const [annualReturn, setAnnualReturn] = useState(8);
  const animationRef = useRef<number>();

  const startDemo = () => {
    setIsRunning(true);
    setCurrentYear(0);
    setTotalInvested(0);
    setTotalValue(0);
    animate();
  };

  const stopDemo = () => {
    setIsRunning(false);
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
  };

  const animate = useCallback(() => {
    if (!isRunning) return;

    if (currentYear < 40) {
      const newYear = currentYear + 1;
      const newInvested = newYear * 12 * monthlyAmount;
      const newValue = newInvested * Math.pow(1 + annualReturn / 100, newYear);
      
      setCurrentYear(newYear);
      setTotalInvested(newInvested);
      setTotalValue(newValue);
      
      animationRef.current = requestAnimationFrame(animate);
    } else {
      setIsRunning(false);
    }
  }, [isRunning, currentYear, monthlyAmount, annualReturn]);

  useEffect(() => {
    if (isRunning) {
      animationRef.current = requestAnimationFrame(animate);
    } else {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    }
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isRunning, animate]);

  return (
    <div className={styles.interactivePreview}>
      <h4>💰 Compound Interest Magic</h4>
      <div className={styles.demoContent}>
        <div className={styles.gameCanvas}>
          <div className={styles.gameInfo}>
            <p><strong>Year:</strong> {currentYear}</p>
            <p><strong>Monthly Investment:</strong> ${monthlyAmount}</p>
            <p><strong>Annual Return:</strong> {annualReturn}%</p>
            <p><strong>Total Invested:</strong> ${totalInvested.toLocaleString()}</p>
            <p><strong>Total Value:</strong> ${totalValue.toLocaleString()}</p>
            <p><strong>Growth:</strong> ${(totalValue - totalInvested).toLocaleString()}</p>
          </div>
          <div className={styles.gameControls}>
            <button 
              className={styles.playButton}
              onClick={isRunning ? stopDemo : startDemo}
            >
              {isRunning ? '⏸️ Pause' : '▶️ Start Magic'}
            </button>
          </div>
        </div>
        <div className={styles.codeExample}>
          <h6>Compound Interest Formula:</h6>
          <pre>
{`// Compound Interest Calculation
const monthlyInvestment = ${monthlyAmount};
const annualReturn = ${annualReturn} / 100;
const years = ${currentYear};

let totalInvested = 0;
let totalValue = 0;

for (let year = 1; year <= years; year++) {
  totalInvested += monthlyInvestment * 12;
  totalValue = totalInvested * Math.pow(1 + annualReturn, year);
}

console.log(\`After \${years} years:\`);
console.log(\`Total Invested: $\${totalInvested.toLocaleString()}\`);
console.log(\`Total Value: $\${totalValue.toLocaleString()}\`);
console.log(\`Growth: $\${(totalValue - totalInvested).toLocaleString()}\`);
}`}
          </pre>
        </div>
      </div>
      <button 
        className={styles.completeButton}
        onClick={onComplete}
      >
        Continue Learning
      </button>
    </div>
  );
};

// Time Value Demo Component
const TimeValueDemo: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [isRunning, setIsRunning] = useState(false);
  const [scenario, setScenario] = useState<'early' | 'late'>('early');
  const [earlyValue, setEarlyValue] = useState(0);
  const [lateValue, setLateValue] = useState(0);
  const [difference, setDifference] = useState(0);
  const animationRef = useRef<number>();

  const startDemo = () => {
    setIsRunning(true);
    setEarlyValue(0);
    setLateValue(0);
    setDifference(0);
    animate();
  };

  const stopDemo = () => {
    setIsRunning(false);
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
  };

  const animate = useCallback(() => {
    if (!isRunning) return;

    // Simulate both scenarios
    const earlyYears = Math.min(40, Math.floor(Date.now() / 1000) % 40);
    const lateYears = Math.max(0, earlyYears - 10);
    
    const earlyInvested = earlyYears * 12 * 200;
    const lateInvested = lateYears * 12 * 400;
    
    const earlyVal = earlyInvested * Math.pow(1.08, earlyYears);
    const lateVal = lateInvested * Math.pow(1.08, lateYears);
    
    setEarlyValue(earlyVal);
    setLateValue(lateVal);
    setDifference(earlyVal - lateVal);
    
    animationRef.current = requestAnimationFrame(animate);
  }, [isRunning]);

  useEffect(() => {
    if (isRunning) {
      animationRef.current = requestAnimationFrame(animate);
    } else {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    }
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isRunning, animate]);

  return (
    <div className={styles.interactivePreview}>
      <h4>⏰ Time Value of Money</h4>
      <div className={styles.demoContent}>
        <div className={styles.gameCanvas}>
          <div className={styles.gameInfo}>
            <p><strong>Early Starter (25):</strong> ${earlyValue.toLocaleString()}</p>
            <p><strong>Late Starter (35):</strong> ${lateValue.toLocaleString()}</p>
            <p><strong>Difference:</strong> ${difference.toLocaleString()}</p>
            <p><strong>Key Insight:</strong> Starting 10 years earlier = ${difference.toLocaleString()} more!</p>
          </div>
          <div className={styles.gameControls}>
            <button 
              className={styles.playButton}
              onClick={isRunning ? stopDemo : startDemo}
            >
              {isRunning ? '⏸️ Pause' : '▶️ Compare Scenarios'}
            </button>
          </div>
        </div>
        <div className={styles.codeExample}>
          <h6>Time Value Comparison:</h6>
          <pre>
{`// Early vs Late Starter Comparison
const earlyStarter = {
  startAge: 25,
  monthlyInvestment: 200,
  years: 40,
  totalInvested: 96000,
  finalValue: 1200000
};

const lateStarter = {
  startAge: 35,
  monthlyInvestment: 400, // Double to catch up
  years: 30,
  totalInvested: 144000,
  finalValue: 600000
};

const difference = earlyStarter.finalValue - lateStarter.finalValue;
console.log(\`Starting early = $\${difference.toLocaleString()} more!\`);
}`}
          </pre>
        </div>
      </div>
      <button 
        className={styles.completeButton}
        onClick={onComplete}
      >
        Continue Learning
      </button>
    </div>
  );
};

// Retirement Accounts Demo Component
const RetirementAccountsDemo: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [selectedAccount, setSelectedAccount] = useState<string>('');
  const [accountInfo, setAccountInfo] = useState<any>(null);

  const accounts = {
    '401k': {
      name: '401(k)',
      contributionLimit: '$23,000 (2024)',
      taxTreatment: 'Pre-tax contributions',
      employerMatch: 'Yes, up to employer limit',
      withdrawalAge: '59.5',
      bestFor: 'Full-time employees'
    },
    'rothIRA': {
      name: 'Roth IRA',
      contributionLimit: '$7,000 (2024)',
      taxTreatment: 'After-tax contributions',
      employerMatch: 'No',
      withdrawalAge: 'Contributions anytime, earnings at 59.5',
      bestFor: 'Young investors, low tax bracket'
    },
    'traditionalIRA': {
      name: 'Traditional IRA',
      contributionLimit: '$7,000 (2024)',
      taxTreatment: 'Pre-tax contributions',
      employerMatch: 'No',
      withdrawalAge: '59.5',
      bestFor: 'High tax bracket, self-employed'
    },
    'hsa': {
      name: 'HSA',
      contributionLimit: '$4,300 (2024)',
      taxTreatment: 'Triple tax advantage',
      employerMatch: 'Sometimes',
      withdrawalAge: 'Any age for medical expenses',
      bestFor: 'High-deductible health plan holders'
    }
  };

  const handleAccountSelect = (accountType: string) => {
    setSelectedAccount(accountType);
    setAccountInfo(accounts[accountType as keyof typeof accounts]);
  };

  return (
    <div className={styles.interactivePreview}>
      <h4>🏦 Retirement Account Types</h4>
      <div className={styles.demoContent}>
        <div className={styles.gameCanvas}>
          <div className={styles.gameInfo}>
            <h6>Choose an Account Type:</h6>
            <div className={styles.accountButtons}>
              {Object.entries(accounts).map(([key, account]) => (
                <button
                  key={key}
                  className={`${styles.accountButton} ${selectedAccount === key ? styles.selected : ''}`}
                  onClick={() => handleAccountSelect(key)}
                >
                  {account.name}
                </button>
              ))}
            </div>
            {accountInfo && (
              <div className={styles.accountDetails}>
                <h6>{accountInfo.name} Details:</h6>
                <p><strong>Contribution Limit:</strong> {accountInfo.contributionLimit}</p>
                <p><strong>Tax Treatment:</strong> {accountInfo.taxTreatment}</p>
                <p><strong>Employer Match:</strong> {accountInfo.employerMatch}</p>
                <p><strong>Withdrawal Age:</strong> {accountInfo.withdrawalAge}</p>
                <p><strong>Best For:</strong> {accountInfo.bestFor}</p>
              </div>
            )}
          </div>
        </div>
        <div className={styles.codeExample}>
          <h6>Account Selection Logic:</h6>
          <pre>
{`// Retirement Account Selection
function selectRetirementAccount(age, income, employerMatch) {
  if (employerMatch) {
    return "401(k) - Get free money first!";
  } else if (age < 30 && income < 50000) {
    return "Roth IRA - Tax-free growth";
  } else if (income > 75000) {
    return "Traditional IRA - Tax deduction";
  } else if (hasHighDeductiblePlan) {
    return "HSA - Triple tax advantage";
  }
  return "Start with Roth IRA";
}`}
          </pre>
        </div>
      </div>
      <button 
        className={styles.completeButton}
        onClick={onComplete}
      >
        Continue Learning
      </button>
    </div>
  );
};

// Retirement Calculator Demo Component
const RetirementCalculatorDemo: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [currentAge, setCurrentAge] = useState(25);
  const [retirementAge, setRetirementAge] = useState(65);
  const [monthlyIncome, setMonthlyIncome] = useState(5000);
  const [monthlySavings, setMonthlySavings] = useState(500);
  const [expectedReturn, setExpectedReturn] = useState(8);
  const [results, setResults] = useState<any>(null);

  const calculateRetirement = () => {
    const years = retirementAge - currentAge;
    const totalSaved = years * 12 * monthlySavings;
    const finalValue = totalSaved * Math.pow(1 + expectedReturn / 100, years);
    const growth = finalValue - totalSaved;
    
    setResults({
      years,
      totalSaved,
      finalValue,
      growth
    });
  };

  useEffect(() => {
    calculateRetirement();
  }, [currentAge, retirementAge, monthlySavings, expectedReturn]);

  return (
    <div className={styles.interactivePreview}>
      <h4>🧮 Retirement Planning Calculator</h4>
      <div className={styles.demoContent}>
        <div className={styles.retirementCalculator}>
          <h5>Calculate Your Retirement Needs:</h5>
          <div className={styles.calculatorInputs}>
            <div className={styles.inputGroup}>
              <label htmlFor="current-age">Current Age:</label>
              <input 
                id="current-age"
                type="number" 
                value={currentAge}
                onChange={(e) => setCurrentAge(Number(e.target.value))}
                min="18" 
                max="65" 
                aria-label="Current age for retirement calculation"
              />
            </div>
            <div className={styles.inputGroup}>
              <label htmlFor="retirement-age">Retirement Age:</label>
              <input 
                id="retirement-age"
                type="number" 
                value={retirementAge}
                onChange={(e) => setRetirementAge(Number(e.target.value))}
                min="50" 
                max="80" 
                aria-label="Desired retirement age"
              />
            </div>
            <div className={styles.inputGroup}>
              <label htmlFor="monthly-income">Monthly Income:</label>
              <input 
                id="monthly-income"
                type="number" 
                value={monthlyIncome}
                onChange={(e) => setMonthlyIncome(Number(e.target.value))}
                min="1000" 
                max="50000" 
                aria-label="Current monthly income"
              />
            </div>
            <div className={styles.inputGroup}>
              <label htmlFor="monthly-savings">Monthly Savings:</label>
              <input 
                id="monthly-savings"
                type="number" 
                value={monthlySavings}
                onChange={(e) => setMonthlySavings(Number(e.target.value))}
                min="100" 
                max="5000" 
                aria-label="Amount saved monthly for retirement"
              />
            </div>
            <div className={styles.inputGroup}>
              <label htmlFor="expected-return">Expected Return:</label>
              <input 
                id="expected-return"
                type="number" 
                value={expectedReturn}
                onChange={(e) => setExpectedReturn(Number(e.target.value))}
                min="3" 
                max="15" 
                step="0.5" 
                aria-label="Expected annual return percentage"
              />
            </div>
          </div>
          {results && (
            <div className={styles.calculatorResults}>
              <div className={styles.resultCard}>
                <h6>Years to Retirement</h6>
                <span>{results.years} years</span>
              </div>
              <div className={styles.resultCard}>
                <h6>Total You'll Save</h6>
                <span>${results.totalSaved.toLocaleString()}</span>
              </div>
              <div className={styles.resultCard}>
                <h6>Final Value</h6>
                <span>${results.finalValue.toLocaleString()}</span>
              </div>
              <div className={styles.resultCard}>
                <h6>Growth from Interest</h6>
                <span>${results.growth.toLocaleString()}</span>
              </div>
            </div>
          )}
          <div className={styles.retirementInsight}>
            <h6>Key Insight:</h6>
            <p>Compound interest turns your ${results?.totalSaved.toLocaleString()} into ${results?.finalValue.toLocaleString()} - that's {(results?.finalValue / results?.totalSaved).toFixed(1)}x growth! The earlier you start, the less you need to save monthly.</p>
          </div>
        </div>
      </div>
      <button 
        className={styles.completeButton}
        onClick={onComplete}
      >
        Continue Learning
      </button>
    </div>
  );
};

// Shape Recognition Demo Component
const ShapeRecognitionDemo: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [currentShape, setCurrentShape] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState('');

  const shapes = [
    { name: 'Circle', color: '#FF6B6B', sides: 0, corners: 0 },
    { name: 'Square', color: '#4ECDC4', sides: 4, corners: 4 },
    { name: 'Triangle', color: '#45B7D1', sides: 3, corners: 3 },
    { name: 'Rectangle', color: '#96CEB4', sides: 4, corners: 4 },
    { name: 'Star', color: '#FFEAA7', sides: 10, corners: 5 }
  ];

  const handleShapeClick = (shapeName: string) => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    if (shapeName === shapes[currentShape].name) {
      setScore(prev => prev + 1);
      setShowFeedback('Great job! 🎉');
    } else {
      setShowFeedback('Try again! 💪');
    }
    
    setTimeout(() => {
      setShowFeedback('');
      setCurrentShape(prev => (prev + 1) % shapes.length);
      setIsAnimating(false);
    }, 1500);
  };

  const resetDemo = () => {
    setCurrentShape(0);
    setScore(0);
    setShowFeedback('');
  };

  return (
    <div className={styles.interactivePreview}>
      <h4>🔍 Shape Recognition</h4>
      <div className={styles.demoContent}>
        <div className={styles.gameCanvas}>
          <div className={styles.gameInfo}>
            <h6>Find the {shapes[currentShape].name}!</h6>
            <p><strong>Score:</strong> {score}</p>
            <p><strong>Sides:</strong> {shapes[currentShape].sides}</p>
            <p><strong>Corners:</strong> {shapes[currentShape].corners}</p>
            {showFeedback && <p className={styles.feedback}>{showFeedback}</p>}
          </div>
          <div className={styles.shapeGrid}>
            {shapes.map((shape, index) => (
              <div
                key={index}
                className={`${styles.shapeButton} ${isAnimating ? styles.animating : ''}`}
                style={{ backgroundColor: shape.color }}
                onClick={() => handleShapeClick(shape.name)}
              >
                {shape.name}
              </div>
            ))}
          </div>
          <div className={styles.gameControls}>
            <button 
              className={styles.playButton}
              onClick={resetDemo}
            >
              🔄 Reset
            </button>
          </div>
        </div>
        <div className={styles.codeExample}>
          <h6>Shape Recognition Logic:</h6>
          <pre>
{`// Shape Recognition Game
const shapes = [
  { name: 'Circle', sides: 0, corners: 0 },
  { name: 'Square', sides: 4, corners: 4 },
  { name: 'Triangle', sides: 3, corners: 3 }
];

function checkShape(selectedShape, targetShape) {
  return selectedShape === targetShape;
}

// Visual feedback
if (correct) {
  showFeedback('Great job! 🎉');
  score++;
} else {
  showFeedback('Try again! 💪');
}`}
          </pre>
        </div>
      </div>
      <button 
        className={styles.completeButton}
        onClick={onComplete}
      >
        Continue Learning
      </button>
    </div>
  );
};

// Basic Shapes Demo Component
const BasicShapesDemo: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [selectedShape, setSelectedShape] = useState<string>('');
  const [isRotating, setIsRotating] = useState(false);

  const shapes = [
    { name: 'Circle', description: 'Round like a ball', color: '#FF6B6B', sides: 0 },
    { name: 'Square', description: '4 equal sides', color: '#4ECDC4', sides: 4 },
    { name: 'Triangle', description: '3 sides', color: '#45B7D1', sides: 3 },
    { name: 'Rectangle', description: '4 sides (2 long, 2 short)', color: '#96CEB4', sides: 4 },
    { name: 'Star', description: '5 points', color: '#FFEAA7', sides: 10 }
  ];

  const handleShapeSelect = (shapeName: string) => {
    setSelectedShape(shapeName);
    setIsRotating(true);
    setTimeout(() => setIsRotating(false), 1000);
  };

  const selectedShapeData = shapes.find(s => s.name === selectedShape);

  return (
    <div className={styles.interactivePreview}>
      <h4>⭐ Basic Shapes Explorer</h4>
      <div className={styles.demoContent}>
        <div className={styles.gameCanvas}>
          <div className={styles.gameInfo}>
            <h6>Choose a shape to explore:</h6>
            <div className={styles.shapeButtons}>
              {shapes.map((shape, index) => (
                <button
                  key={index}
                  className={`${styles.shapeButton} ${selectedShape === shape.name ? styles.selected : ''}`}
                  onClick={() => handleShapeSelect(shape.name)}
                  style={{ backgroundColor: shape.color }}
                >
                  {shape.name}
                </button>
              ))}
            </div>
            {selectedShapeData && (
              <div className={styles.shapeDetails}>
                <h6>{selectedShapeData.name} Details:</h6>
                <p><strong>Description:</strong> {selectedShapeData.description}</p>
                <p><strong>Sides:</strong> {selectedShapeData.sides}</p>
                <p><strong>Color:</strong> {selectedShapeData.color}</p>
                <div 
                  className={`${styles.shapeDisplay} ${isRotating ? styles.rotating : ''}`}
                  style={{ backgroundColor: selectedShapeData.color }}
                >
                  {selectedShapeData.name}
                </div>
              </div>
            )}
          </div>
        </div>
        <div className={styles.codeExample}>
          <h6>Shape Properties:</h6>
          <pre>
{`// Basic Shape Properties
const shapeProperties = {
  circle: {
    sides: 0,
    corners: 0,
    description: "Round like a ball",
    examples: ["Clock", "Wheel", "Plate"]
  },
  square: {
    sides: 4,
    corners: 4,
    description: "4 equal sides",
    examples: ["Window", "Tile", "Book"]
  },
  triangle: {
    sides: 3,
    corners: 3,
    description: "3 sides",
    examples: ["Roof", "Pizza slice", "Traffic sign"]
  }
};`}
          </pre>
        </div>
      </div>
      <button 
        className={styles.completeButton}
        onClick={onComplete}
      >
        Continue Learning
      </button>
    </div>
  );
};

// Shape Properties Demo Component
const ShapePropertiesDemo: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [currentProperty, setCurrentProperty] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [userAnswer, setUserAnswer] = useState('');
  const [showResult, setShowResult] = useState('');

  const properties = [
    { question: 'How many sides does a triangle have?', answer: '3', shape: 'Triangle' },
    { question: 'How many corners does a square have?', answer: '4', shape: 'Square' },
    { question: 'How many sides does a circle have?', answer: '0', shape: 'Circle' },
    { question: 'How many points does a star have?', answer: '5', shape: 'Star' }
  ];

  const handleAnswer = () => {
    if (!userAnswer) return;
    
    setIsAnimating(true);
    const isCorrect = userAnswer === properties[currentProperty].answer;
    setShowResult(isCorrect ? 'Correct! 🎉' : 'Try again! 💪');
    
    setTimeout(() => {
      setShowResult('');
      setUserAnswer('');
      setCurrentProperty(prev => (prev + 1) % properties.length);
      setIsAnimating(false);
    }, 2000);
  };

  return (
    <div className={styles.interactivePreview}>
      <h4>📐 Shape Properties</h4>
      <div className={styles.demoContent}>
        <div className={styles.gameCanvas}>
          <div className={styles.gameInfo}>
            <h6>{properties[currentProperty].question}</h6>
            <p><strong>Shape:</strong> {properties[currentProperty].shape}</p>
            {showResult && <p className={styles.feedback}>{showResult}</p>}
          </div>
          <div className={styles.inputGroup}>
            <input
              type="text"
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              placeholder="Your answer..."
              className={styles.answerInput}
            />
            <button 
              className={styles.playButton}
              onClick={handleAnswer}
              disabled={!userAnswer || isAnimating}
            >
              Submit Answer
            </button>
          </div>
        </div>
        <div className={styles.codeExample}>
          <h6>Shape Properties Quiz:</h6>
          <pre>
{`// Shape Properties Quiz
const shapeQuiz = [
  {
    question: "How many sides does a triangle have?",
    answer: "3",
    explanation: "A triangle has 3 sides and 3 corners"
  },
  {
    question: "How many corners does a square have?",
    answer: "4", 
    explanation: "A square has 4 equal sides and 4 corners"
  }
];

function checkAnswer(userAnswer, correctAnswer) {
  return userAnswer === correctAnswer;
}`}
          </pre>
        </div>
      </div>
      <button 
        className={styles.completeButton}
        onClick={onComplete}
      >
        Continue Learning
      </button>
    </div>
  );
};

// Shapes in Real World Demo Component
const ShapesRealWorldDemo: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [currentObject, setCurrentObject] = useState(0);
  const [selectedShape, setSelectedShape] = useState('');
  const [showFeedback, setShowFeedback] = useState('');
  const [score, setScore] = useState(0);

  const objects = [
    { name: 'Pizza', shape: 'Circle', emoji: '🍕', description: 'Round like a circle' },
    { name: 'Window', shape: 'Square', emoji: '🪟', description: '4 equal sides like a square' },
    { name: 'Roof', shape: 'Triangle', emoji: '🏠', description: '3 sides like a triangle' },
    { name: 'Book', shape: 'Rectangle', emoji: '📚', description: '4 sides like a rectangle' },
    { name: 'Starfish', shape: 'Star', emoji: '⭐', description: '5 points like a star' }
  ];

  const shapes = ['Circle', 'Square', 'Triangle', 'Rectangle', 'Star'];

  const handleShapeSelect = (shape: string) => {
    setSelectedShape(shape);
    const isCorrect = shape === objects[currentObject].shape;
    
    if (isCorrect) {
      setScore(prev => prev + 1);
      setShowFeedback('Perfect! 🎉');
    } else {
      setShowFeedback('Not quite! Try again! 💪');
    }
    
    setTimeout(() => {
      setShowFeedback('');
      setSelectedShape('');
      setCurrentObject(prev => (prev + 1) % objects.length);
    }, 2000);
  };

  const resetDemo = () => {
    setCurrentObject(0);
    setScore(0);
    setSelectedShape('');
    setShowFeedback('');
  };

  return (
    <div className={styles.interactivePreview}>
      <h4>🌍 Shapes in the Real World</h4>
      <div className={styles.demoContent}>
        <div className={styles.gameCanvas}>
          <div className={styles.gameInfo}>
            <h6>What shape is this object?</h6>
            <div className={styles.objectDisplay}>
              <span className={styles.objectEmoji}>{objects[currentObject].emoji}</span>
              <span className={styles.objectName}>{objects[currentObject].name}</span>
            </div>
            <p><strong>Score:</strong> {score}</p>
            {showFeedback && <p className={styles.feedback}>{showFeedback}</p>}
          </div>
          <div className={styles.shapeGrid}>
            {shapes.map((shape, index) => (
              <button
                key={index}
                className={`${styles.shapeButton} ${selectedShape === shape ? styles.selected : ''}`}
                onClick={() => handleShapeSelect(shape)}
              >
                {shape}
              </button>
            ))}
          </div>
          <div className={styles.gameControls}>
            <button 
              className={styles.playButton}
              onClick={resetDemo}
            >
              🔄 Reset
            </button>
          </div>
        </div>
        <div className={styles.codeExample}>
          <h6>Real World Shape Matching:</h6>
          <pre>
{`// Real World Shape Recognition
const realWorldObjects = [
  { name: 'Pizza', shape: 'Circle', emoji: '🍕' },
  { name: 'Window', shape: 'Square', emoji: '🪟' },
  { name: 'Roof', shape: 'Triangle', emoji: '🏠' },
  { name: 'Book', shape: 'Rectangle', emoji: '📚' },
  { name: 'Starfish', shape: 'Star', emoji: '⭐' }
];

function matchShapeToObject(object, selectedShape) {
  return object.shape === selectedShape;
}

// Educational benefit: Connecting abstract shapes to real objects`}
          </pre>
        </div>
      </div>
      <button 
        className={styles.completeButton}
        onClick={onComplete}
      >
        Continue Learning
      </button>
    </div>
  );
};

// Letter Demo Component
const LetterDemo: React.FC<{ 
  letter: string; 
  sound: string; 
  words: string[]; 
  emojis: string[]; 
  onComplete: () => void 
}> = ({ letter, sound, words, emojis, onComplete }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentWord, setCurrentWord] = useState(0);
  const [isTracing, setIsTracing] = useState(false);

  const playLetterSound = async () => {
    setIsPlaying(true);
    try {
      // Use the audio generator to speak the letter
      const { speakLetter, speakWords } = await import('../../utils/audioGenerator');
      await speakLetter(letter);
      await speakWords(words);
    } catch (error) {
      console.error('Error playing letter sound:', error);
    }
    setIsPlaying(false);
  };

  const startTracing = () => {
    setIsTracing(true);
    setTimeout(() => setIsTracing(false), 2000);
  };

  const nextWord = () => {
    setCurrentWord((prev) => (prev + 1) % words.length);
  };

  return (
    <div className={styles.interactivePreview}>
      <h4>Learn Letter {letter}!</h4>
      <div className={styles.demoContent}>
        <div className={styles.gameCanvas}>
          <div className={styles.gameInfo}>
            <div className={styles.letterDisplay}>
              <div className={`${styles.letterLarge} ${isTracing ? styles.tracing : ''}`}>
                {letter}
              </div>
              <div className={styles.letterSmall}>
                {letter.toLowerCase()}
              </div>
            </div>
            <div className={styles.soundDisplay}>
              <span className={styles.soundText}>"{sound}"</span>
            </div>
            <div className={styles.wordsDisplay}>
              <h6>Words that start with {letter}:</h6>
              <div className={styles.wordsGrid}>
                {words.map((word, index) => (
                  <div 
                    key={index} 
                    className={`${styles.wordItem} ${currentWord === index ? styles.active : ''}`}
                    onClick={nextWord}
                  >
                    <span className={styles.wordEmoji}>{emojis[index]}</span>
                    <span className={styles.wordText}>{word}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className={styles.gameControls}>
            <button 
              className={styles.playButton}
              onClick={playLetterSound}
              disabled={isPlaying}
            >
              {isPlaying ? '🔊 Playing...' : '🔊 Listen to Sound'}
            </button>
            <button 
              className={styles.playButton}
              onClick={startTracing}
              disabled={isTracing}
            >
              {isTracing ? '✏️ Tracing...' : '✏️ Trace the Letter'}
            </button>
          </div>
        </div>
        <div className={styles.codeExample}>
          <h6>Letter {letter} Learning:</h6>
          <pre>
{`// Letter ${letter} Learning Activity
const letter${letter} = {
  letter: "${letter}",
  sound: "${sound}",
  words: [${words.map(w => `"${w}"`).join(', ')}],
  emojis: [${emojis.map(e => `"${e}"`).join(', ')}]
};

function playLetterSound() {
  speakLetter("${letter}");
  speakWords([${words.map(w => `"${w}"`).join(', ')}]);
}

function traceLetter() {
  // Animate letter tracing
  startTracingAnimation();
}`}
          </pre>
        </div>
      </div>
      <button 
        className={styles.completeButton}
        onClick={onComplete}
      >
        Continue Learning
      </button>
    </div>
  );
};

export default InteractiveLesson;
