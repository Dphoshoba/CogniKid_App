import React, { useState, useEffect, useRef } from 'react';
import FloatingNavBar from './FloatingNavBar';
import { loadImageAsBlob } from '../../utils/imageLoader';
import './ModernQuizCard.css';

interface ModernQuizCardProps {
  question: string;
  options: string[];
  correctAnswer: string;
  feedback: {
    correct: string;
    incorrect: string[];
  };
  explanation?: string;
  onAnswer: (isCorrect: boolean) => void;
  onNext?: () => void;
  onBack?: () => void;
  currentQuestion?: number;
  totalQuestions?: number;
  images?: string[];
  imageAlt?: string;
}

const ModernQuizCard: React.FC<ModernQuizCardProps> = ({
  question,
  options,
  correctAnswer,
  feedback,
  explanation,
  onAnswer,
  onNext,
  onBack,
  currentQuestion = 1,
  totalQuestions = 1,
  images,
  imageAlt,
}) => {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [imageUrl, setImageUrl] = useState<string>('');
  const blobUrlRef = useRef<string | null>(null);

  useEffect(() => {
    if (!images || images.length === 0) {
      setImageUrl('');
      return;
    }

    let mounted = true;

    loadImageAsBlob(images[0]).then(result => {
      if (mounted) {
        setImageUrl(result.url);
        if (result.isBlob) {
          blobUrlRef.current = result.url;
        }
      }
    });

    return () => {
      mounted = false;
      if (blobUrlRef.current) {
        URL.revokeObjectURL(blobUrlRef.current);
        blobUrlRef.current = null;
      }
    };
  }, [images]);

  const progress = (currentQuestion / totalQuestions) * 100;

  const handleSelectAnswer = (answer: string) => {
    if (showFeedback) return;
    
    setSelectedAnswer(answer);
    const correct = answer === correctAnswer;
    setIsCorrect(correct);
    setShowFeedback(true);
    
    setTimeout(() => {
      onAnswer(correct);
    }, 500);
  };

  const handleNext = () => {
    if (onNext && showFeedback) {
      setSelectedAnswer(null);
      setShowFeedback(false);
      onNext();
    }
  };

  return (
    <div className="modern-quiz-container">
      {/* Progress Bar */}
      <div className="quiz-progress-bar">
        <div 
          className="quiz-progress-fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Question Card */}
      <div className="quiz-card">
        {images && images.length > 0 && (
          <div className="quiz-image-container">
            <img 
              src={imageUrl || images[0]} 
              alt={imageAlt || question}
              className="quiz-image"
            />
          </div>
        )}
        
        <h2 className="quiz-question">{question}</h2>
        
        <div className="quiz-options">
          {options.map((option, index) => {
            const isSelected = selectedAnswer === option;
            const isCorrectOption = option === correctAnswer;
            const showCorrect = showFeedback && isCorrectOption;
            const showIncorrect = showFeedback && isSelected && !isCorrectOption;
            
            return (
              <button
                key={index}
                className={`quiz-option-button ${
                  isSelected ? 'selected' : ''
                } ${
                  showCorrect ? 'correct' : ''
                } ${
                  showIncorrect ? 'incorrect' : ''
                }`}
                onClick={() => handleSelectAnswer(option)}
                disabled={showFeedback}
              >
                {option}
              </button>
            );
          })}
        </div>

        {showFeedback && (
          <div className={`quiz-feedback ${isCorrect ? 'feedback-correct' : 'feedback-incorrect'}`}>
            <div className="feedback-icon">
              {isCorrect ? '🎉' : '💡'}
            </div>
            <p className="feedback-text">
              {isCorrect ? feedback.correct : feedback.incorrect[0]}
            </p>
            {explanation && (
              <p className="feedback-explanation">{explanation}</p>
            )}
          </div>
        )}
      </div>

      {/* Floating Navigation Bar */}
      <FloatingNavBar
        onBack={onBack}
        onNext={handleNext}
        canGoNext={showFeedback}
        showHome={true}
      />
    </div>
  );
};

export default ModernQuizCard;

