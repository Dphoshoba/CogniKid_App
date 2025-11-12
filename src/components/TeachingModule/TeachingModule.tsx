import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: string;
}

interface TeachingModuleProps {
  title: string;
  content: string;
  questions: Question[];
  onComplete?: (score: number) => void;
}

const TeachingModule: React.FC<TeachingModuleProps> = ({
  title,
  content,
  questions,
  onComplete,
}) => {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);

  const handleAnswer = (answer: string) => {
    const isCorrect = answer === questions[currentQuestion].correctAnswer;
    const updatedScore = isCorrect ? score + 1 : score;

    setScore(updatedScore);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      setShowResults(true);
      onComplete?.(updatedScore);
    }
  };

  const handleRetry = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResults(false);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>{title}</h1>
      <div style={styles.content}>
        <p style={styles.text}>{content}</p>
      </div>

      {!showResults ? (
        <div style={styles.questionContainer}>
          <div style={styles.progressBar}>
            <div
              style={{
                ...styles.progressFill,
                width: `${((currentQuestion + 1) / questions.length) * 100}%`,
              }}
            />
          </div>
          <h2 style={styles.questionText}>
            Question {currentQuestion + 1} of {questions.length}
          </h2>
          <p style={styles.questionText}>{questions[currentQuestion].text}</p>
          <div style={styles.optionsContainer}>
            {questions[currentQuestion].options.map((option, index) => (
              <button
                key={index}
                style={styles.optionButton}
                onClick={() => handleAnswer(option)}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div style={styles.resultsContainer}>
          <h2 style={styles.resultsTitle}>Quiz Results</h2>
          <p style={styles.resultsText}>
            You scored {score} out of {questions.length}!
          </p>
          <div style={styles.buttonContainer}>
            <button style={styles.button} onClick={handleRetry}>
              Try Again
            </button>
            <button style={styles.button} onClick={() => navigate(-1)}>
              Back to Dashboard
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '40px 20px',
  } as React.CSSProperties,
  title: {
    fontSize: '32px',
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: '20px',
    textAlign: 'center',
  } as React.CSSProperties,
  content: {
    backgroundColor: '#ffffff',
    borderRadius: '8px',
    padding: '20px',
    marginBottom: '40px',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
  } as React.CSSProperties,
  text: {
    fontSize: '16px',
    lineHeight: '1.6',
    color: '#666666',
    whiteSpace: 'pre-wrap',
  } as React.CSSProperties,
  questionContainer: {
    backgroundColor: '#ffffff',
    borderRadius: '8px',
    padding: '20px',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
  } as React.CSSProperties,
  progressBar: {
    width: '100%',
    height: '8px',
    backgroundColor: '#E0E0E0',
    borderRadius: '4px',
    marginBottom: '20px',
  } as React.CSSProperties,
  progressFill: {
    height: '100%',
    backgroundColor: '#4CAF50',
    borderRadius: '4px',
    transition: 'width 0.3s ease-in-out',
  } as React.CSSProperties,
  questionText: {
    fontSize: '18px',
    color: '#333333',
    marginBottom: '20px',
  } as React.CSSProperties,
  optionsContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  } as React.CSSProperties,
  optionButton: {
    padding: '15px 20px',
    fontSize: '16px',
    backgroundColor: '#007AFF',
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'background-color 0.2s ease-in-out',
  } as React.CSSProperties,
  resultsContainer: {
    backgroundColor: '#ffffff',
    borderRadius: '8px',
    padding: '40px',
    textAlign: 'center',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
  } as React.CSSProperties,
  resultsTitle: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: '20px',
  } as React.CSSProperties,
  resultsText: {
    fontSize: '18px',
    color: '#666666',
    marginBottom: '30px',
  } as React.CSSProperties,
  buttonContainer: {
    display: 'flex',
    justifyContent: 'center',
    gap: '20px',
  } as React.CSSProperties,
  button: {
    padding: '12px 24px',
    fontSize: '16px',
    backgroundColor: '#007AFF',
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'background-color 0.2s ease-in-out',
  } as React.CSSProperties,
};

export default TeachingModule; 