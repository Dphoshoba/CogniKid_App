import { Progress, Course, Module, Quiz, Project, Skill } from '../types/courses';
import { Exercise } from '../types/exercises';
import { LearningAnalytics, AnalyticsFilters } from '../types/analytics';
import { CognitiveSkill, CognitiveStage, IntelligenceType, LearningStyle } from '../types/cognitive-framework';

/**
 * Unified Learning Service
 * 
 * This service consolidates all learning-related functionality:
 * - Progress tracking
 * - Analytics
 * - Adaptive learning
 * - Assessment
 * - Content delivery
 */
export class UnifiedLearningService {
  private static instance: UnifiedLearningService;
  private progressData: Map<string, Progress> = new Map();
  private analyticsData: Map<string, LearningAnalytics> = new Map();
  private learningPaths: Map<string, any> = new Map();

  private constructor() {
    this.initializeSampleData();
  }

  static getInstance(): UnifiedLearningService {
    if (!UnifiedLearningService.instance) {
      UnifiedLearningService.instance = new UnifiedLearningService();
    }
    return UnifiedLearningService.instance;
  }

  // ===== PROGRESS TRACKING =====

  async getProgress(userId: string, courseId: string): Promise<Progress | undefined> {
    const key = `${userId}-${courseId}`;
    return this.progressData.get(key);
  }

  async updateProgress(
    userId: string, 
    courseId: string, 
    moduleId: string, 
    data: Partial<Progress>
  ): Promise<Progress> {
    const key = `${userId}-${courseId}`;
    const existingProgress = this.progressData.get(key);

    const updatedProgress: Progress = {
      userId,
      courseId,
      moduleId,
      completed: false,
      score: 0,
      lastAttempt: new Date(),
      attempts: 0,
      exercises: {},
      quizzes: {},
      projects: {},
      skills: {},
      rewards: {},
      ...existingProgress,
      ...data,
    };

    this.progressData.set(key, updatedProgress);
    
    // Update analytics
    await this.updateAnalytics(userId, courseId, updatedProgress);
    
    return updatedProgress;
  }

  async completeExercise(
    userId: string,
    courseId: string,
    moduleId: string,
    exercise: Exercise,
    score: number
  ): Promise<Progress> {
    const key = `${userId}-${courseId}`;
    const progress = this.progressData.get(key);

    const exerciseData = {
      completed: true,
      score,
      attempts: (progress?.exercises[exercise.id]?.attempts || 0) + 1,
      lastAttempt: new Date(),
      answers: progress?.exercises[exercise.id]?.answers || {},
    };

    const updatedExercises = {
      ...progress?.exercises,
      [exercise.id]: exerciseData,
    };

    return this.updateProgress(userId, courseId, moduleId, {
      exercises: updatedExercises,
      score: this.calculateOverallScore(progress, updatedExercises),
    });
  }

  async completeQuiz(
    userId: string,
    courseId: string,
    moduleId: string,
    quiz: Quiz,
    answers: Record<string, number | number[]>,
    score: number
  ): Promise<Progress> {
    const key = `${userId}-${courseId}`;
    const progress = this.progressData.get(key);

    const quizData = {
      completed: true,
      score,
      attempts: (progress?.quizzes[quiz.id]?.attempts || 0) + 1,
      lastAttempt: new Date(),
      answers,
    };

    const updatedQuizzes = {
      ...progress?.quizzes,
      [quiz.id]: quizData,
    };

    return this.updateProgress(userId, courseId, moduleId, {
      quizzes: updatedQuizzes,
      score: this.calculateOverallScore(progress, undefined, updatedQuizzes),
    });
  }

  // ===== ANALYTICS =====

  async getAnalytics(userId: string, courseId?: string): Promise<LearningAnalytics | null> {
    const key = courseId ? `${userId}-${courseId}` : userId;
    return this.analyticsData.get(key) || null;
  }

  async getFilteredAnalytics(filters: AnalyticsFilters): Promise<LearningAnalytics[]> {
    const allAnalytics = Array.from(this.analyticsData.values());
    
    return allAnalytics.filter(analytics => {
      if (filters.timeRange !== '7d') {
        // In real implementation, would check dates
        return true;
      }

      if (filters.subject !== 'all') {
        return analytics.skillProgression.some(skill => skill.category === filters.subject);
      }

      return true;
    });
  }

  private async updateAnalytics(userId: string, courseId: string, progress: Progress): Promise<void> {
    const key = `${userId}-${courseId}`;
    const existingAnalytics = this.analyticsData.get(key);

    const updatedAnalytics: LearningAnalytics = {
      userId,
      courseId,
      summary: {
        totalTime: 0, // Calculate from activity history or use a default
        completedModules: Object.keys(progress.exercises).length,
        averageScore: progress.score,
      },
      skillProgression: this.calculateSkillProgression(progress),
      activityHistory: existingAnalytics?.activityHistory || [],
      performanceMetrics: this.calculatePerformanceMetrics(progress),
    };

    this.analyticsData.set(key, updatedAnalytics);
  }

  // ===== ADAPTIVE LEARNING =====

  async initializeLearningPath(
    studentId: string,
    initialAssessment: {
      stage: CognitiveStage;
      intelligences: IntelligenceType[];
      learningStyles: LearningStyle[];
      skillLevels: Record<CognitiveSkill, number>;
    }
  ): Promise<any> {
    const newPath = {
      id: `path_${studentId}_${Date.now()}`,
      studentId,
      currentStage: initialAssessment.stage,
      dominantIntelligences: initialAssessment.intelligences,
      preferredLearningStyles: initialAssessment.learningStyles,
      skillLevels: initialAssessment.skillLevels,
      completedObjectives: [],
      currentObjectives: [],
      adaptationHistory: [],
      recommendations: {
        nextObjectives: [],
        focusAreas: [],
        suggestedActivities: []
      }
    };

    this.learningPaths.set(studentId, newPath);
    return newPath;
  }

  async getPersonalizedRecommendations(userId: string): Promise<string[]> {
    const path = this.learningPaths.get(userId);
    if (!path) return [];

    const focusAreas = Object.entries(path.skillLevels)
      .filter(([_, level]) => (level as number) < 0.7)
      .map(([skill]) => skill);

    return [
      'Interactive storytelling with visual aids',
      'Pattern recognition games with physical objects',
      'Musical memory exercises',
      'Collaborative problem-solving activities'
    ];
  }

  // ===== ASSESSMENT =====

  async generateAssessment(
    userId: string,
    courseId: string,
    moduleId: string
  ): Promise<{
    questions: any[];
    difficulty: number;
    timeLimit: number;
  }> {
    const progress = await this.getProgress(userId, courseId);
    const difficulty = this.calculateDifficulty(progress);
    
    return {
      questions: this.generateQuestions(difficulty),
      difficulty,
      timeLimit: this.calculateTimeLimit(difficulty),
    };
  }

  // ===== HELPER METHODS =====

  private calculateOverallScore(
    progress: Progress | undefined,
    updatedExercises?: Record<string, any>,
    updatedQuizzes?: Record<string, any>
  ): number {
    const exercises = updatedExercises || progress?.exercises || {};
    const quizzes = updatedQuizzes || progress?.quizzes || {};

    const exerciseScores = Object.values(exercises).map((e: any) => e.score);
    const quizScores = Object.values(quizzes).map((q: any) => q.score);
    const allScores = [...exerciseScores, ...quizScores];

    if (allScores.length === 0) return 0;
    return Math.round(allScores.reduce((a, b) => a + b, 0) / allScores.length);
  }

  private calculateSkillProgression(progress: Progress): any[] {
    return Object.entries(progress.skills).map(([id, skill]) => ({
      id,
      name: id, // Use the skill ID as name since the skill object doesn't have name/category
      category: 'general',
      mastery: skill.progress / 100,
    }));
  }

  private calculatePerformanceMetrics(progress: Progress): any {
    const scores = [
      ...Object.values(progress.exercises).map((e: any) => e.score),
      ...Object.values(progress.quizzes).map((q: any) => q.score),
    ];

    return {
      excellent: scores.filter(s => s >= 90).length,
      good: scores.filter(s => s >= 70 && s < 90).length,
      fair: scores.filter(s => s >= 50 && s < 70).length,
      needsImprovement: scores.filter(s => s < 50).length,
    };
  }

  private calculateDifficulty(progress: Progress | undefined): number {
    if (!progress) return 1;
    const avgScore = progress.score;
    if (avgScore >= 80) return 3;
    if (avgScore >= 60) return 2;
    return 1;
  }

  private generateQuestions(difficulty: number): any[] {
    // Simplified question generation
    return Array.from({ length: 5 }, (_, i) => ({
      id: `q${i + 1}`,
      question: `Question ${i + 1} (Difficulty: ${difficulty})`,
      options: ['Option A', 'Option B', 'Option C', 'Option D'],
      correctAnswer: 0,
    }));
  }

  private calculateTimeLimit(difficulty: number): number {
    return difficulty * 5; // 5 minutes per difficulty level
  }

  private initializeSampleData(): void {
    // Initialize with sample analytics data
    this.analyticsData.set('user123', {
      userId: 'user123',
      courseId: 'intro-math',
      summary: {
        totalTime: 12,
        completedModules: 3,
        averageScore: 85,
      },
      skillProgression: [
        {
          id: 'basic-math',
          name: 'Basic Mathematics',
          category: 'math',
          mastery: 0.8,
        },
        {
          id: 'problem-solving',
          name: 'Problem Solving',
          category: 'cognitive',
          mastery: 0.7,
        },
      ],
      activityHistory: [
        { date: '2024-03-01', duration: 30 },
        { date: '2024-03-02', duration: 45 },
      ],
      performanceMetrics: {
        excellent: 5,
        good: 8,
        fair: 3,
        needsImprovement: 1,
      },
    });
  }
}

export default UnifiedLearningService;
