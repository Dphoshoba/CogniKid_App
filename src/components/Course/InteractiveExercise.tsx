import React, { useState, useEffect, useCallback, useRef } from 'react';
import type { Exercise } from '../../types/exercises';
import DrawingCanvas from '../DrawingCanvas/DrawingCanvas';
import * as Tone from 'tone';
import { audioContextManager } from '../../utils/audioContextManager';
import AudioPlayer from '../common/AudioPlayer';
import PeekABooAnimation from '../common/PeekABooAnimation';
import FallbackContent from '../common/FallbackContent';
import InteractiveLesson from '../common/InteractiveLesson';
import styles from '../../styles/Components.module.css';
import './InteractiveExercise.css';

interface InteractiveExerciseProps {
  exercise: Exercise;
  onComplete: (score: number) => void;
  currentExercise?: number;
  totalExercises?: number;
  onNext?: () => void;
  onBack?: () => void;
}

const InteractiveExercise: React.FC<InteractiveExerciseProps> = ({ 
  exercise, 
  onComplete,
  currentExercise = 1,
  totalExercises = 1,
  onNext,
  onBack
}) => {
  console.log('Exercise:', exercise);
  console.log('Feedback:', exercise.feedback);
  console.log('Incorrect Feedback:', exercise.feedback.incorrect);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [timeLeft, setTimeLeft] = useState<number>(exercise.timeLimit || 0);
  const [isMetronomeOn, setIsMetronomeOn] = useState(false);
  const [bpm, setBpm] = useState<number>(120);
  const [metronome, setMetronome] = useState<Tone.Loop | null>(null);
  const [isAnimationPlaying, setIsAnimationPlaying] = useState(false);
  const [imageLoadError, setImageLoadError] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);
  // Show lesson first if module content has a lesson
  const moduleContent = (exercise as any).moduleContent;
  const hasLesson = !!moduleContent?.lesson;
  const [showLesson, setShowLesson] = useState(hasLesson);
  const [lessonCompleted, setLessonCompleted] = useState(!hasLesson);

  const handleLessonComplete = () => {
    console.log('Lesson completed! Setting showLesson to false and lessonCompleted to true');
    setShowLesson(false);
    setLessonCompleted(true);
  };

  const handleSubmit = useCallback(() => {
    if (exercise.exerciseType !== 'drawing' && selectedAnswer === null) return;

    setIsAnswered(true);
    setShowFeedback(true);

    const score = exercise.exerciseType === 'drawing' || selectedAnswer === exercise.correctAnswer ? 100 : 0;
    onComplete(score);
  }, [selectedAnswer, exercise.correctAnswer, onComplete, exercise.exerciseType, exercise]);

  // Reset image load error when exercise changes
  useEffect(() => {
    setImageLoadError(false);
    setImageLoading(true);
    setIsAnswered(false);
    setShowFeedback(false);
    setSelectedAnswer(null);
    // Re-check if lesson should be shown when exercise changes
    const moduleContent = (exercise as any).moduleContent;
    const hasLesson = !!moduleContent?.lesson;
    setShowLesson(hasLesson);
    setLessonCompleted(!hasLesson);
  }, [exercise.id, exercise.images]);

  // Auto-show Next immediately after submit by ensuring feedback panel renders with Next
  useEffect(() => {
    if (isAnswered) {
      // no-op; rendering logic shows Next when showFeedback/isAnswered are true
    }
  }, [isAnswered]);

  // Optional "Next" trigger to continue to next question/module
  const handleNext = useCallback(() => {
    // Reset local UI so parent can render the next exercise/module
    setSelectedAnswer(null);
    setIsAnswered(false);
    setShowFeedback(false);
    // Trigger parent to advance to next exercise
    if (exercise.onAdvance) {
      exercise.onAdvance();
    }
  }, [exercise.onAdvance]);

  useEffect(() => {
    if (exercise.timeLimit && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            handleSubmit();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [exercise.timeLimit, timeLeft, handleSubmit]);

  // Cleanup metronome on unmount
  useEffect(() => {
    return () => {
      if (metronome) {
        metronome.stop();
      }
      Tone.Transport.stop();
      Tone.Transport.cancel();
    };
  }, [metronome]);

  // Audio nodes (kept in state/refs so they persist and aren't GC'd)
  const [clickSynth] = useState(() => new Tone.MembraneSynth({
    pitchDecay: 0.01,
    octaves: 2,
    envelope: { attack: 0.001, decay: 0.08, sustain: 0, release: 0.05 }
  }));

  const [hiClickSynth] = useState(() => new Tone.Synth({
    oscillator: { type: 'square' },
    envelope: { attack: 0.001, decay: 0.03, sustain: 0, release: 0.02 }
  }));

  const [noise] = useState(() => new Tone.Noise('pink'));
  const [noiseEnv] = useState(() => new Tone.AmplitudeEnvelope({
    attack: 0.001, decay: 0.02, sustain: 0, release: 0.02
  }));

  const [masterGain] = useState(() => new Tone.Gain(1.2)); // extra loud
  const [filter] = useState(() => new Tone.Filter(2200, 'lowpass'));

  // Pre-rendered percussive AudioBuffer (short click) using WebAudio; cached after first creation
  const [sampleBuffer, setSampleBuffer] = useState<AudioBuffer | null>(null);

  const buildClickSample = useCallback(async () => {
    const ctx = Tone.getContext().rawContext as AudioContext;
    // 40ms buffer
    const duration = 0.04;
    const rate = ctx.sampleRate;
    const length = Math.floor(duration * rate);
    const buffer = ctx.createBuffer(1, length, rate);
    const data = buffer.getChannelData(0);

    // Synthesize a bright click: exponential decay burst + high sine transient
    const freq = 3000; // 3kHz partial for presence
    for (let i = 0; i < length; i++) {
      const t = i / rate;
      // fast-decaying envelope
      const env = Math.exp(-t * 60); // very quick decay
      // noise + sine mix for higher perceived loudness
      const white = (Math.random() * 2 - 1) * 0.6;
      const sine = Math.sin(2 * Math.PI * freq * t) * 0.4;
      data[i] = (white + sine) * env;
    }
    setSampleBuffer(buffer);
  }, []);

  useEffect(() => {
    // lazily build buffer on mount
    if (!sampleBuffer) {
      buildClickSample();
    }
  }, [sampleBuffer, buildClickSample]);

  // wire graph once
  useEffect(() => {
    noise.connect(noiseEnv);
    noiseEnv.connect(filter);
    filter.connect(masterGain);
    clickSynth.connect(masterGain);
    hiClickSynth.connect(masterGain);
    masterGain.toDestination();
    return () => {
      noise.stop();
      noise.disconnect();
      noiseEnv.disconnect();
      filter.disconnect();
      clickSynth.disconnect();
      hiClickSynth.disconnect();
      masterGain.disconnect();
    };
  }, [noise, noiseEnv, filter, clickSynth, hiClickSynth, masterGain]);

  const startMetronome = async (tempo: number) => {
    try {
      // Ensure unlocked context on user gesture using audio context manager
      await audioContextManager.initializeAudioContext();
      const ctx = Tone.getContext().rawContext as AudioContext;

      // Build sample if missing
      if (!sampleBuffer) {
        await buildClickSample();
      }

      // Hard reset Transport and position
      Tone.Transport.pause();
      Tone.Transport.stop();
      Tone.Transport.cancel(0);
      Tone.Transport.bpm.value = tempo;
      Tone.Transport.timeSignature = 4;
      Tone.Transport.position = 0;

      // Use setInterval against AudioContext currentTime for bulletproof scheduling.
      // This avoids Tone.Transport edge cases and ensures continuous beats.
      let beatCounter = 0;
      const secondsPerBeat = () => 60 / Tone.Transport.bpm.value;
      let nextTime = ctx.currentTime + 0.05;

      // Clear any existing window timer stored on (window as any).__ck_met
      if ((window as any).__ck_met) {
        clearInterval((window as any).__ck_met);
      }

      const tick = () => {
        const now = ctx.currentTime;
        // schedule as many beats as needed up to 150ms ahead
        while (nextTime < now + 0.15) {
          beatCounter = (beatCounter % 4) + 1;

          if (sampleBuffer) {
            const src = ctx.createBufferSource();
            src.buffer = sampleBuffer;
            const g = ctx.createGain();
            g.gain.value = beatCounter === 1 ? 1.0 : 0.75; // accent beat 1
            src.connect(g).connect(ctx.destination);
            src.start(nextTime);
          }

          nextTime += secondsPerBeat();
        }
      };

      // Run tick at 25ms cadence
      const intervalId = window.setInterval(tick, 25);
      (window as any).__ck_met = intervalId;

      // Also kick a Tone.Loop only to keep timeline moving if other code relies on it
      const loop = new Tone.Loop(() => {}, '4n');
      loop.start(0);
      Tone.Transport.start('+0.05');

      setMetronome(loop);
      setIsMetronomeOn(true);
    } catch (e) {
      console.error('Failed to start metronome:', e);
    }
  };

  const stopMetronome = () => {
    try {
      if ((window as any).__ck_met) {
        clearInterval((window as any).__ck_met);
        (window as any).__ck_met = undefined;
      }
      if (metronome) {
        metronome.stop();
      }
      Tone.Transport.pause();
      Tone.Transport.stop();
      Tone.Transport.cancel(0);
    } finally {
      setIsMetronomeOn(false);
    }
  };

  const renderContent = () => {
    console.log('InteractiveExercise renderContent - showLesson:', showLesson, 'lessonCompleted:', lessonCompleted);
    console.log('Exercise animations:', exercise.animations);
    console.log('Exercise images:', exercise.images);
    // Show lesson first if not completed
    if (showLesson && !lessonCompleted) {
      // Check if there's a lesson in the module content
      const moduleContent = (exercise as any).moduleContent;
      console.log('Module content:', moduleContent);
      console.log('Lesson data:', moduleContent?.lesson);
      console.log('Has lesson:', !!moduleContent?.lesson);
      
      if (moduleContent?.lesson) {
        console.log('Rendering InteractiveLesson with:', {
          title: moduleContent.lesson.title,
          description: moduleContent.lesson.description,
          stepsCount: moduleContent.lesson.steps?.length,
          steps: moduleContent.lesson.steps
        });
        // Get ageGroup from exercise or module content
        const exerciseAgeGroup = (exercise as any).ageGroup || 
                                 (moduleContent as any).ageGroup || 
                                 'early-childhood';
        return (
          <InteractiveLesson
            title={moduleContent.lesson.title}
            description={moduleContent.lesson.description}
            steps={moduleContent.lesson.steps}
            onComplete={handleLessonComplete}
            ageGroup={exerciseAgeGroup}
          />
        );
      }

      // Fallback lesson structure
      const lessonSteps = [
        {
          id: 'concept',
          title: 'Understanding the Concept',
          content: exercise.explanation || 'Let\'s learn about this topic step by step.',
          type: 'concept' as const,
          examples: exercise.feedback?.correct ? [exercise.feedback.correct] : undefined
        },
        {
          id: 'example',
          title: 'See It in Action',
          content: 'Here\'s how this concept works in practice.',
          type: 'example' as const,
          visualAid: exercise.images?.[0]
        },
        {
          id: 'interactive',
          title: 'Try It Yourself',
          content: 'Now let\'s practice what you\'ve learned.',
          type: 'interactive' as const,
          interactiveElement: 'practice-demo'
        }
      ];

      // Get ageGroup from exercise or module content
      const exerciseAgeGroup = (exercise as any).ageGroup || 
                               (moduleContent as any).ageGroup || 
                               'early-childhood';
      return (
        <InteractiveLesson
          title={exercise.question}
          description="Let's learn about this topic before we test your knowledge."
          steps={lessonSteps}
          onComplete={handleLessonComplete}
          ageGroup={exerciseAgeGroup}
        />
      );
    }

    if (showFeedback && isAnswered) {
      const isCorrect = selectedAnswer === exercise.correctAnswer;
      return (
        <>
          {/* Show the question and selected answer */}
          <div className={styles.questionReview}>
            <p className={styles.question}>{exercise.question}</p>
            {exercise.options && (
              <div className={styles.optionsContainer}>
                {exercise.options.map((option: string, index: number) => {
                  const isSelected = selectedAnswer === option;
                  const isCorrectOption = option === exercise.correctAnswer;
                  return (
                    <button
                      key={index}
                      className={`${styles.option} ${
                        isSelected && isCorrect ? styles.correctSelected : ''
                      } ${
                        isSelected && !isCorrect ? styles.incorrectSelected : ''
                      } ${
                        isCorrectOption && isAnswered ? styles.correctAnswer : ''
                      }`}
                      disabled={true}
                    >
                      {option}
                      {isSelected && isCorrect && ' ✓'}
                      {isSelected && !isCorrect && ' ✗'}
                      {isCorrectOption && !isSelected && isAnswered && ' ✓ Correct'}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
          
          {/* Show feedback */}
          <div className={styles.feedback}>
            {isCorrect ? (
              <div className={styles.feedbackContainer}>
                <div className={styles.feedbackHeader}>
                  <span className={styles.emoji}>🌟</span>
                  <h3 className={styles.feedbackTitle}>Excellent work!</h3>
                </div>
                <p className={styles.correct}>{exercise.feedback.correct}</p>
                <div className={styles.explanationBox}>
                  <h4 className={styles.explanationTitle}>Let's understand why:</h4>
                  <p className={styles.explanation}>{exercise.explanation}</p>
                </div>
                <div className={styles.encouragement}>
                  <p className={styles.encouragementText}>Keep up the great work! You're learning so much!</p>
                </div>
              </div>
            ) : (
              <div className={styles.feedbackContainer}>
                <div className={styles.feedbackHeader}>
                  <span className={styles.emoji}>💡</span>
                  <h3 className={styles.feedbackTitle}>Let's try again!</h3>
                </div>
                <p className={styles.incorrect}>
                  {exercise.feedback.incorrect.length > 0
                    ? exercise.feedback.incorrect[0]
                    : 'That\'s not quite right, but you\'re learning! Let\'s think about it differently.'}
                </p>
                <div className={styles.explanationBox}>
                  <h4 className={styles.explanationTitle}>Here's a helpful tip:</h4>
                  <p className={styles.explanation}>{exercise.explanation}</p>
                </div>
                <div className={styles.encouragement}>
                  <p className={styles.encouragementText}>Remember: Making mistakes is part of learning. You've got this!</p>
                </div>
              </div>
            )}
            <div className={styles.actionsRow}>
              <button
                className={styles.nextButton}
                onClick={handleNext}
                aria-label="Next"
                title="Next"
              >
                Next →
              </button>
            </div>
          </div>
        </>
      );
    }

    // Get moduleContent to display theory/overview
    const moduleContent = (exercise as any).moduleContent;

    return (
      <>
        {moduleContent?.theory && (
          <div className={styles.theoryCard}>
            <h3>Overview</h3>
            <p>{moduleContent.theory}</p>
          </div>
        )}
        {exercise.images && exercise.images.length > 0 && (
          <div className={styles.imageContainer}>
            {exercise.animations && exercise.animations.type === 'peek-a-boo' ? (
              <PeekABooAnimation 
                isPlaying={isAnimationPlaying}
                onAnimationComplete={() => setIsAnimationPlaying(false)}
              />
            ) : exercise.animations && exercise.animations.type === 'sequence' ? (
              <RobotLoopAnimation question={exercise.question} sprite={exercise.images[0]} />
            ) : imageLoadError ? (
              <FallbackContent 
                exerciseId={exercise.id}
                exerciseType={exercise.exerciseType}
                question={exercise.question}
                imageAlt={exercise.imageAlt}
              />
            ) : (
              <ImageWithFallback 
                images={exercise.images}
                imageAlt={exercise.imageAlt}
                onLoadError={() => {
                  console.error('ImageWithFallback reported error, showing fallback');
                  setImageLoadError(true);
                }}
                onLoadSuccess={() => {
                  console.log('ImageWithFallback reported success');
                  setImageLoadError(false);
                  setImageLoading(false);
                }}
              />
            )}
          </div>
        )}
        {exercise.sounds && exercise.sounds.length > 0 && (
          <div className={styles.audioContainer}>
            <AudioPlayer sounds={exercise.sounds} />
          </div>
        )}
        
        {exercise.animations && exercise.animations.type === 'peek-a-boo' && (
          <div className={styles.animationControls}>
            <button 
              className={styles.animationButton}
              onClick={() => setIsAnimationPlaying(true)}
              disabled={isAnimationPlaying}
            >
              {isAnimationPlaying ? 'Playing...' : 'Play Peek-a-Boo!'}
            </button>
          </div>
        )}
        <p className={styles.question}>{exercise.question}</p>

        {/* Beat controls appear for rhythm-related prompts */}
        {/\b(beat|tempo|clap|rhythm)\b/i.test(exercise.question) && (
          <div className={styles.metronomeBar}>
            <button
              className={styles.metronomeButton}
              onClick={() => (isMetronomeOn ? stopMetronome() : startMetronome(bpm))}
              disabled={isAnswered}
            >
              {isMetronomeOn ? 'Stop Beat' : 'Start Beat'}
            </button>
            <div className={styles.bpmGroup}>
              <label htmlFor="bpm" className={styles.bpmLabel}>BPM:</label>
              <input
                id="bpm"
                type="range"
                min={60}
                max={200}
                value={bpm}
                onChange={(e) => {
                  const next = Number(e.target.value);
                  setBpm(next);
                  if (isMetronomeOn) {
                    Tone.Transport.bpm.value = next;
                  }
                }}
                className={styles.bpmSlider}
                disabled={isAnswered}
              />
              <span className={styles.bpmValue}>{bpm}</span>
            </div>
          </div>
        )}
        {exercise.exerciseType === 'drawing' ? (
          <DrawingCanvas />
        ) : exercise.exerciseType === 'text-input' ? (
          <textarea
            className={styles.textarea}
            placeholder="Write your story here..."
            onChange={(e) => setSelectedAnswer(e.target.value)}
            disabled={isAnswered}
          />
        ) : (
          <div className={styles.optionsContainer}>
            {exercise.options && exercise.options.map((option: string, index: number) => (
              <button
                key={index}
                className={`${styles.option} ${selectedAnswer === option ? styles.selectedOption : ''}`}
                onClick={() => setSelectedAnswer(option)}
                disabled={isAnswered}
              >
                {option}
              </button>
            ))}
          </div>
        )}
        {exercise.timeLimit && timeLeft > 0 && (
          <div className={styles.timer}>Time left: {timeLeft}s</div>
        )}
        <div className={styles.actionsRow}>
          <button
            className={styles.submitButton}
            onClick={handleSubmit}
            disabled={(exercise.exerciseType !== 'drawing' && selectedAnswer === null) || isAnswered}
          >
            Submit Answer
          </button>
          <button
            className={styles.nextButton}
            onClick={handleNext}
            aria-label="Next"
            title="Next"
            disabled={!isAnswered}
          >
            Next
          </button>
        </div>
      </>
    );
  };

  const progress = totalExercises > 0 ? (currentExercise / totalExercises) * 100 : 0;

  return (
    <div className="modern-exercise-container">
      {/* Progress Bar */}
      {totalExercises > 1 && (
        <div className="exercise-progress-bar">
          <div 
            className="exercise-progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
      
      <div className="exercise-wrapper">
        {renderContent()}
      </div>
    </div>
  );
};


// Component to handle image loading - supports PNG files with .svg extension
const ImageWithFallback: React.FC<{
  images: string[];
  imageAlt?: string;
  onLoadError: () => void;
  onLoadSuccess: () => void;
}> = ({ images, imageAlt, onLoadError, onLoadSuccess }) => {
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const blobUrlsRef = useRef<string[]>([]);

  useEffect(() => {
    setLoading(true);
    // Try to load images as blobs to handle PNG files with .svg extension
    const loadImages = async () => {
      const loadedUrls: string[] = [];
      const blobUrls: string[] = [];

      for (const imagePath of images) {
        try {
          console.log('Attempting to load image:', imagePath);
          // Fetch the image
          const response = await fetch(imagePath);
          console.log('Fetch response status:', response.status, 'OK:', response.ok);
          
          if (!response.ok) {
            console.warn('Response not OK, using direct path:', imagePath);
            loadedUrls.push(imagePath);
            continue;
          }

          const blob = await response.blob();
          const blobType = blob.type;
          const blobSize = blob.size;
          
          console.log('Image blob type:', blobType, 'size:', blobSize, 'for path:', imagePath);
          
          // Always check the actual file signature for files ending in .svg
          if (imagePath.endsWith('.svg') || blobType === 'image/png' || blobType === '' || blobType === 'image/svg+xml') {
            // Check first few bytes to determine actual type
            const arrayBuffer = await blob.arrayBuffer();
            const uint8Array = new Uint8Array(arrayBuffer);
            
            // PNG signature: 89 50 4E 47 0D 0A 1A 0A
            const isPNG = arrayBuffer.byteLength >= 4 &&
                         uint8Array[0] === 0x89 && 
                         uint8Array[1] === 0x50 && 
                         uint8Array[2] === 0x4E && 
                         uint8Array[3] === 0x47;
            
            console.log('File signature check - isPNG:', isPNG, 'first bytes:', 
              Array.from(uint8Array.slice(0, 8)).map(b => '0x' + b.toString(16)).join(' '));
            
            if (isPNG) {
              // It's actually a PNG, create blob with PNG type
              const pngBlob = new Blob([arrayBuffer], { type: 'image/png' });
              const objectUrl = URL.createObjectURL(pngBlob);
              blobUrls.push(objectUrl);
              loadedUrls.push(objectUrl);
              console.log('✅ Created PNG blob URL for SVG-named file:', imagePath, '->', objectUrl);
            } else {
              // Real SVG, use original path
              console.log('Using original path for real SVG:', imagePath);
              loadedUrls.push(imagePath);
            }
          } else {
            console.log('Using original path for non-SVG file:', imagePath, 'type:', blobType);
            loadedUrls.push(imagePath);
          }
        } catch (error) {
          console.error('❌ Failed to load as blob, using original path:', imagePath, error);
          loadedUrls.push(imagePath);
        }
      }

      const finalUrls = loadedUrls.length > 0 ? loadedUrls : images;
      console.log('Final image URLs:', finalUrls);
      setImageUrls(finalUrls);
      blobUrlsRef.current = blobUrls;
      setLoading(false);
    };

    loadImages();

    // Cleanup blob URLs on unmount
    return () => {
      blobUrlsRef.current.forEach(url => {
        console.log('Revoking blob URL:', url);
        URL.revokeObjectURL(url);
      });
      blobUrlsRef.current = [];
    };
  }, [images]);

  return (
    <>
      {loading ? (
        <div className={styles.imageLoading}>Loading image...</div>
      ) : (
        imageUrls.map((image, index) => (
          <img 
            key={`${image}-${index}`}
            src={image} 
            alt={imageAlt || `Exercise content ${index + 1}`} 
            className={styles.image}
            onError={(e) => {
              console.error('❌ Image <img> tag failed to load:', image, e);
              console.error('Original path:', images[index]);
              console.error('Full path attempted:', window.location.origin + (images[index] || image));
              onLoadError();
            }}
            onLoad={() => {
              console.log('✅ Image <img> tag loaded successfully:', image, 'Original:', images[index]);
              onLoadSuccess();
            }}
          />
        ))
      )}
    </>
  );
};

export default InteractiveExercise;


// Simple inline animation for loop demo (robot moves forward N steps)
const RobotLoopAnimation: React.FC<{ question: string; sprite?: string }> = ({ question, sprite }) => {
  const match = question.match(/repeat\s+(\d+)\s+times/i);
  const repeats = match ? Math.max(1, parseInt(match[1], 10)) : 3;

  const [step, setStep] = useState(0);
  const [isRunning, setIsRunning] = useState(true);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const robotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isRunning) return;
    let canceled = false;
    let current = 0;

    const run = async () => {
      const trackWidth = trackRef.current?.clientWidth || 300;
      const stepDistance = Math.floor((trackWidth - 60) / repeats);

      // reset
      if (robotRef.current) robotRef.current.style.transform = 'translateX(0px)';
      setStep(0);

      while (!canceled && current < repeats) {
        current += 1;
        setStep(current);
        const x = current * stepDistance;
        if (robotRef.current) {
          robotRef.current.style.transform = `translateX(${x}px)`;
        }
        await new Promise((r) => setTimeout(r, 600));
      }
      setIsRunning(false);
    };

    run();
    return () => { canceled = true; };
  }, [repeats, isRunning]);

  const replay = () => setIsRunning(true);

  return (
    <div style={{ width: '100%', maxWidth: 520, margin: '0 auto' }}>
      <div
        ref={trackRef}
        style={{
          position: 'relative',
          height: 120,
          borderRadius: 10,
          background: 'linear-gradient(180deg, #f5f7fa 0%, #e4ecf7 100%)',
          overflow: 'hidden',
          border: '1px solid rgba(0,0,0,0.08)'
        }}
        aria-label={`Robot track repeating ${repeats} times`}
      >
        <div
          style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 18, background: 'linear-gradient(0deg,#b0c4de 0%, #d0e2ff 100%)' }}
        />
        {Array.from({ length: repeats + 1 }).map((_, i) => (
          <div key={i} style={{ position: 'absolute', left: `calc(${(i / repeats) * 100}% - 1px)`, top: 0, bottom: 18, width: 2, background: i === 0 ? 'transparent' : 'rgba(0,0,0,0.06)' }} />
        ))}
        <div
          ref={robotRef}
          style={{
            position: 'absolute', bottom: 18, left: 0, width: 48, height: 48,
            transition: 'transform 450ms ease-out', display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}
        >
          {sprite ? (
            <img src={sprite} alt="Robot" style={{ width: 44, height: 44, objectFit: 'contain' }} />
          ) : (
            <span role="img" aria-label="robot" style={{ fontSize: 36 }}>🤖</span>
          )}
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 10 }}>
        <div style={{ fontWeight: 600, color: '#555' }}>Step: {step} / {repeats}</div>
        <button
          onClick={replay}
          disabled={isRunning}
          style={{
            padding: '8px 14px', border: 'none', borderRadius: 8,
            background: isRunning ? '#ccc' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: '#fff', fontWeight: 600,
            cursor: isRunning ? 'not-allowed' : 'pointer', boxShadow: '0 3px 10px rgba(102,126,234,0.25)'
          }}
          aria-label="Replay animation"
        >
          {isRunning ? 'Playing…' : 'Replay'}
        </button>
      </div>
    </div>
  );
};
