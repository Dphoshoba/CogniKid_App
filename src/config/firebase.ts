// Simplified Firebase configuration for demo purposes
// In a production app, you would install and configure the actual Firebase packages
import { debugLog } from '../utils/logger';

export const initializeFirebase = () => {
  debugLog('Firebase initialized (demo mode)');
};

export const signInAnonymously = async () => {
  try {
    // Simulate anonymous sign-in for demo
    const mockUser = {
      uid: 'demo-user-' + Math.random().toString(36).substr(2, 9),
      isAnonymous: true,
    };
    debugLog('Anonymous sign-in successful (demo mode)');
    return mockUser;
  } catch (error) {
    console.error('Anonymous sign-in error:', error);
    throw error;
  }
};

export const createUserProfile = async (userId: string, userData: any) => {
  try {
    // Simulate creating user profile
    debugLog('User profile created (demo mode):', { userId, userData });
  } catch (error) {
    console.error('Error creating user profile:', error);
    throw error;
  }
};

export const updateLearningProgress = async (userId: string, progressData: any) => {
  try {
    // Simulate updating learning progress
    debugLog('Learning progress updated (demo mode):', { userId, progressData });
  } catch (error) {
    console.error('Error updating learning progress:', error);
    throw error;
  }
};

export const getUserProfile = async (userId: string) => {
  try {
    // Simulate fetching user profile
    const mockProfile = {
      id: userId,
      name: 'Demo User',
      age: 5,
      learningLevel: 'beginner',
      createdAt: new Date().toISOString(),
    };
    debugLog('User profile fetched (demo mode):', mockProfile);
    return mockProfile;
  } catch (error) {
    console.error('Error fetching user profile:', error);
    throw error;
  }
};
