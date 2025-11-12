import {
  AdaptiveLearningEngine,
  LearningProfile,
  PerformanceMetrics
} from '../adaptiveLearning';

const createPerformanceMetrics = (overrides: Partial<PerformanceMetrics> = {}): PerformanceMetrics => ({
  accuracy: 0.85,
  completionTime: 2,
  attemptsCount: 1,
  consistencyScore: 0.9,
  engagementLevel: 0.75,
  cognitiveLoad: 0.45,
  ...overrides
});

const createLearningProfile = (overrides: Partial<LearningProfile> = {}): LearningProfile => {
  const now = Date.now();
  return {
    userId: 'test-user',
    currentLevel: 4,
    strengths: {},
    weaknesses: {},
    preferredLearningStyle: 'visual',
    adaptiveLevel: 0.5,
    knowledgeGraph: {
      fractions: {
        mastery: 0.6,
        confidence: 0.5,
        retention: 0.9,
        lastReviewed: new Date(now - 2 * 24 * 60 * 60 * 1000)
      },
      geometry: {
        mastery: 0.4,
        confidence: 0.35,
        retention: 0.7,
        lastReviewed: new Date(now - 4 * 24 * 60 * 60 * 1000)
      },
      algebra: {
        mastery: 0.8,
        confidence: 0.75,
        retention: 0.85,
        lastReviewed: new Date(now - 1 * 24 * 60 * 60 * 1000)
      }
    },
    learningPatterns: {
      timeOfDay: 'afternoon',
      sessionLength: 30,
      focusDuration: 18,
      breakFrequency: 8
    },
    ...overrides
  };
};

describe('AdaptiveLearningEngine', () => {
  describe('calculatePerformanceScore', () => {
    it('returns a normalized score between 0 and 1', () => {
      const metrics = createPerformanceMetrics();
      const score = AdaptiveLearningEngine.calculatePerformanceScore(metrics);

      expect(score).toBeGreaterThan(0);
      expect(score).toBeLessThanOrEqual(1);
    });

    it('rewards excellent performance', () => {
      const metrics = createPerformanceMetrics({
        accuracy: 0.98,
        completionTime: 1,
        attemptsCount: 1,
        consistencyScore: 0.97,
        engagementLevel: 0.9,
        cognitiveLoad: 0.35
      });

      const score = AdaptiveLearningEngine.calculatePerformanceScore(metrics);
      expect(score).toBeGreaterThan(0.8);
    });
  });

  describe('adjustDifficulty', () => {
    it('increases difficulty when performance and engagement are high', () => {
      const metrics = createPerformanceMetrics({
        accuracy: 0.95,
        completionTime: 1.2,
        attemptsCount: 1,
        cognitiveLoad: 0.4,
        engagementLevel: 0.8
      });

      const score = AdaptiveLearningEngine.calculatePerformanceScore(metrics);
      const newDifficulty = AdaptiveLearningEngine.adjustDifficulty(
        0.5,
        score,
        metrics.engagementLevel,
        metrics.cognitiveLoad
      );

      expect(newDifficulty).toBeGreaterThan(0.5);
      expect(newDifficulty).toBeLessThanOrEqual(1);
    });

    it('reduces difficulty when performance is low or cognitive load is high', () => {
      const metrics = createPerformanceMetrics({
        accuracy: 0.6,
        completionTime: 5,
        attemptsCount: 4,
        engagementLevel: 0.4,
        cognitiveLoad: 0.9
      });

      const score = AdaptiveLearningEngine.calculatePerformanceScore(metrics);
      const newDifficulty = AdaptiveLearningEngine.adjustDifficulty(
        0.6,
        score,
        metrics.engagementLevel,
        metrics.cognitiveLoad
      );

      expect(newDifficulty).toBeLessThan(0.6);
      expect(newDifficulty).toBeGreaterThanOrEqual(0);
    });
  });

  describe('generateNextChallenge', () => {
    const profile = createLearningProfile();
    const previousPerformance = createPerformanceMetrics();
    const context = {
      timeOfDay: '18:30',
      sessionLength: 25,
      priorKnowledge: { fractions: 0.6 },
      learningObjectives: ['fractions', 'geometry']
    };

    let randomSpy: jest.SpyInstance<number, []>;

    beforeEach(() => {
      randomSpy = jest.spyOn(Math, 'random').mockReturnValue(0.05);
    });

    afterEach(() => {
      randomSpy.mockRestore();
    });

    it('returns a challenge with personalized fields', () => {
      const challenge = AdaptiveLearningEngine.generateNextChallenge(
        profile,
        previousPerformance,
        context
      );

      expect(challenge.id).toMatch(/challenge-/);
      expect(typeof challenge.difficulty).toBe('number');
      expect(challenge.difficulty).toBeGreaterThanOrEqual(0);
      expect(challenge.difficulty).toBeLessThanOrEqual(1);
      expect(challenge.concepts.length).toBeGreaterThan(0);
      expect(challenge.personalizationFactors).toBeDefined();
    });

    it('aligns challenge type with preferred learning style', () => {
      const challenge = AdaptiveLearningEngine.generateNextChallenge(
        profile,
        previousPerformance,
        context
      );

      const visualTypes = [
        'interactive_visualization',
        'diagram_analysis',
        'video_based',
        'mixed_challenge'
      ];
      expect(visualTypes).toContain(challenge.type);
    });
  });

  describe('updateLearningProfile', () => {
    const profile = createLearningProfile();
    const performanceHistory = [
      createPerformanceMetrics({ accuracy: 0.9, consistencyScore: 0.95 }),
      createPerformanceMetrics({ accuracy: 0.82, consistencyScore: 0.88 })
    ];

    it('updates knowledge graph and adaptive level', () => {
      const updated = AdaptiveLearningEngine.updateLearningProfile(
        profile,
        performanceHistory,
        ['fractions']
      );

      expect(updated.adaptiveLevel).toBeGreaterThanOrEqual(0);
      expect(updated.adaptiveLevel).toBeLessThanOrEqual(1);
      expect(updated.knowledgeGraph.fractions.mastery).toBeGreaterThanOrEqual(
        profile.knowledgeGraph.fractions.mastery
      );
      expect(updated.learningPatterns).toEqual(profile.learningPatterns);
      expect(updated.strengths).toBeDefined();
      expect(updated.weaknesses).toBeDefined();
    });
  });

  describe('generatePersonalizedFeedback', () => {
    it('celebrates mastery when performance is strong', () => {
      const profile = createLearningProfile({
        weaknesses: { geometry: 0.6 }
      });
      const performance = createPerformanceMetrics({
        accuracy: 0.97,
        consistencyScore: 0.96,
        engagementLevel: 0.8,
        cognitiveLoad: 0.35
      });

      const feedback = AdaptiveLearningEngine.generatePersonalizedFeedback(
        profile,
        performance,
        'interactive_visualization'
      );

      expect(feedback).toContain("Excellent work! You've mastered these concepts.");
    });

    it('suggests additional practice when performance is weak', () => {
      const profile = createLearningProfile({
        weaknesses: { geometry: 0.7 }
      });
      const performance = createPerformanceMetrics({
        accuracy: 0.5,
        completionTime: 5,
        attemptsCount: 4,
        consistencyScore: 0.4,
        engagementLevel: 0.45,
        cognitiveLoad: 0.85
      });

      const feedback = AdaptiveLearningEngine.generatePersonalizedFeedback(
        profile,
        performance,
        'text_based'
      );

      expect(feedback).toContain("Let's work on these concepts with a different approach.");
      expect(feedback).toContain('focus on improving your understanding of geometry');
    });
  });
});