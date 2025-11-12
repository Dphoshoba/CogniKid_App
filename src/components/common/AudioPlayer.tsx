import React, { useState, useRef, useEffect } from 'react';
import { speakText, playDrumSound, playBellSound, playAnimalSound, speakLetter, speakWords } from '../../utils/audioGenerator';
import { audioContextManager } from '../../utils/audioContextManager';
import styles from '../../styles/Components.module.css';

interface Sound {
  url: string;
  description: string;
}

interface AudioPlayerProps {
  sounds: Sound[];
  onPlay?: () => void;
  onStop?: () => void;
}

const AudioPlayer: React.FC<AudioPlayerProps> = ({ sounds, onPlay, onStop }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSoundIndex, setCurrentSoundIndex] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);

  const handleEnded = () => {
    setIsPlaying(false);
    if (onStop) onStop();
  };

  useEffect(() => {
    // Initialize audio context only after user interaction
    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.addEventListener('ended', handleEnded);
    }

    // Clean up
    return () => {
      if (audioRef.current) {
        audioRef.current.removeEventListener('ended', handleEnded);
      }
    };
  }, [handleEnded]);

  const playGeneratedSound = async (url: string, description: string) => {
    console.log('AudioPlayer: playGeneratedSound called with:', { url, description });
    try {
      // Determine what type of sound to generate based on the URL or description
      if (url.includes('drum') || description.toLowerCase().includes('drum')) {
        console.log('AudioPlayer: Generating drum sound');
        await playDrumSound(audioContextRef.current || undefined);
      } else if (url.includes('bell') || description.toLowerCase().includes('bell')) {
        console.log('AudioPlayer: Generating bell sound');
        await playBellSound(audioContextRef.current || undefined);
      } else if (url.includes('cat-meow') || description.toLowerCase().includes('cat')) {
        console.log('AudioPlayer: Generating cat sound');
        await playAnimalSound('cat', audioContextRef.current || undefined);
      } else if (url.includes('dog') || description.toLowerCase().includes('dog')) {
        console.log('AudioPlayer: Generating dog sound');
        await playAnimalSound('dog', audioContextRef.current || undefined);
      } else if (url.includes('cow') || description.toLowerCase().includes('cow')) {
        console.log('AudioPlayer: Generating cow sound');
        await playAnimalSound('cow', audioContextRef.current || undefined);
      } else if (url.includes('duck') || description.toLowerCase().includes('duck')) {
        console.log('AudioPlayer: Generating duck sound');
        await playAnimalSound('duck', audioContextRef.current || undefined);
      } else if (url.includes('letter-') || description.toLowerCase().includes('letter')) {
        // Extract letter from URL or description
        const letterMatch = url.match(/letter-([a-z])/i) || description.match(/letter\s+([a-z])/i);
        if (letterMatch) {
          console.log('AudioPlayer: Generating letter sound for:', letterMatch[1]);
          await speakLetter(letterMatch[1]);
        }
      } else if (description.toLowerCase().includes('apple') || description.toLowerCase().includes('words')) {
        // Speak example words
        console.log('AudioPlayer: Speaking example words');
        await speakWords(['apple', 'ant', 'airplane']);
      } else {
        // Default: speak the description
        console.log('AudioPlayer: Speaking description:', description);
        await speakText(description);
      }
      
      console.log('AudioPlayer: Sound generation completed');
      setIsPlaying(false);
      if (onStop) onStop();
    } catch (error) {
      console.error('AudioPlayer: Error generating sound:', error);
      setIsPlaying(false);
      if (onStop) onStop();
    }
  };

  const playSound = async (index: number) => {
    console.log('AudioPlayer: playSound called with index:', index);
    console.log('AudioPlayer: sounds array:', sounds);
    
    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.addEventListener('ended', handleEnded);
    }
    
    if (!audioContextRef.current) {
      await audioContextManager.initializeAudioContext();
      audioContextRef.current = new AudioContext();
    }

    // Stop current sound if playing
    if (isPlaying) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      window.speechSynthesis.cancel();
    }

    setIsPlaying(true);
    setCurrentSoundIndex(index);
    if (onPlay) onPlay();

    // Try to play the MP3 file first
    audioRef.current.src = sounds[index].url;
    console.log('AudioPlayer: Attempting to play:', sounds[index].url);
    audioRef.current.play()
      .then(() => {
        console.log('AudioPlayer: MP3 loaded successfully');
      })
      .catch(async (error) => {
        // If MP3 doesn't exist, generate sound programmatically
        console.log('AudioPlayer: MP3 not found, generating sound:', sounds[index].url, error);
        await playGeneratedSound(sounds[index].url, sounds[index].description);
      });
  };

  const stopSound = () => {
    if (!audioRef.current || !isPlaying) return;

    audioRef.current.pause();
    audioRef.current.currentTime = 0;
    setIsPlaying(false);
    if (onStop) onStop();
  };

  return (
    <div className={styles.container}>
      {sounds.map((sound, index) => (
        <div key={sound.url} className={styles.buttonContainer}>
          <button
            onClick={() => isPlaying && currentSoundIndex === index ? stopSound() : playSound(index)}
            className={`${styles.button} ${isPlaying && currentSoundIndex === index ? styles.activeButton : ''}`}
            aria-label={isPlaying && currentSoundIndex === index ? `Stop ${sound.description}` : `Play ${sound.description}`}
          >
            {isPlaying && currentSoundIndex === index ? '■' : '▶'}
          </button>
          <span className={styles.description}>{sound.description}</span>
        </div>
      ))}
    </div>
  );
};


export default AudioPlayer;