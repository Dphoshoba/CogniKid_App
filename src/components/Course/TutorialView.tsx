import React, { useState } from 'react';
import { Tutorial } from '../../types/courses';
import styles from '../../styles/Components.module.css';

interface TutorialViewProps {
  tutorial: Tutorial;
  onComplete: (completed: boolean) => void;
}

const TutorialView: React.FC<TutorialViewProps> = ({ tutorial, onComplete }) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);

  const currentStep = tutorial.steps[currentStepIndex];
  const currentCheckpoint = tutorial.checkpoints?.find(cp =>
    cp?.requirements?.every(req => completedSteps.includes(req))
  );

  const handleStepComplete = (stepId: string) => {
    if (!completedSteps.includes(stepId)) {
      const newCompletedSteps = [...completedSteps, stepId];
      setCompletedSteps(newCompletedSteps);

      // Check if all steps are completed
      if (newCompletedSteps.length === tutorial.steps.length) {
        onComplete(true);
      }
    }
  };

  const handleNextStep = () => {
    handleStepComplete(currentStep.id);
    if (currentStepIndex < tutorial.steps.length - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(currentStepIndex - 1);
    }
  };

  if (!tutorial || !tutorial.steps || tutorial.steps.length === 0) {
    return (
      <div className={styles.container}>
        <p>No steps available for this tutorial.</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.progress}>
        <div className={styles.progressBar}>
          <div
            className={styles.progressFill}
            style={{ width: `${(completedSteps.length / tutorial.steps.length) * 100}%` }}
          />
        </div>
        <span className={styles.progressText}>
          Step {currentStepIndex + 1} of {tutorial.steps.length}
        </span>
      </div>

      <div className={styles.content}>
        <h2 className={styles.stepTitle}>{currentStep.title}</h2>
        <div className={styles.stepContent}>
          {currentStep.content.split('\n').map((paragraph, index) => (
            <p key={index} className={styles.paragraph}>
              {paragraph}
            </p>
          ))}
        </div>

        {currentStep.hints && currentStep.hints.length > 0 && (
          <div className={styles.hints}>
            <h3 className={styles.hintsTitle}>Hints</h3>
            <ul className={styles.hintsList}>
              {currentStep.hints.map((hint, index) => (
                <li key={index} className={styles.hint}>
                  {hint}
                </li>
              ))}
            </ul>
          </div>
        )}

        {currentCheckpoint && (
          <div className={styles.checkpoint}>
            <h3 className={styles.checkpointTitle}>Checkpoint Reached!</h3>
            {currentCheckpoint.reward && (
              <p className={styles.reward}>Reward: {currentCheckpoint.reward}</p>
            )}
          </div>
        )}

        <div className={styles.navigation}>
          <button
            className={`${styles.button} ${currentStepIndex > 0 ? styles.visible : styles.hidden}`}
            onClick={handlePrevStep}
          >
            Previous
          </button>
          <button
            className={`${styles.button} ${styles.nextButton}`}
            onClick={handleNextStep}
          >
            {currentStepIndex === tutorial.steps.length - 1 ? 'Complete' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  );
};


export default TutorialView;
