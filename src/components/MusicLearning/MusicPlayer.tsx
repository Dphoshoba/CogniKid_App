import React, { useRef, useEffect } from 'react';
import * as Tone from 'tone';
import { audioContextManager } from '../../utils/audioContextManager';
import styles from '../../styles/Components.module.css';

interface Note {
  pitch: string;
  duration: string;
}

interface MusicPlayerProps {
  difficulty: number;
  onComplete: (score: number) => void;
}

const MusicPlayer: React.FC<MusicPlayerProps> = ({ difficulty, onComplete }) => {
  const synthRef = useRef<Tone.PolySynth | null>(null);

  const getSynth = async () => {
    if (synthRef.current) {
      return synthRef.current;
    }
    try {
      await audioContextManager.initializeAudioContext();
    } catch (error) {
      console.warn('MusicPlayer: unable to initialize audio context yet', error);
    }
    synthRef.current = new Tone.PolySynth().toDestination();
    return synthRef.current;
  };

  useEffect(() => {
    return () => {
      synthRef.current?.dispose();
    };
  }, []);

  const generateMelody = (difficulty: number): Note[] => {
    const notes = ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4'];
    const durations = ['4n', '8n'];
    const length = Math.floor(difficulty * 8) + 4; // 4-12 notes based on difficulty
    
    return Array.from({ length }, () => ({
      pitch: notes[Math.floor(Math.random() * notes.length)],
      duration: durations[Math.floor(Math.random() * durations.length)]
    }));
  };

  const playNote = (synth: Tone.PolySynth, note: Note) => {
    synth.triggerAttackRelease(note.pitch, note.duration);
  };

  const startLesson = async () => {
    const synth = await getSynth();
    const melody = generateMelody(difficulty);
    for (const note of melody) {
      playNote(synth, note);
      await new Promise(resolve => setTimeout(resolve, 500)); // Wait between notes
    }
    onComplete(100); // Placeholder score
  };

  const handleNoteClick = async (pitch: string) => {
    const synth = await getSynth();
    synth.triggerAttackRelease(pitch, '8n');
  };

  return (
    <div className={styles.container}>
      <h2>Music Player</h2>
      <div className={styles.keyboard}>
        {['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4'].map((note) => (
          <button
            key={note}
            className={styles.key}
            onClick={() => handleNoteClick(note)}
          >
            {note}
          </button>
        ))}
      </div>
      <button className={styles.playButton} onClick={startLesson}>
        Play Melody
      </button>
    </div>
  );
};


export default MusicPlayer; 