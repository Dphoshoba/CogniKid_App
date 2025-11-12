import React, { Suspense, useEffect } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import AppNavigator from './navigation/AppNavigator';
import MainNav from './components/Navigation/MainNav';
import ErrorBoundary from './components/ErrorBoundary';
import { AccessibilityProvider } from './contexts/AccessibilityContext';
import { UserProvider } from './contexts/UserContext';
import { audioContextManager } from './utils/audioContextManager';
import styles from './styles/App.module.css';

const App: React.FC = () => {
  useEffect(() => {
    // Initialize audio context on first user interaction
    const handleUserGesture = () => {
      audioContextManager.initializeAudioContext().catch(() => undefined);
      // Remove event listeners after first interaction
      document.removeEventListener('click', handleUserGesture);
      document.removeEventListener('keydown', handleUserGesture);
      document.removeEventListener('touchstart', handleUserGesture);
    };

    // Add event listeners for user gestures
    document.addEventListener('click', handleUserGesture, true);
    document.addEventListener('keydown', handleUserGesture, true);
    document.addEventListener('touchstart', handleUserGesture, true);

    // Cleanup
    return () => {
      document.removeEventListener('click', handleUserGesture, true);
      document.removeEventListener('keydown', handleUserGesture, true);
      document.removeEventListener('touchstart', handleUserGesture, true);
    };
  }, []);

  return (
    <ErrorBoundary>
      <UserProvider>
        <AccessibilityProvider>
                <Router>
        <MainNav />
        <main className={styles.main}>
          <Suspense fallback={
            <div className={styles.loadingContainer}>
              <h1 className={styles.loadingText}>Loading...</h1>
            </div>
          }>
            <AppNavigator />
          </Suspense>
        </main>
      </Router>
        </AccessibilityProvider>
      </UserProvider>
    </ErrorBoundary>
  );
};


export default App;
