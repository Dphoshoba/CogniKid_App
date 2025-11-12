import React, { useState } from 'react';

const NumberGame: React.FC = () => {
  const [currentNumber, setCurrentNumber] = useState(1);
  const [score, setScore] = useState(0);

  const handleNumberClick = (number: number) => {
    if (number === currentNumber) {
      setScore(prev => prev + 1);
      setCurrentNumber(prev => prev + 1);
    }
  };

  const numbers = Array.from({ length: 10 }, (_, i) => i + 1);

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Number Learning Game</h2>
      <p style={styles.score}>Score: {score}</p>
      <p style={styles.instruction}>Click on number {currentNumber}</p>
      <div style={styles.numbersContainer}>
        {numbers.map(number => (
          <button
            key={number}
            style={{
              ...styles.numberButton,
              backgroundColor: number === currentNumber ? '#4CAF50' : '#007AFF',
            }}
            onClick={() => handleNumberClick(number)}
          >
            <span style={styles.numberText}>{number}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '20px',
    backgroundColor: '#ffffff',
  } as React.CSSProperties,
  title: {
    fontSize: '24px',
    fontWeight: 'bold',
    marginBottom: '20px',
    color: '#333333',
  } as React.CSSProperties,
  score: {
    fontSize: '18px',
    color: '#666666',
    marginBottom: '10px',
  } as React.CSSProperties,
  instruction: {
    fontSize: '16px',
    color: '#333333',
    marginBottom: '20px',
  } as React.CSSProperties,
  numbersContainer: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: '10px',
    justifyContent: 'center',
    maxWidth: '400px',
  } as React.CSSProperties,
  numberButton: {
    width: '60px',
    height: '60px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '8px',
    border: 'none',
    cursor: 'pointer',
  } as React.CSSProperties,
  numberText: {
    color: '#ffffff',
    fontSize: '24px',
    fontWeight: 'bold',
  } as React.CSSProperties,
};

export default NumberGame;