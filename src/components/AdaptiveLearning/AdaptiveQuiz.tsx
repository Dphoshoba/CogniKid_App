import React, { useState } from 'react';
import { Course } from '../../types/courses';
import styles from '../../styles/Components.module.css';

interface AdaptiveQuizProps {
  courseId: string;
  moduleId: string;
  course: Course;
  onComplete: (score: number) => void;
}

const AdaptiveQuiz: React.FC<AdaptiveQuizProps> = ({ courseId, moduleId, course, onComplete }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);

  const handleAnswerSelect = (answer: string) => {
    if (!isAnswered) {
      setSelectedAnswer(answer);
    }
  };

  const handleSubmit = () => {
    if (selectedAnswer === null) return;

    setIsAnswered(true);
    setShowFeedback(true);

    const currentModule = course.modules.find(m => m.id === moduleId);
    if (!currentModule?.content.exercises) return;

    const currentQuestion = currentModule.content.exercises[currentQuestionIndex];
    if (selectedAnswer === currentQuestion.correctAnswer) {
      setScore(prev => prev + 1);
    }

    setTimeout(() => {
      if (currentModule.content.exercises && currentQuestionIndex < currentModule.content.exercises.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
        setSelectedAnswer(null);
        setIsAnswered(false);
        setShowFeedback(false);
      } else if (currentModule.content.exercises) {
        const finalScore = Math.round((score + (selectedAnswer === currentQuestion.correctAnswer ? 1 : 0)) / currentModule.content.exercises.length * 100);
        onComplete(finalScore);
      }
    }, 2000);
  };

  const currentModule = course.modules.find(m => m.id === moduleId);
  if (!currentModule?.content?.exercises || currentModule.content.exercises.length === 0) {
    return <div>No exercises found for this module.</div>;
  }

  const currentQuestion = currentModule.content.exercises[currentQuestionIndex];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Question {currentQuestionIndex + 1} of {currentModule.content.exercises.length}</h2>
        <div className={styles.score}>Score: {score}</div>
      </div>

      <div className={styles.question}>
        <p>{currentQuestion.question}</p>
        <div className={styles.options}>
          {currentQuestion.options && currentQuestion.options.map((option, index) => (
            <button
              key={index}
              className={`${styles.option} ${selectedAnswer === option ? styles.selectedOption : ''} ${isAnswered && option === currentQuestion.correctAnswer ? styles.correctOption : ''} ${isAnswered && selectedAnswer === option && option !== currentQuestion.correctAnswer ? styles.incorrectOption : ''}`}
              onClick={() => handleAnswerSelect(option)}
              disabled={isAnswered}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {showFeedback && (
        <div className={styles.feedback}>
          {selectedAnswer === currentQuestion.correctAnswer ? (
            <p className={styles.correct}>{currentQuestion.feedback.correct}</p>
          ) : (
            <p className={styles.incorrect}>{currentQuestion.feedback.incorrect[0]}</p>
          )}
          <p className={styles.explanation}>{currentQuestion.explanation}</p>
        </div>
      )}

      <button
        className={styles.submitButton}
        onClick={handleSubmit}
        disabled={selectedAnswer === null || isAnswered}
      >
        Submit Answer
      </button>
    </div>
  );
};


export default AdaptiveQuiz;
