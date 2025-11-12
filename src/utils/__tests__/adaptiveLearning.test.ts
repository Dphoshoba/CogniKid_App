import { AdaptiveLearningEngine } from '../adaptiveLearning';

describe('AdaptiveLearningEngine', () => {
  describe('calculatePerformanceScore', () => {
    it('should calculate performance score correctly', () => {
      const metrics = {
        accuracy: 0.8,
        completionTime: 2,
        attemptsCount: 2,
        consistencyScore: 0.9,
      };

      const score = AdaptiveLearningEngine.calculatePerformanceScore(metrics);
      expect(score).toBeGreaterThan(0);
      expect(score).toBeLessThanOrEqual(1);
      expect(typeof score).toBe('number');
    });

    it('should handle perfect performance', () => {
      const metrics = {
        accuracy: 1,
        completionTime: 1,
        attemptsCount: 1,
        consistencyScore: 1,
      };

      const score = AdaptiveLearningEngine.calculatePerformanceScore(metrics);
      expect(score).toBeCloseTo(1, 1);
    });
  });

  describe('adjustDifficulty', () => {
    it('should increase difficulty for high performance', () => {
      const currentDifficulty = 0.5;
      const performanceScore = 0.9;

      const newDifficulty = AdaptiveLearningEngine.adjustDifficulty(
        currentDifficulty,
        performanceScore
      );

      expect(newDifficulty).toBeGreaterThan(currentDifficulty);
      expect(newDifficulty).toBeLessThanOrEqual(1);
    });

    it('should decrease difficulty for low performance', () => {
      const currentDifficulty = 0.5;
      const performanceScore = 0.6;

      const newDifficulty = AdaptiveLearningEngine.adjustDifficulty(
        currentDifficulty,
        performanceScore
      );

      expect(newDifficulty).toBeLessThan(currentDifficulty);
      expect(newDifficulty).toBeGreaterThanOrEqual(0);
    });

    it('should maintain difficulty for moderate performance', () => {
      const currentDifficulty = 0.5;
      const performanceScore = 0.75;

      const newDifficulty = AdaptiveLearningEngine.adjustDifficulty(
        currentDifficulty,
        performanceScore
      );

      expect(newDifficulty).toBe(currentDifficulty);
    });
  });

  describe('generateNextChallenge', () => {
    const mockProfile = {
      userId: 'test-user',
      currentLevel: 2,
      strengths: ['math', 'logic'],
      weaknesses: ['memory', 'speed'],
      preferredLearningStyle: 'visual' as const,
      adaptiveLevel: 0.5,
    };

    const mockPerformance = {
      accuracy: 0.8,
      completionTime: 2,
      attemptsCount: 2,
      consistencyScore: 0.9,
    };

    it('should generate a valid challenge', () => {
      const challenge = AdaptiveLearningEngine.generateNextChallenge(
        mockProfile,
        mockPerformance
      );

      expect(challenge).toHaveProperty('id');
      expect(challenge).toHaveProperty('type');
      expect(challenge).toHaveProperty('difficulty');
      expect(challenge).toHaveProperty('concepts');
      expect(challenge.concepts).toBeInstanceOf(Array);
    });

    it('should consider learning style', () => {
      const challenge = AdaptiveLearningEngine.generateNextChallenge(
        mockProfile,
        mockPerformance
      );

      expect(challenge.type).toBe('visual_puzzle');
    });
  });

  describe('updateLearningProfile', () => {
    const mockProfile = {
      userId: 'test-user',
      currentLevel: 2,
      strengths: ['math', 'logic'],
      weaknesses: ['memory', 'speed'],
      preferredLearningStyle: 'visual' as const,
      adaptiveLevel: 0.5,
    };

    const mockPerformanceHistory = [
      {
        accuracy: 0.9,
        completionTime: 1.5,
        attemptsCount: 1,
        consistencyScore: 0.95,
      },
      {
        accuracy: 0.85,
        completionTime: 2,
        attemptsCount: 2,
        consistencyScore: 0.9,
      },
    ];

    it('should update profile based on performance history', () => {
      const updatedProfile = AdaptiveLearningEngine.updateLearningProfile(
        mockProfile,
        mockPerformanceHistory
      );

      expect(updatedProfile.currentLevel).toBeGreaterThanOrEqual(mockProfile.currentLevel);
      expect(updatedProfile.adaptiveLevel).toBeDefined();
      expect(updatedProfile.strengths).toBeInstanceOf(Array);
      expect(updatedProfile.weaknesses).toBeInstanceOf(Array);
    });

    it('should maintain profile structure', () => {
      const updatedProfile = AdaptiveLearningEngine.updateLearningProfile(
        mockProfile,
        mockPerformanceHistory
      );

      expect(Object.keys(updatedProfile)).toEqual(Object.keys(mockProfile));
    });
  });

  describe('generatePersonalizedFeedback', () => {
    const mockProfile = {
      userId: 'test-user',
      currentLevel: 2,
      strengths: ['math'],
      weaknesses: ['memory'],
      preferredLearningStyle: 'visual' as const,
      adaptiveLevel: 0.5,
    };

    it('should provide encouraging feedback for good performance', () => {
      const performance = {
        accuracy: 0.9,
        completionTime: 1.5,
        attemptsCount: 1,
        consistencyScore: 0.95,
      };

      const feedback = AdaptiveLearningEngine.generatePersonalizedFeedback(
        mockProfile,
        performance
      );

      expect(feedback).toContain('Excellent');
    });

    it('should provide constructive feedback for poor performance', () => {
      const performance = {
        accuracy: 0.5,
        completionTime: 4,
        attemptsCount: 5,
        consistencyScore: 0.4,
      };

      const feedback = AdaptiveLearningEngine.generatePersonalizedFeedback(
        mockProfile,
        performance
      );

      expect(feedback).toContain('review');
    });
  });
}); 