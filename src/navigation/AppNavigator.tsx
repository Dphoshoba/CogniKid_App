import React from 'react';
import { Routes, Route } from 'react-router-dom';
import AdaptiveQuiz from '../components/AdaptiveLearning/AdaptiveQuiz';
import AnalyticsDashboard from '../components/AnalyticsDashboard/AnalyticsDashboard';
import BlockEditor from '../components/BlockCoding/BlockEditor';
import EmotionRecognition from '../components/EmotionAI/EmotionRecognition';
import PatternPredictor from '../components/NumberLearning/PatternPredictor';
import ShapeCanvas from '../components/ShapeDrawing/ShapeCanvas';
import NumberGame from '../components/NumberLearning/NumberGame';
import MemoryCard from '../components/MemoryGame/MemoryCard';
import VirtualLab from '../components/VirtualLab/VirtualLab';
import MusicPlayer from '../components/MusicLearning/MusicPlayer';
import MultiplayerLearning from '../components/Multiplayer/MultiplayerLearning';
import AccessibilitySettings from '../components/Accessibility/AccessibilitySettings';
import UserManual from '../components/Manual/UserManual';
import PremiumOffer from '../components/Premium/PremiumOffer';
import { courses } from '../data/courses';
import CourseView from '../components/Course/CourseView';
import AgeSelectionScreen from '../screens/AgeSelectionScreen';
import InfantToddlerDashboard from '../screens/infant-toddler/Dashboard';
import EarlyChildhoodDashboard from '../screens/early-childhood/Dashboard';
import PreTeenDashboard from '../screens/pre-teen/Dashboard';
import TeenAdultDashboard from '../screens/teen-adult/Dashboard';
import ParentDashboard from '../screens/parent/Dashboard';
import { debugLog } from '../utils/logger';

const AppNavigator: React.FC = () => {
  const handleComplete = () => {
    debugLog('Activity completed');
  };

  return (
    <Routes>
      <Route path="/" element={<AgeSelectionScreen />} />
      <Route path="/infant-toddler" element={<InfantToddlerDashboard />} />
      <Route path="/early-childhood" element={<EarlyChildhoodDashboard />} />
      <Route path="/pre-teen" element={<PreTeenDashboard />} />
      <Route path="/teen-adult" element={<TeenAdultDashboard />} />
      <Route path="/parent" element={<ParentDashboard />} />
      <Route path="/course/:courseId" element={<CourseView />} />
      <Route path="/course/:courseId/:moduleId" element={<CourseView />} />
      <Route path="/infant-toddler/course/:courseId" element={<CourseView />} />
      <Route path="/early-childhood/course/:courseId" element={<CourseView />} />
      <Route path="/pre-teen/course/:courseId" element={<CourseView />} />
      <Route path="/teen-adult/course/:courseId" element={<CourseView />} />
      {/* Add age-group module deep links to prevent 'No routes matched' when advancing */}
      <Route path="/infant-toddler/course/:courseId/:moduleId" element={<CourseView />} />
      <Route path="/early-childhood/course/:courseId/:moduleId" element={<CourseView />} />
      <Route path="/pre-teen/course/:courseId/:moduleId" element={<CourseView />} />
      <Route path="/teen-adult/course/:courseId/:moduleId" element={<CourseView />} />
      <Route
        path="/adaptive-quiz/:courseId/:moduleId"
        element={
          <AdaptiveQuiz
            courseId="intro-math"
            moduleId="counting-basics"
            course={courses[0]}
            onComplete={handleComplete}
          />
        }
      />
      <Route
        path="/analytics"
        element={<AnalyticsDashboard userId="user123" />}
      />
      <Route path="/block-editor" element={<BlockEditor />} />
      <Route path="/emotion-recognition" element={<EmotionRecognition />} />
      <Route
        path="/pattern-predictor"
        element={
          <PatternPredictor
            difficulty={1}
            onComplete={handleComplete}
          />
        }
      />
      <Route path="/shape-drawing" element={<ShapeCanvas />} />
      <Route path="/number-games" element={<NumberGame />} />
      <Route path="/memory-game" element={<MemoryCard />} />
      <Route
        path="/virtual-lab/:experimentType"
        element={
          <VirtualLab
            experimentType="pendulum"
            difficulty={1}
            onComplete={handleComplete}
          />
        }
      />
      <Route
        path="/music-learning"
        element={
          <MusicPlayer
            difficulty={1}
            onComplete={handleComplete}
          />
        }
      />
      <Route
        path="/multiplayer"
        element={
          <MultiplayerLearning
            subject="math"
            difficulty={1}
            onGameComplete={handleComplete}
          />
        }
      />
      <Route path="/accessibility" element={<AccessibilitySettings />} />
      <Route path="/manual" element={<UserManual />} />
      <Route path="/premium" element={<PremiumOffer />} />
    </Routes>
  );
};

export default AppNavigator;
