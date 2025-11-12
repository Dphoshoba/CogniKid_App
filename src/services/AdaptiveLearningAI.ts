import {
  AdaptiveLearningPath,
  CognitiveSkill,
  IntelligenceType,
  LearningStyle
} from '../types/cognitive-framework';

interface LearningPattern {
  timeOfDay: string[];
  sessionDuration: number;
  preferredActivities: string[];
  challengeThreshold: number;
  errorPatterns: string[];
  successfulStrategies: string[];
}

interface PerformanceMetrics {
  accuracy: number;
  completionTime: number;
  attentionSpan: number;
  errorFrequency: number;
  recoveryRate: number;
  progressionSpeed: number;
}

interface LearningRecommendation {
  activityType: string;
  difficulty: number;
  duration: number;
  scaffoldingLevel: number;
  adaptations: string[];
  prerequisites: string[];
}

class AdaptiveLearningAI {
  private static instance: AdaptiveLearningAI;
  private learningPatterns: Map<string, LearningPattern> = new Map();
  private performanceHistory: Map<string, PerformanceMetrics[]> = new Map();

  private constructor() {}

  static getInstance(): AdaptiveLearningAI {
    if (!AdaptiveLearningAI.instance) {
      AdaptiveLearningAI.instance = new AdaptiveLearningAI();
    }
    return AdaptiveLearningAI.instance;
  }

  async analyzeLearningPattern(
    studentId: string,
    recentActivities: {
      timestamp: Date;
      activity: string;
      duration: number;
      performance: PerformanceMetrics;
    }[]
  ): Promise<LearningPattern> {
    // Analyze temporal patterns
    const timePreferences = this.analyzeTimePreferences(recentActivities);
    
    // Analyze activity preferences
    const activityPreferences = this.analyzeActivityPreferences(recentActivities);
    
    // Determine optimal challenge level
    const challengeThreshold = this.calculateChallengeThreshold(recentActivities);
    
    // Identify successful strategies
    const strategies = this.identifySuccessfulStrategies(recentActivities);

    const pattern: LearningPattern = {
      timeOfDay: timePreferences,
      sessionDuration: this.calculateOptimalDuration(recentActivities),
      preferredActivities: activityPreferences,
      challengeThreshold,
      errorPatterns: this.analyzeErrors(recentActivities),
      successfulStrategies: strategies
    };

    this.learningPatterns.set(studentId, pattern);
    return pattern;
  }

  private analyzeTimePreferences(activities: any[]): string[] {
    // Group activities by time of day and analyze success rates
    const timeSlots = ['morning', 'afternoon', 'evening'];
    return timeSlots.filter(slot => {
      const slotActivities = activities.filter(a => this.getTimeSlot(a.timestamp) === slot);
      return this.calculateSuccessRate(slotActivities) > 0.7;
    });
  }

  private getTimeSlot(timestamp: Date): string {
    const hour = timestamp.getHours();
    if (hour >= 5 && hour < 12) return 'morning';
    if (hour >= 12 && hour < 17) return 'afternoon';
    return 'evening';
  }

  private analyzeActivityPreferences(activities: any[]): string[] {
    // Group activities by type and analyze engagement levels
    const activityTypes = new Map<string, { count: number; success: number }>();
    
    activities.forEach(activity => {
      const current = activityTypes.get(activity.type) || { count: 0, success: 0 };
      activityTypes.set(activity.type, {
        count: current.count + 1,
        success: current.success + (activity.performance.accuracy > 0.7 ? 1 : 0)
      });
    });

    // Return activities with high engagement and success rates
    return Array.from(activityTypes.entries())
      .filter(([_, stats]) => (stats.success / stats.count) > 0.7)
      .map(([type, _]) => type);
  }

  private calculateChallengeThreshold(activities: any[]): number {
    // Analyze performance at different difficulty levels
    const difficultyPerformance = new Map<number, number[]>();
    
    activities.forEach(activity => {
      const performances = difficultyPerformance.get(activity.difficulty) || [];
      performances.push(activity.performance.accuracy);
      difficultyPerformance.set(activity.difficulty, performances);
    });

    // Find optimal difficulty level
    let optimalDifficulty = 1;
    let bestPerformance = 0;

    difficultyPerformance.forEach((performances, difficulty) => {
      const avgPerformance = performances.reduce((a, b) => a + b, 0) / performances.length;
      if (avgPerformance > bestPerformance && avgPerformance < 0.95) {
        bestPerformance = avgPerformance;
        optimalDifficulty = difficulty;
      }
    });

    return optimalDifficulty;
  }

  private calculateOptimalDuration(activities: any[]): number {
    // Analyze performance relative to session duration
    const durationPerformance = activities.map(a => ({
      duration: a.duration,
      performance: a.performance.accuracy
    }));

    // Find duration with best performance
    const grouped = this.groupByDuration(durationPerformance);
    let optimalDuration = 20; // Default duration

    let bestPerformance = 0;
    grouped.forEach((performances, duration) => {
      const avgPerformance = performances.reduce((a, b) => a + b, 0) / performances.length;
      if (avgPerformance > bestPerformance) {
        bestPerformance = avgPerformance;
        optimalDuration = duration;
      }
    });

    return optimalDuration;
  }

  private groupByDuration(data: any[]): Map<number, number[]> {
    const grouped = new Map<number, number[]>();
    data.forEach(({ duration, performance }) => {
      const bucket = Math.floor(duration / 5) * 5; // Group in 5-minute intervals
      const performances = grouped.get(bucket) || [];
      performances.push(performance);
      grouped.set(bucket, performances);
    });
    return grouped;
  }

  private analyzeErrors(activities: any[]): string[] {
    // Identify common error patterns
    const errorPatterns = new Map<string, number>();
    
    activities.forEach(activity => {
      if (activity.errors) {
        activity.errors.forEach((error: string) => {
          errorPatterns.set(error, (errorPatterns.get(error) || 0) + 1);
        });
      }
    });

    // Return most common error patterns
    return Array.from(errorPatterns.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([pattern, _]) => pattern);
  }

  private identifySuccessfulStrategies(activities: any[]): string[] {
    // Analyze strategies used in successful activities
    const successfulActivities = activities.filter(a => a.performance.accuracy > 0.8);
    
    const strategySuccess = new Map<string, number>();
    successfulActivities.forEach(activity => {
      if (activity.strategies) {
        activity.strategies.forEach((strategy: string) => {
          strategySuccess.set(strategy, (strategySuccess.get(strategy) || 0) + 1);
        });
      }
    });

    // Return most effective strategies
    return Array.from(strategySuccess.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([strategy, _]) => strategy);
  }

  private calculateSuccessRate(activities: any[]): number {
    if (activities.length === 0) return 0;
    const successful = activities.filter(a => a.performance.accuracy > 0.7).length;
    return successful / activities.length;
  }

  async generateRecommendations(
    studentId: string,
    currentPath: AdaptiveLearningPath
  ): Promise<LearningRecommendation[]> {
    const pattern = this.learningPatterns.get(studentId);
    if (!pattern) return [];

    // Generate personalized recommendations
    const recommendations: LearningRecommendation[] = [];

    // Consider learning pattern
    const baseRecommendation: LearningRecommendation = {
      activityType: pattern.preferredActivities[0],
      difficulty: pattern.challengeThreshold,
      duration: pattern.sessionDuration,
      scaffoldingLevel: this.calculateScaffoldingLevel(pattern),
      adaptations: this.generateAdaptations(pattern),
      prerequisites: []
    };

    // Adjust for intelligence types
    currentPath.dominantIntelligences.forEach(intelligence => {
      recommendations.push(
        this.adaptForIntelligenceType(baseRecommendation, intelligence)
      );
    });

    // Adjust for learning styles
    currentPath.preferredLearningStyles.forEach(style => {
      recommendations.push(
        this.adaptForLearningStyle(baseRecommendation, style)
      );
    });

    return recommendations;
  }

  private calculateScaffoldingLevel(pattern: LearningPattern): number {
    // Determine appropriate scaffolding based on error patterns and success rate
    const errorFrequency = pattern.errorPatterns.length;
    const successRate = pattern.successfulStrategies.length / 
                       (pattern.successfulStrategies.length + errorFrequency);
    
    if (successRate > 0.8) return 1; // Minimal scaffolding
    if (successRate > 0.6) return 2; // Moderate scaffolding
    return 3; // Maximum scaffolding
  }

  private generateAdaptations(pattern: LearningPattern): string[] {
    const adaptations: string[] = [];

    // Add adaptations based on error patterns
    if (pattern.errorPatterns.length > 0) {
      adaptations.push('Provide additional examples');
      adaptations.push('Break down complex tasks');
    }

    // Add adaptations based on successful strategies
    pattern.successfulStrategies.forEach(strategy => {
      adaptations.push(`Incorporate ${strategy}`);
    });

    return adaptations;
  }

  private adaptForIntelligenceType(
    base: LearningRecommendation,
    intelligence: IntelligenceType
  ): LearningRecommendation {
    const adapted = { ...base };

    switch (intelligence) {
      case 'linguistic':
        adapted.activityType = 'storytelling';
        adapted.adaptations.push('Include verbal explanations');
        break;
      case 'logical-mathematical':
        adapted.activityType = 'problem-solving';
        adapted.adaptations.push('Include pattern recognition');
        break;
      case 'spatial':
        adapted.activityType = 'visual-mapping';
        adapted.adaptations.push('Use diagrams and illustrations');
        break;
      // Add cases for other intelligence types...
    }

    return adapted;
  }

  private adaptForLearningStyle(
    base: LearningRecommendation,
    style: LearningStyle
  ): LearningRecommendation {
    const adapted = { ...base };

    switch (style) {
      case 'visual':
        adapted.adaptations.push('Include visual aids');
        break;
      case 'auditory':
        adapted.adaptations.push('Include audio explanations');
        break;
      case 'kinesthetic':
        adapted.adaptations.push('Include hands-on activities');
        break;
      case 'reading-writing':
        adapted.adaptations.push('Include written exercises');
        break;
    }

    return adapted;
  }
}

export default AdaptiveLearningAI;















