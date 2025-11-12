import React from 'react';
import { useNavigate } from 'react-router-dom';
import './FloatingNavBar.css';

interface FloatingNavBarProps {
  onBack?: () => void;
  onNext?: () => void;
  canGoBack?: boolean;
  canGoNext?: boolean;
  showHome?: boolean;
  nextLabel?: string;
}

const FloatingNavBar: React.FC<FloatingNavBarProps> = ({
  onBack,
  onNext,
  canGoBack = true,
  canGoNext = true,
  showHome = true,
  nextLabel = 'Next',
}) => {
  const navigate = useNavigate();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigate(-1);
    }
  };

  const handleNext = () => {
    if (onNext) {
      onNext();
    }
  };

  const handleHome = () => {
    navigate('/');
  };

  return (
    <nav className="floating-nav-bar" role="navigation" aria-label="Floating navigation">
      <button
        className={`nav-button nav-back ${!canGoBack ? 'disabled' : ''}`}
        onClick={handleBack}
        disabled={!canGoBack}
        aria-label="Go back"
      >
        <span className="nav-icon">←</span>
        <span className="nav-text">Back</span>
      </button>

      {showHome && (
        <button
          className="nav-button nav-home"
          onClick={handleHome}
          aria-label="Go to home"
        >
          <span className="nav-icon">🏠</span>
        </button>
      )}

      <button
        className={`nav-button nav-next ${!canGoNext ? 'disabled' : ''}`}
        onClick={handleNext}
        disabled={!canGoNext}
        aria-label="Go next"
      >
        <span className="nav-text">{nextLabel}</span>
        <span className="nav-icon">→</span>
      </button>
    </nav>
  );
};

export default FloatingNavBar;

