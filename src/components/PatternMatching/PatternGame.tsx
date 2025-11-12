import React, { useState, useEffect } from 'react';

interface Shape {
  id: number;
  type: string;
  color: string;
}

const PatternGame: React.FC = () => {
  const [pattern, setPattern] = useState<Shape[]>([]);
  const [userPattern, setUserPattern] = useState<Shape[]>([]);
  const [score, setScore] = useState(0);
  const [isShowingPattern, setIsShowingPattern] = useState(false);

  const shapes: Shape[] = [
    { id: 1, type: 'circle', color: '#FF0000' },
    { id: 2, type: 'square', color: '#00FF00' },
    { id: 3, type: 'triangle', color: '#0000FF' },
  ];

  useEffect(() => {
    generateNewPattern();
  }, []);

  const generateNewPattern = () => {
    const newPattern = Array.from({ length: score + 3 }, (_, index) => {
      const shape = shapes[Math.floor(Math.random() * shapes.length)];
      return { ...shape, id: Date.now() + index };
    });
    setPattern(newPattern);
    setUserPattern([]);
    showPattern();
  };

  const showPattern = () => {
    setIsShowingPattern(true);
    setTimeout(() => {
      setIsShowingPattern(false);
    }, (score + 3) * 1000);
  };

  const handleShapeClick = (shape: Shape) => {
    if (isShowingPattern) return;

    const newUserPattern = [...userPattern, shape];
    setUserPattern(newUserPattern);

    const isCorrect = newUserPattern.every(
      (s, i) => s.type === pattern[i].type && s.color === pattern[i].color
    );

    if (!isCorrect) {
      alert('Game Over! Score: ' + score);
      setScore(0);
      generateNewPattern();
      return;
    }

    if (newUserPattern.length === pattern.length) {
      setScore(prev => prev + 1);
      setTimeout(generateNewPattern, 1000);
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Pattern Matching Game</h2>
      <p style={styles.score}>Score: {score}</p>
      <p style={styles.instruction}>
        {isShowingPattern ? 'Watch the pattern...' : 'Repeat the pattern!'}
      </p>
      <div style={styles.shapesContainer}>
        {shapes.map((shape) => (
          <button
            key={shape.id}
            style={{
              ...styles.shapeButton,
              backgroundColor: shape.color,
              borderRadius: shape.type === 'circle' ? '50%' : '8px',
            }}
            onClick={() => handleShapeClick(shape)}
            disabled={isShowingPattern}
            aria-label={`${shape.type} shape`}
          />
        ))}
      </div>
      <div style={styles.patternContainer}>
        {(isShowingPattern ? pattern : userPattern).map((shape) => (
          <div
            key={shape.id}
            style={{
              ...styles.patternShape,
              backgroundColor: shape.color,
              borderRadius: shape.type === 'circle' ? '50%' : '8px',
            }}
            role="img"
            aria-label={`${shape.type} shape`}
          />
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
  shapesContainer: {
    display: 'flex',
    flexDirection: 'row',
    gap: '20px',
    marginBottom: '40px',
  } as React.CSSProperties,
  shapeButton: {
    width: '60px',
    height: '60px',
    border: 'none',
    cursor: 'pointer',
    transition: 'transform 0.2s ease-in-out',
    ':hover': {
      transform: 'scale(1.1)',
    },
  } as React.CSSProperties,
  patternContainer: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: '10px',
    justifyContent: 'center',
    maxWidth: '400px',
  } as React.CSSProperties,
  patternShape: {
    width: '40px',
    height: '40px',
  } as React.CSSProperties,
};

export default PatternGame; 