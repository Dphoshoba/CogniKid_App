import React, { useEffect, useRef } from 'react';
import { useAccessibility } from '../contexts/AccessibilityContext';
import styles from '../styles/Components.module.css';

interface AccessibleExerciseProps {
  id: string;
  title: string;
  description: string;
  children: React.ReactNode;
  onInteraction?: (elementId: string) => void;
}

const AccessibleExercise: React.FC<AccessibleExerciseProps> = ({
  id,
  title,
  description,
  children,
  onInteraction
}) => {
  const { screenReader, highContrast, fontSize } = useAccessibility();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Set up keyboard navigation
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const target = e.target as HTMLElement;
        if (target.getAttribute('role') === 'button') {
          onInteraction?.(target.id);
        }
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('keypress', handleKeyPress);
      return () => container.removeEventListener('keypress', handleKeyPress);
    }
  }, [onInteraction]);

  const containerClassName = `${styles.container} ${highContrast ? styles.highContrast : ''}`;
  const titleClassName = `${styles.title} ${fontSize === 'large' ? styles.largeFont : ''}`;
  const descriptionClassName = `${styles.description} ${fontSize === 'large' ? styles.largeFont : ''}`;

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label={title}
      className={containerClassName}
      tabIndex={0}
    >
      <h2 id={`${id}-title`} className={titleClassName}>
        {title}
      </h2>
      <p id={`${id}-description`} className={descriptionClassName}>
        {description}
      </p>
      <div className={styles.content}>
        {children}
        {screenReader && (
          <div className={styles.screenReaderText} aria-live="polite">
            {description}
          </div>
        )}
      </div>
    </div>
  );
};

export default AccessibleExercise;






