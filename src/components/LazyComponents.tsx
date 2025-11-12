import React, { Suspense, lazy } from 'react';
import styles from '../styles/Components.module.css';

// Lazy load heavy components
const AdaptiveQuiz = lazy(() => import('./AdaptiveLearning/AdaptiveQuiz'));
const AnalyticsDashboard = lazy(() => import('./AnalyticsDashboard/AnalyticsDashboard'));
const BlockEditor = lazy(() => import('./BlockCoding/BlockEditor'));
const EmotionRecognition = lazy(() => import('./EmotionAI/EmotionRecognition'));
const PatternPredictor = lazy(() => import('./NumberLearning/PatternPredictor'));
const ShapeCanvas = lazy(() => import('./ShapeDrawing/ShapeCanvas'));
const NumberGame = lazy(() => import('./NumberLearning/NumberGame'));
const MemoryCard = lazy(() => import('./MemoryGame/MemoryCard'));
const VirtualLab = lazy(() => import('./VirtualLab/VirtualLab'));
const MusicPlayer = lazy(() => import('./MusicLearning/MusicPlayer'));
const MultiplayerLearning = lazy(() => import('./Multiplayer/MultiplayerLearning'));
const AccessibilitySettings = lazy(() => import('./Accessibility/AccessibilitySettings'));
const UserManual = lazy(() => import('./Manual/UserManual'));
const PremiumOffer = lazy(() => import('./Premium/PremiumOffer'));

// Loading component
const LoadingFallback: React.FC = () => (
  <div className={styles.loadingContainer}>
    <div className={styles.loadingSpinner}></div>
    <span className={styles.loadingText}>Loading...</span>
  </div>
);

// Higher-order component for lazy loading
export const withLazyLoading = <P extends object>(
  Component: React.ComponentType<P>
) => {
  return (props: P) => (
    <Suspense fallback={<LoadingFallback />}>
      <Component {...props} />
    </Suspense>
  );
};

// Lazy components with loading fallback
export const LazyAdaptiveQuiz = withLazyLoading(AdaptiveQuiz);
export const LazyAnalyticsDashboard = withLazyLoading(AnalyticsDashboard);
export const LazyBlockEditor = withLazyLoading(BlockEditor);
export const LazyEmotionRecognition = withLazyLoading(EmotionRecognition);
export const LazyPatternPredictor = withLazyLoading(PatternPredictor);
export const LazyShapeCanvas = withLazyLoading(ShapeCanvas);
export const LazyNumberGame = withLazyLoading(NumberGame);
export const LazyMemoryCard = withLazyLoading(MemoryCard);
export const LazyVirtualLab = withLazyLoading(VirtualLab);
export const LazyMusicPlayer = withLazyLoading(MusicPlayer);
export const LazyMultiplayerLearning = withLazyLoading(MultiplayerLearning);
export const LazyAccessibilitySettings = withLazyLoading(AccessibilitySettings);
export const LazyUserManual = withLazyLoading(UserManual);
export const LazyPremiumOffer = withLazyLoading(PremiumOffer);

// Age-group specific lazy components
export const LazyInfantToddlerDashboard = lazy(() => import('../screens/infant-toddler/Dashboard'));
export const LazyEarlyChildhoodDashboard = lazy(() => import('../screens/early-childhood/Dashboard'));
export const LazyPreTeenDashboard = lazy(() => import('../screens/pre-teen/Dashboard'));
export const LazyTeenAdultDashboard = lazy(() => import('../screens/teen-adult/Dashboard'));
export const LazyParentDashboard = lazy(() => import('../screens/parent/Dashboard'));

// Course components
export const LazyCourseView = lazy(() => import('./Course/CourseView'));
export const LazyCourseCard = lazy(() => import('./Course/CourseCard'));
export const LazyCourseList = lazy(() => import('./Course/CourseList'));

// Service components
export const LazyProgressMonitor = lazy(() => import('./ParentDashboard/ProgressMonitor'));
export const LazyAchievementSystem = lazy(() => import('./Gamification/AchievementSystem'));
export const LazyStoryBuilder = lazy(() => import('./ContentCreation/StoryBuilder'));

const lazyComponents = {
  LazyAdaptiveQuiz,
  LazyAnalyticsDashboard,
  LazyBlockEditor,
  LazyEmotionRecognition,
  LazyPatternPredictor,
  LazyShapeCanvas,
  LazyNumberGame,
  LazyMemoryCard,
  LazyVirtualLab,
  LazyMusicPlayer,
  LazyMultiplayerLearning,
  LazyAccessibilitySettings,
  LazyUserManual,
  LazyPremiumOffer,
  LazyInfantToddlerDashboard,
  LazyEarlyChildhoodDashboard,
  LazyPreTeenDashboard,
  LazyTeenAdultDashboard,
  LazyParentDashboard,
  LazyCourseView,
  LazyCourseCard,
  LazyCourseList,
  LazyProgressMonitor,
  LazyAchievementSystem,
  LazyStoryBuilder,
};

export default lazyComponents;