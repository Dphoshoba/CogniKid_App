import React from 'react';
import { useNavigate } from 'react-router-dom';

const OnboardingScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <h1 style={styles.title}>Welcome to CogniKid</h1>
        <p style={styles.description}>
          An interactive learning platform that adapts to your child's unique needs and abilities.
          Explore AI-powered educational activities designed for various age groups.
        </p>
        <div style={styles.features}>
          <div style={styles.feature}>
            <h3 style={styles.featureTitle}>Adaptive Learning</h3>
            <p style={styles.featureText}>
              Personalized content that adjusts to your child's learning pace
            </p>
          </div>
          <div style={styles.feature}>
            <h3 style={styles.featureTitle}>AI Integration</h3>
            <p style={styles.featureText}>
              Advanced AI technology to enhance the learning experience
            </p>
          </div>
          <div style={styles.feature}>
            <h3 style={styles.featureTitle}>Progress Tracking</h3>
            <p style={styles.featureText}>
              Monitor your child's development with detailed insights
            </p>
          </div>
        </div>
        <button
          style={styles.button}
          onClick={() => navigate('/age-selection')}
        >
          Get Started
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
    padding: '20px',
  } as React.CSSProperties,
  content: {
    maxWidth: '800px',
    width: '100%',
    backgroundColor: '#ffffff',
    borderRadius: '16px',
    padding: '40px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    textAlign: 'center',
  } as React.CSSProperties,
  title: {
    fontSize: '36px',
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: '20px',
  } as React.CSSProperties,
  description: {
    fontSize: '18px',
    color: '#666666',
    lineHeight: '1.6',
    marginBottom: '40px',
  } as React.CSSProperties,
  features: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '20px',
    marginBottom: '40px',
  } as React.CSSProperties,
  feature: {
    padding: '20px',
    backgroundColor: '#f8f9fa',
    borderRadius: '8px',
  } as React.CSSProperties,
  featureTitle: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: '12px',
  } as React.CSSProperties,
  featureText: {
    fontSize: '16px',
    color: '#666666',
    lineHeight: '1.4',
  } as React.CSSProperties,
  button: {
    backgroundColor: '#007AFF',
    color: '#ffffff',
    fontSize: '18px',
    fontWeight: 'bold',
    padding: '16px 32px',
    borderRadius: '8px',
    border: 'none',
    cursor: 'pointer',
    transition: 'background-color 0.2s ease-in-out',
  } as React.CSSProperties,
};

export default OnboardingScreen;
