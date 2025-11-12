import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Course, Stage } from '../../types/courses';
import styles from '../../styles/Components.module.css';

interface ModuleProgress {
  completed: boolean;
  score: number;
}

interface LearningPathViewProps {
  course: Course;
  moduleProgress: Record<string, ModuleProgress>;
}

const LearningPathView: React.FC<LearningPathViewProps> = ({ course, moduleProgress }) => {
  const navigate = useNavigate();

  const isStageUnlocked = (stage: Stage): boolean => {
    // First stage is always unlocked
    if (!stage.unlockCriteria || !stage.unlockCriteria.requiredStages) {
      return true;
    }

    // Check if required stages are completed
    const allRequiredStagesCompleted = stage.unlockCriteria.requiredStages.every(stageId => {
      const requiredStage = course.learningPath.stages.find(s => s.id === stageId);
      if (!requiredStage) return false;
      return requiredStage.modules.every(moduleId => moduleProgress[moduleId]?.completed);
    });

    if (!allRequiredStagesCompleted) return false;

    // Check minimum score requirement
    if (stage.unlockCriteria.minimumScore) {
      const totalScore = Object.values(moduleProgress).reduce((sum, progress) => sum + progress.score, 0);
      return totalScore >= stage.unlockCriteria.minimumScore;
    }

    return true;
  };

  const getStageProgress = (stage: Stage): number => {
    if (!stage.modules.length) return 0;

    const completedModules = stage.modules.filter(
      moduleId => moduleProgress[moduleId]?.completed
    ).length;

    return (completedModules / stage.modules.length) * 100;
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Learning Path</h2>
      <div className={styles.stages}>
        {course.learningPath.stages.map((stage: Stage) => {
          const isUnlocked = isStageUnlocked(stage);
          const stageProgress = getStageProgress(stage);

          return (
            <div
              key={stage.id}
              className={`${styles.stage} ${!isUnlocked ? styles.lockedStage : ''}`}
              onClick={() => {
                if (isUnlocked && stage.modules.length > 0) {
                  navigate(`/course/${course.id}/${stage.modules[0]}`);
                }
              }}
            >
              <h3 className={styles.stageTitle}>{stage.title}</h3>
              <p className={styles.stageDescription}>{stage.description}</p>
              <div className={styles.progressBar}>
                <div
                  className={styles.progressFill}
                  style={{ width: `${stageProgress}%` }}
                />
              </div>
              <p className={styles.progressText}>{Math.round(stageProgress)}% Complete</p>
              {!isUnlocked && (
                <div className={styles.lockOverlay}>
                  <span className={styles.lockIcon}>🔒</span>
                  <p className={styles.lockText}>Complete previous stages to unlock</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};


export default LearningPathView; 