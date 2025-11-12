import React, { useState } from 'react';

interface Emotion {
  id: string;
  name: string;
  description: string;
  examples: string[];
}

const emotions: Emotion[] = [
  {
    id: 'happy',
    name: 'Happy',
    description: 'Feeling or showing pleasure or contentment.',
    examples: ['Smiling', 'Laughing', 'Jumping with joy'],
  },
  {
    id: 'sad',
    name: 'Sad',
    description: 'Feeling or showing sorrow; unhappy.',
    examples: ['Crying', 'Frowning', 'Looking down'],
  },
  {
    id: 'angry',
    name: 'Angry',
    description: 'Feeling or showing strong annoyance, displeasure, or hostility.',
    examples: ['Frowning', 'Crossed arms', 'Red face'],
  },
  {
    id: 'surprised',
    name: 'Surprised',
    description: 'Feeling or showing astonishment or shock.',
    examples: ['Wide eyes', 'Open mouth', 'Raised eyebrows'],
  },
];

const EmotionRecognition: React.FC = () => {
  const [selectedEmotion, setSelectedEmotion] = useState<Emotion | null>(null);
  const [userInput, setUserInput] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleEmotionSelect = (emotion: Emotion) => {
    setSelectedEmotion(emotion);
    setFeedback(null);
  };

  const handleSubmit = () => {
    if (!selectedEmotion || !userInput.trim()) return;

    const examples = selectedEmotion.examples.map(ex => ex.toLowerCase());
    const input = userInput.toLowerCase();

    const hasMatchingExample = examples.some(ex => input.includes(ex));
    
    setFeedback(
      hasMatchingExample
        ? "Great job! You've correctly identified the emotion!"
        : "Try again! Think about how this emotion might look or feel."
    );
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Emotion Recognition</h1>
        <p style={styles.subtitle}>Learn to identify and understand different emotions</p>

        <div style={styles.emotionsGrid}>
          {emotions.map(emotion => (
            <button
              key={emotion.id}
              style={{
                ...styles.emotionCard,
                ...(selectedEmotion?.id === emotion.id && styles.selectedEmotion),
              }}
              onClick={() => handleEmotionSelect(emotion)}
            >
              <h3 style={styles.emotionName}>{emotion.name}</h3>
              <p style={styles.emotionDescription}>{emotion.description}</p>
            </button>
          ))}
        </div>

        {selectedEmotion && (
          <div style={styles.interactionSection}>
            <h2 style={styles.sectionTitle}>
              How would you recognize someone feeling {selectedEmotion.name.toLowerCase()}?
            </h2>
            <textarea
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              style={styles.textarea}
              placeholder="Describe how you might recognize this emotion..."
              rows={4}
            />
            <button
              style={styles.submitButton}
              onClick={handleSubmit}
              disabled={!userInput.trim()}
            >
              Check Answer
            </button>
            {feedback && (
              <p style={{
                ...styles.feedback,
                color: feedback.includes('Great') ? '#4CAF50' : '#f44336',
              }}>
                {feedback}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '40px 20px',
    maxWidth: '1000px',
    margin: '0 auto',
  } as React.CSSProperties,
  card: {
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    padding: '32px',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
  } as React.CSSProperties,
  title: {
    fontSize: '32px',
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: '12px',
    textAlign: 'center',
  } as React.CSSProperties,
  subtitle: {
    fontSize: '18px',
    color: '#666666',
    marginBottom: '32px',
    textAlign: 'center',
  } as React.CSSProperties,
  emotionsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '20px',
    marginBottom: '32px',
  } as React.CSSProperties,
  emotionCard: {
    padding: '20px',
    backgroundColor: '#f8f9fa',
    borderRadius: '8px',
    border: '2px solid transparent',
    cursor: 'pointer',
    transition: 'all 0.2s ease-in-out',
  } as React.CSSProperties,
  selectedEmotion: {
    backgroundColor: '#e3f2fd',
    borderColor: '#007AFF',
  } as React.CSSProperties,
  emotionName: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: '8px',
  } as React.CSSProperties,
  emotionDescription: {
    fontSize: '14px',
    color: '#666666',
    lineHeight: '1.4',
  } as React.CSSProperties,
  interactionSection: {
    marginTop: '32px',
    padding: '24px',
    backgroundColor: '#f8f9fa',
    borderRadius: '8px',
  } as React.CSSProperties,
  sectionTitle: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: '16px',
  } as React.CSSProperties,
  textarea: {
    width: '100%',
    padding: '12px',
    fontSize: '16px',
    border: '2px solid #e9ecef',
    borderRadius: '8px',
    resize: 'vertical',
    minHeight: '100px',
    marginBottom: '16px',
    fontFamily: 'inherit',
  } as React.CSSProperties,
  submitButton: {
    width: '100%',
    padding: '16px',
    fontSize: '18px',
    backgroundColor: '#007AFF',
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'background-color 0.2s ease-in-out',
  } as React.CSSProperties,
  feedback: {
    fontSize: '16px',
    fontWeight: 'bold',
    marginTop: '16px',
    padding: '12px',
    borderRadius: '8px',
    backgroundColor: '#ffffff',
    textAlign: 'center',
  } as React.CSSProperties,
};

export default EmotionRecognition;
