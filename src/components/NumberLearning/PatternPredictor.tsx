import React, { useState, useEffect, useCallback } from 'react';
import styles from '../../styles/Components.module.css';

interface PatternPredictorProps {
  difficulty: number;
  onComplete: (score: number) => void;
}

const PatternPredictor: React.FC<PatternPredictorProps> = ({ difficulty, onComplete }) => {
  const [pattern, setPattern] = useState<number[]>([]);
  const [userAnswer, setUserAnswer] = useState<string>('');
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);

  const generateNewPattern = useCallback(() => {
    const length = Math.floor(difficulty * 3) + 3; // 3-6 numbers based on difficulty
    const step = Math.floor(Math.random() * 3) + 1; // Random step between 1-3
    const start = Math.floor(Math.random() * 10) + 1; // Random start between 1-10

    const newPattern = Array.from({ length }, (_, i) => start + i * step);
    setPattern(newPattern);
    setUserAnswer('');
    setIsCorrect(null);
  }, [difficulty]);

  useEffect(() => {
    generateNewPattern();
  }, [generateNewPattern]);

  const handleSubmit = () => {
    const nextNumber = pattern[pattern.length - 1] + (pattern[1] - pattern[0]);
    const isAnswerCorrect = parseInt(userAnswer) === nextNumber;
    setIsCorrect(isAnswerCorrect);

    if (isAnswerCorrect) {
      const newScore = Math.min(100, score + Math.floor(100 / 5));
      setScore(newScore);
      if (newScore === 100) {
        onComplete(100);
      } else {
        setTimeout(generateNewPattern, 1500);
      }
    } else {
      setTimeout(generateNewPattern, 1500);
    }
  };

  return (
    <div className={styles.container}>
      <h2>Pattern Prediction</h2>
      <div className={styles.pattern}>
        {pattern.map((num, index) => (
          <span key={index} className={styles.number}>{num}</span>
        ))}
        <span className={styles.questionMark}>?</span>
      </div>
      <div className={styles.inputSection}>
        <input
          type="number"
          value={userAnswer}
          onChange={(e) => setUserAnswer(e.target.value)}
          className={styles.input}
          placeholder="What comes next?"
        />
        <button
          onClick={handleSubmit}
          disabled={!userAnswer}
          className={styles.button}
        >
          Submit
        </button>
      </div>
      {isCorrect !== null && (
        <div className={styles.feedback}>
          {isCorrect ? (
            <p className={styles.correct}>Correct! Well done!</p>
          ) : (
            <p className={styles.incorrect}>
              Not quite. The next number should be {pattern[pattern.length - 1] + (pattern[1] - pattern[0])}
            </p>
          )}
        </div>
      )}
      <div className={styles.score}>
        Score: {score}%
      </div>
    </div>
  );
};


export default PatternPredictor; 