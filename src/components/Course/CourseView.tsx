import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Course, Module } from '../../types/courses';
import { courses } from '../../data/courses';
import { useUser } from '../../contexts/UserContext';
import LearningPathView from './LearningPathView';
import InteractiveExercise from './InteractiveExercise';
import TutorialView from './TutorialView';
import FloatingNavBar from '../common/FloatingNavBar';
import styles from '../../styles/Components.module.css';
import './CourseView.css';

interface CourseViewProps {
  onModuleComplete?: (moduleId: string, score: number) => void;
}

interface ModuleProgress {
  completed: boolean;
  score: number;
}

const CourseView: React.FC<CourseViewProps> = ({ onModuleComplete }) => {
  const { courseId = '', moduleId = '' } = useParams();
  const navigate = useNavigate();
  const { user } = useUser();
  const [course, setCourse] = useState<Course | null>(null);
  const [moduleProgress, setModuleProgress] = useState<Record<string, ModuleProgress>>({});
  const [exerciseIndex, setExerciseIndex] = useState<number>(0);
  const [exerciseScores, setExerciseScores] = useState<number[]>([]);
  const exerciseScoresRef = useRef<number[]>([]);

  useEffect(() => {
    const selectedCourse = courses.find(c => c.id === courseId);
    if (selectedCourse) {
      // Check if course is premium and user doesn't have access
      if (selectedCourse.difficulty === 'advanced' && !user?.isPremium) {
        // Redirect to premium page
        navigate('/premium');
        return;
      }
      setCourse(selectedCourse);
      setExerciseIndex(0);
      setExerciseScores([]);
      exerciseScoresRef.current = [];
    } else {
      console.error(`Course with id ${courseId} not found`);
    }
  }, [courseId, user?.isPremium, navigate]);

  const moduleToRender = course?.modules.find(m => m.id === moduleId) || null;

  useEffect(() => {
    if (moduleToRender?.content?.exercises?.length) {
      const initialScores = new Array(moduleToRender.content.exercises.length).fill(0);
      setExerciseScores(initialScores);
      exerciseScoresRef.current = initialScores;
    } else {
      setExerciseScores([]);
      exerciseScoresRef.current = [];
    }
    setExerciseIndex(0);
  }, [moduleToRender?.id, moduleToRender?.content?.exercises?.length]);

  const handleModuleComplete = (completedModuleId: string, score: number) => {
    setModuleProgress(prev => ({
      ...prev,
      [completedModuleId]: { completed: true, score }
    }));

    if (onModuleComplete) {
      onModuleComplete(completedModuleId, score);
    }

    if (course) {
      const completedModuleIndex = course.modules.findIndex(m => m.id === completedModuleId);
      if (completedModuleIndex > -1 && completedModuleIndex < course.modules.length - 1) {
        const nextModule = course.modules[completedModuleIndex + 1];
        const agePrefix =
          course.ageGroup === 'infant-toddler' ? '/infant-toddler' :
          course.ageGroup === 'early-childhood' ? '/early-childhood' :
          course.ageGroup === 'pre-teen' ? '/pre-teen' :
          course.ageGroup === 'teen-adult' ? '/teen-adult' : '';
        navigate(`${agePrefix}/course/${course.id}/${nextModule.id}`);
      } else {
        const agePrefix =
          course.ageGroup === 'infant-toddler' ? '/infant-toddler' :
          course.ageGroup === 'early-childhood' ? '/early-childhood' :
          course.ageGroup === 'pre-teen' ? '/pre-teen' :
          course.ageGroup === 'teen-adult' ? '/teen-adult' : '';
        navigate(agePrefix || '/');
      }
    }
  };

  const handleAdvance = () => {
    if (moduleToRender?.type === 'interactive' && moduleToRender.content?.exercises) {
      const nextIndex = exerciseIndex + 1;
      if (nextIndex < moduleToRender.content.exercises.length) {
        setExerciseIndex(nextIndex);
      } else {
        const scores = exerciseScoresRef.current.length ? exerciseScoresRef.current : exerciseScores;
        const completedScores = scores.filter(score => typeof score === 'number' && !Number.isNaN(score));
        const totalScore = completedScores.length > 0
          ? Math.round(completedScores.reduce((sum, score) => sum + score, 0) / completedScores.length)
          : 0;
        handleModuleComplete(moduleToRender.id, totalScore);
        setExerciseScores([]);
        exerciseScoresRef.current = [];
      }
    }
  };

  const handleExerciseComplete = (score: number) => {
    if (!moduleToRender?.content?.exercises?.length) {
      return;
    }
    setExerciseScores(prevScores => {
      if (!prevScores.length) {
        const seeded = new Array(moduleToRender.content.exercises!.length).fill(0);
        seeded[exerciseIndex] = score;
        exerciseScoresRef.current = seeded;
        return seeded;
      }
      const updated = [...prevScores];
      const index = Math.min(exerciseIndex, updated.length - 1);
      updated[index] = score;
      exerciseScoresRef.current = updated;
      return updated;
    });
  };

  const navigateToAgeHome = () => {
    const agePrefix =
      course?.ageGroup === 'infant-toddler' ? '/infant-toddler' :
      course?.ageGroup === 'early-childhood' ? '/early-childhood' :
      course?.ageGroup === 'pre-teen' ? '/pre-teen' :
      course?.ageGroup === 'teen-adult' ? '/teen-adult' : '';
    navigate(agePrefix || '/');
  };

  const handleNextExercise = () => {
    if (
      moduleToRender?.type === 'interactive' &&
      moduleToRender.content?.exercises &&
      exerciseIndex < moduleToRender.content.exercises.length - 1
    ) {
      handleAdvance();
    } else {
      navigateToAgeHome();
    }
  };

  const handleBackExercise = () => {
    if (exerciseIndex > 0) {
      setExerciseIndex(exerciseIndex - 1);
    }
  };

  const handleBackToCourse = () => {
    if (course) {
      const agePrefix = getAgeGroupRoute();
      navigate(`${agePrefix}/course/${course.id}`);
    }
  };

  const handleNextModule = () => {
    if (course && moduleToRender) {
      const currentIndex = course.modules.findIndex(m => m.id === moduleToRender.id);
      if (currentIndex < course.modules.length - 1) {
        const nextModule = course.modules[currentIndex + 1];
        const agePrefix = getAgeGroupRoute();
        navigate(`${agePrefix}/course/${course.id}/${nextModule.id}`);
      } else {
        navigateToAgeHome();
      }
    }
  };

  const renderModuleContent = (module: Module) => {
    console.log('Rendering module:', module);
    console.log('Module content:', module.content);
    console.log('Module lesson:', module.content?.lesson);
    
    if (!module.content) {
      return <div className={styles.error}><p>Content not available</p></div>;
    }

    switch (module.type) {
      case 'interactive':
        if (module.content.exercises && module.content.exercises.length > 0) {
          const exercise = module.content.exercises[exerciseIndex];
          const totalExercises = module.content.exercises.length;
          const hasMoreExercises = exerciseIndex < totalExercises - 1;
          return (
            <>
              <InteractiveExercise
                exercise={{ 
                  ...exercise, 
                  onAdvance: handleAdvance, 
                  moduleContent: module.content,
                  ageGroup: course?.ageGroup || 'early-childhood'
                } as any}
                onComplete={handleExerciseComplete}
                currentExercise={exerciseIndex + 1}
                totalExercises={totalExercises}
                onNext={handleNextExercise}
                onBack={handleBackExercise}
              />
              <FloatingNavBar
                onBack={exerciseIndex > 0 ? handleBackExercise : handleBackToCourse}
                onNext={handleNextExercise}
                canGoBack={true}
                canGoNext={true}
                showHome={true}
                nextLabel={hasMoreExercises ? 'Next' : 'Home'}
              />
            </>
          );
        }
        return <div className={styles.error}><p>No exercises found for this module.</p></div>;

      case 'lesson':
        if (module.content.tutorial) {
          const hasNextModule = course ? (course.modules.findIndex(m => m.id === module.id) < course.modules.length - 1) : false;
          return (
            <>
              <TutorialView
                tutorial={module.content.tutorial}
                onComplete={completed => handleModuleComplete(module.id, completed ? 100 : 0)}
              />
              <FloatingNavBar
                onBack={handleBackToCourse}
                onNext={hasNextModule ? handleNextModule : navigateToAgeHome}
                canGoBack={true}
                canGoNext={true}
                showHome={true}
                nextLabel={hasNextModule ? 'Next' : 'Home'}
              />
            </>
          );
        }
        return <div className={styles.error}><p>No tutorial found for this module.</p></div>;

      case 'project':
        if (module.content.project) {
          const { project } = module.content;
          const hasNextModule = course ? (course.modules.findIndex(m => m.id === module.id) < course.modules.length - 1) : false;
          return (
            <>
              <div className={styles.theory}>
                <div className={styles.theoryContent}>
                  <h3>Project: {module.title}</h3>
                  <p>{project.description}</p>
                  <h4>Requirements:</h4>
                  <ul>
                    {project.requirements.map((req, index) => <li key={index}>{req}</li>)}
                  </ul>
                  <h4>Rubric:</h4>
                  <ul>
                    {project.rubric?.map((item, index) => (
                      <li key={index}>{item.criterion} - {item.points} points</li>
                    ))}
                  </ul>
                  <button className={styles.button} onClick={() => handleModuleComplete(module.id, 100)}>
                    Complete Project
                  </button>
                </div>
              </div>
              <FloatingNavBar
                onBack={handleBackToCourse}
                onNext={hasNextModule ? handleNextModule : navigateToAgeHome}
                canGoBack={true}
                canGoNext={true}
                showHome={true}
                nextLabel={hasNextModule ? 'Next' : 'Home'}
              />
            </>
          );
        }
        return <div className={styles.error}><p>No project found for this module.</p></div>;

      default:
        return <div className={styles.error}><p>Unknown module type.</p></div>;
    }
  };

  // Show premium gate if course is premium and user doesn't have access
  if (course && course.difficulty === 'advanced' && !user?.isPremium) {
    return (
      <div className={styles.loading}>
        <div className={styles.premiumGate}>
          <h2>Premium Course Locked</h2>
          <p>This course requires a premium membership to access.</p>
          <button 
            className={styles.button}
            onClick={() => navigate('/premium')}
          >
            Upgrade to Premium
          </button>
          <button 
            className={styles.button}
            onClick={() => navigate(-1)}
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className={styles.loading}>
        <p>Loading course...</p>
      </div>
    );
  }

  const getAgeGroupRoute = () => {
    if (!course) return '';
    return course.ageGroup === 'infant-toddler' ? '/infant-toddler' :
           course.ageGroup === 'early-childhood' ? '/early-childhood' :
           course.ageGroup === 'pre-teen' ? '/pre-teen' :
           course.ageGroup === 'teen-adult' ? '/teen-adult' : '';
  };

  const handleStartCourse = () => {
    if (course && course.modules.length > 0) {
      const firstModule = course.modules[0];
      const agePrefix = getAgeGroupRoute();
      navigate(`${agePrefix}/course/${course.id}/${firstModule.id}`);
    }
  };

  const handleModuleSelect = (moduleId: string) => {
    const agePrefix = getAgeGroupRoute();
    navigate(`${agePrefix}/course/${course.id}/${moduleId}`);
  };

  const handleBack = () => {
    const agePrefix = getAgeGroupRoute();
    navigate(agePrefix || '/');
  };

  // Show module selection when no module is selected
  if (!moduleToRender) {
    return (
      <div className="course-view-container">
        <div className="course-view-header">
          <h1>{course.title}</h1>
          <p>{course.description}</p>
          {course.prerequisites.length > 0 && (
            <div className="prerequisites-section">
              <h3>Prerequisites:</h3>
              <ul>
                {course.prerequisites.map((prerequisite, index) => (
                  <li key={index}>• {prerequisite}</li>
                ))}
              </ul>
            </div>
          )}
          
          {/* Start Course Button */}
          <div className="start-course-section">
            <button 
              className="start-course-button"
              onClick={handleStartCourse}
            >
              <span className="start-icon">🚀</span>
              <span>Start Course</span>
            </button>
            <p className="start-hint">Begin with the first module</p>
          </div>
        </div>

        {/* Module Selection Cards */}
        {course.modules && course.modules.length > 0 && (
          <div className="modules-section">
            <h2 className="modules-title">Course Modules</h2>
            <div className="modules-grid">
              {course.modules.map((module, index) => {
                const isCompleted = moduleProgress[module.id]?.completed;
                const moduleScore = moduleProgress[module.id]?.score || 0;
                
                return (
                  <button
                    key={module.id}
                    className={`module-card ${isCompleted ? 'completed' : ''}`}
                    onClick={() => handleModuleSelect(module.id)}
                  >
                    <div className="module-number">{index + 1}</div>
                    <h3 className="module-card-title">{module.title}</h3>
                    <p className="module-card-description">
                      {module.content?.theory 
                        ? module.content.theory.substring(0, 100) + '...'
                        : `Explore ${module.title}`}
                    </p>
                    {isCompleted && (
                      <div className="module-completed-badge">
                        ✓ Completed ({moduleScore}%)
                      </div>
                    )}
                    <div className="module-arrow">→</div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Floating Navigation Bar */}
        <FloatingNavBar
          onBack={handleBack}
          onNext={handleStartCourse}
          canGoBack={true}
          canGoNext={course.modules.length > 0}
          showHome={true}
        />
      </div>
    );
  }

  // Render module content when a module is selected
  return (
    <div className="course-view-container">
      <div className="module-content-wrapper">
        {moduleToRender.content?.theory && (
          <div className="theory-card">
            <h3>Overview</h3>
            <p>
              {moduleToRender.content.theory}
            </p>
          </div>
        )}
        {renderModuleContent(moduleToRender)}
      </div>
    </div>
  );
};


export default CourseView;
