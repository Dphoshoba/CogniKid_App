import React, { useState, useEffect } from 'react';
import styles from '../../styles/Components.module.css';

interface PeekABooAnimationProps {
  isPlaying?: boolean;
  onAnimationComplete?: () => void;
}

const PeekABooAnimation: React.FC<PeekABooAnimationProps> = ({ 
  isPlaying = false, 
  onAnimationComplete 
}) => {
  const [animationPhase, setAnimationPhase] = useState<'visible' | 'hiding' | 'hidden' | 'revealing'>('visible');
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (isPlaying && !isAnimating) {
      startAnimation();
    }
  }, [isPlaying, isAnimating]);

  const startAnimation = () => {
    setIsAnimating(true);
    
    // Phase 1: Face visible
    setAnimationPhase('visible');
    
    setTimeout(() => {
      // Phase 2: Hands covering face
      setAnimationPhase('hiding');
    }, 1000);
    
    setTimeout(() => {
      // Phase 3: Face hidden
      setAnimationPhase('hidden');
    }, 1500);
    
    setTimeout(() => {
      // Phase 4: Face revealed
      setAnimationPhase('revealing');
    }, 2500);
    
    setTimeout(() => {
      // Phase 5: Back to visible
      setAnimationPhase('visible');
      setIsAnimating(false);
      if (onAnimationComplete) {
        onAnimationComplete();
      }
    }, 3000);
  };

  const getAnimationClass = () => {
    switch (animationPhase) {
      case 'visible':
        return styles.faceVisible;
      case 'hiding':
        return styles.faceHiding;
      case 'hidden':
        return styles.faceHidden;
      case 'revealing':
        return styles.faceRevealing;
      default:
        return styles.faceVisible;
    }
  };

  return (
    <div className={styles.peekABooContainer}>
      <div className={`${styles.faceContainer} ${getAnimationClass()}`}>
        <div className={styles.face}>
          <div className={styles.eyes}>
            <div className={styles.eye}></div>
            <div className={styles.eye}></div>
          </div>
          <div className={styles.mouth}></div>
        </div>
        <div className={styles.hands}>
          <div className={styles.handLeft}></div>
          <div className={styles.handRight}></div>
        </div>
      </div>
    </div>
  );
};

export default PeekABooAnimation;









