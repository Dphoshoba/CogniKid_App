import React, { useState } from 'react';
import AudioPlayer from './AudioPlayer';
import ImageViewer from './ImageViewer';
import styles from '../../styles/Components.module.css';

interface Sound {
  url: string;
  description: string;
}

interface ExerciseProps {
  question: string;
  options: string[];
  correctAnswer: string;
  feedback: {
    correct: string;
    incorrect: string[];
  };
  explanation: string;
  images?: string[];
  imageAlt?: string;
  sounds?: Sound[];
  onComplete?: (isCorrect: boolean) => void;
}

const Exercise: React.FC<ExerciseProps> = ({
  question,
  options,
  correctAnswer,
  feedback,
  explanation,
  images,
  imageAlt,
  sounds,
  onComplete,
}) => {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const handleAnswerSelect = (answer: string) => {
    setSelectedAnswer(answer);
    const correct = answer === correctAnswer;
    setIsCorrect(correct);
    setShowFeedback(true);
    if (onComplete) {
      onComplete(correct);
    }
  };

  return (
    <div className={styles.container}>
      <h3 className={styles.question}>{question}</h3>
      
      {images && images.length > 0 && (
        <div className={styles.mediaSection}>
          <ImageViewer
            images={images}
            imageAlts={imageAlt ? [imageAlt] : undefined}
          />
        </div>
      )}

      {sounds && sounds.length > 0 && (
        <div className={styles.mediaSection}>
          <AudioPlayer sounds={sounds} />
        </div>
      )}

      <div className={styles.options}>
        {options.map((option) => (
          <button
            key={option}
            onClick={() => handleAnswerSelect(option)}
            className={`${styles.optionButton} ${selectedAnswer === option
              ? isCorrect
                ? styles.correctButton
                : styles.incorrectButton
              : ''}`}
            disabled={showFeedback}
          >
            {option}
          </button>
        ))}
      </div>

      {showFeedback && (
        <div className={styles.feedback}>
          <p className={isCorrect ? styles.correctText : styles.incorrectText}>
            {isCorrect ? feedback.correct : feedback.incorrect[0]}
          </p>
          <p className={styles.explanation}>{explanation}</p>
        </div>
      )}
    </div>
  );
};


export default Exercise;






