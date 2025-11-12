export interface PerformanceMetrics {
  accuracy: number;
  completionTime: number;
  attemptsCount: number;
  consistencyScore: number;
  engagementLevel: number;
  cognitiveLoad: number;
}

export interface LearningProfile {
  userId: string;
  currentLevel: number;
  strengths: Record<string, number>; // Skill ID to proficiency level
  weaknesses: Record<string, number>; // Skill ID to gap level
  preferredLearningStyle: 'visual' | 'auditory' | 'kinesthetic' | 'reading-writing';
  adaptiveLevel: number;
  knowledgeGraph: Record<string, {
    mastery: number;
    confidence: number;
    retention: number;
    lastReviewed: Date;
  }>;
  learningPatterns: {
    timeOfDay: 'morning' | 'afternoon' | 'evening';
    sessionLength: number;
    focusDuration: number;
    breakFrequency: number;
  };
}

export interface Challenge {
  id: string;
  type: string;
  difficulty: number;
  concepts: string[];
  prerequisites: string[];
  estimatedTime: number;
  engagementScore: number;
  cognitiveLoad: number;
  personalizationFactors: {
    learningStyleWeight: number;
    knowledgeGapWeight: number;
    engagementWeight: number;
    challengeWeight: number;
  };
}

export class AdaptiveLearningEngine {
  private static readonly DIFFICULTY_THRESHOLD = 0.7;
  private static readonly MASTERY_THRESHOLD = 0.85;
  private static readonly RETENTION_DECAY_RATE = 0.1; // 10% decay per day without review
  private static readonly ENGAGEMENT_THRESHOLD = 0.6;
  private static readonly COGNITIVE_LOAD_OPTIMAL = 0.7;

  static calculatePerformanceScore(metrics: PerformanceMetrics): number {
    const weights = {
      accuracy: 0.3,
      completionTime: 0.15,
      attemptsCount: 0.15,
      consistencyScore: 0.2,
      engagementLevel: 0.1,
      cognitiveLoad: 0.1, // Lower cognitive load is better
    };

    // Normalize cognitive load (invert since lower is better)
    const normalizedCognitiveLoad = 1 - Math.min(metrics.cognitiveLoad, 1);

    return (
      metrics.accuracy * weights.accuracy +
      (1 / Math.max(metrics.completionTime, 1)) * weights.completionTime +
      (1 / Math.max(metrics.attemptsCount, 1)) * weights.attemptsCount +
      metrics.consistencyScore * weights.consistencyScore +
      metrics.engagementLevel * weights.engagementLevel +
      normalizedCognitiveLoad * weights.cognitiveLoad
    );
  }

  static adjustDifficulty(
    currentDifficulty: number,
    performanceScore: number,
    engagementLevel: number,
    cognitiveLoad: number
  ): number {
    // Base adjustment on performance
    let newDifficulty = currentDifficulty;
    
    if (performanceScore > this.MASTERY_THRESHOLD) {
      newDifficulty = Math.min(currentDifficulty + 0.2, 1);
    } else if (performanceScore < this.DIFFICULTY_THRESHOLD) {
      newDifficulty = Math.max(currentDifficulty - 0.1, 0);
    }

    // Adjust based on engagement
    if (engagementLevel < this.ENGAGEMENT_THRESHOLD) {
      // Reduce difficulty if engagement is low, regardless of performance
      newDifficulty = Math.max(newDifficulty - 0.1, 0);
    }

    // Adjust based on cognitive load
    if (cognitiveLoad > this.COGNITIVE_LOAD_OPTIMAL) {
      // Reduce difficulty if cognitive load is too high
      newDifficulty = Math.max(newDifficulty - 0.15, 0);
    } else if (cognitiveLoad < this.COGNITIVE_LOAD_OPTIMAL * 0.5) {
      // Increase difficulty if cognitive load is too low (under-challenged)
      newDifficulty = Math.min(newDifficulty + 0.1, 1);
    }

    return newDifficulty;
  }

  static generateNextChallenge(
    profile: LearningProfile,
    previousPerformance: PerformanceMetrics,
    context: {
      timeOfDay: string;
      sessionLength: number;
      priorKnowledge: Record<string, number>;
      learningObjectives: string[];
    }
  ): Challenge {
    const performanceScore = this.calculatePerformanceScore(previousPerformance);
    const newDifficulty = this.adjustDifficulty(
      profile.adaptiveLevel,
      performanceScore,
      previousPerformance.engagementLevel,
      previousPerformance.cognitiveLoad
    );

    // Calculate knowledge gaps and prioritize concepts
    const knowledgeGaps = this.calculateKnowledgeGaps(profile.knowledgeGraph);
    const highPriorityConcepts = this.identifyHighPriorityConcepts(
      knowledgeGaps,
      context.learningObjectives,
      profile.knowledgeGraph
    );

    // Determine optimal challenge type based on learning style and context
    const challengeType = this.selectOptimalChallengeType(
      profile.preferredLearningStyle,
      newDifficulty,
      context.timeOfDay,
      previousPerformance.engagementLevel
    );

    // Calculate estimated time based on difficulty and user patterns
    const estimatedTime = this.calculateEstimatedTime(
      newDifficulty,
      challengeType,
      profile.learningPatterns.focusDuration
    );

    // Calculate engagement and cognitive load scores
    const engagementScore = this.predictEngagementScore(
      challengeType,
      profile.preferredLearningStyle,
      newDifficulty
    );
    
    const cognitiveLoad = this.estimateCognitiveLoad(
      challengeType,
      newDifficulty,
      highPriorityConcepts.length
    );

    // Create personalization factors
    const personalizationFactors = this.calculatePersonalizationFactors(
      profile.preferredLearningStyle,
      knowledgeGaps,
      engagementScore,
      newDifficulty
    );

    // Generate challenge with comprehensive personalization
    const challenge: Challenge = {
      id: `challenge-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      type: challengeType,
      difficulty: newDifficulty,
      concepts: highPriorityConcepts,
      prerequisites: this.determinePrerequisites(highPriorityConcepts, profile.knowledgeGraph),
      estimatedTime,
      engagementScore,
      cognitiveLoad,
      personalizationFactors,
    };

    return challenge;
  }

  static updateLearningProfile(
    profile: LearningProfile,
    recentPerformance: PerformanceMetrics[],
    completedConcepts: string[] = []
  ): LearningProfile {
    // Calculate average performance metrics
    const performanceStats = this.calculatePerformanceStatistics(recentPerformance);
    
    // Update knowledge graph with new information
    const updatedKnowledgeGraph = this.updateKnowledgeGraph(
      profile.knowledgeGraph,
      completedConcepts,
      performanceStats
    );

    // Identify strengths and weaknesses from knowledge graph
    const { strengths, weaknesses } = this.analyzeKnowledgeGaps(updatedKnowledgeGraph);

    // Update learning patterns based on recent activity
    const updatedLearningPatterns = this.updateLearningPatterns(
      profile.learningPatterns,
      recentPerformance
    );

    // Calculate new adaptive level
    const newAdaptiveLevel = this.adjustDifficulty(
      profile.adaptiveLevel,
      performanceStats.averageScore,
      performanceStats.averageEngagement,
      performanceStats.averageCognitiveLoad
    );

    // Calculate new current level based on mastery
    const newCurrentLevel = this.calculateCurrentLevel(updatedKnowledgeGraph);

    return {
      ...profile,
      currentLevel: newCurrentLevel,
      adaptiveLevel: newAdaptiveLevel,
      strengths,
      weaknesses,
      knowledgeGraph: updatedKnowledgeGraph,
      learningPatterns: updatedLearningPatterns,
    };
  }

  static generatePersonalizedFeedback(
    profile: LearningProfile,
    performance: PerformanceMetrics,
    challengeType: string
  ): string {
    const score = this.calculatePerformanceScore(performance);
    const feedbackComponents: string[] = [];

    // Performance-based feedback
    if (score > this.MASTERY_THRESHOLD) {
      feedbackComponents.push("Excellent work! You've mastered these concepts.");
    } else if (score > this.DIFFICULTY_THRESHOLD) {
      feedbackComponents.push("Good progress! You're on the right track.");
    } else {
      feedbackComponents.push("Let's work on these concepts with a different approach.");
    }

    // Engagement-based feedback
    if (performance.engagementLevel < this.ENGAGEMENT_THRESHOLD) {
      feedbackComponents.push("I notice you might be getting distracted. Would a different activity type help you focus?");
    }

    // Cognitive load feedback
    if (performance.cognitiveLoad > this.COGNITIVE_LOAD_OPTIMAL) {
      feedbackComponents.push("This seems challenging. Let's break it down into smaller steps.");
    } else if (performance.cognitiveLoad < this.COGNITIVE_LOAD_OPTIMAL * 0.5) {
      feedbackComponents.push("You're finding this easy. Would you like to try something more challenging?");
    }

    // Learning style alignment
    const styleMatch = this.getLearningStyleMatch(challengeType, profile.preferredLearningStyle);
    if (styleMatch < 0.7) {
      feedbackComponents.push(`I notice this ${challengeType} format might not be your preferred learning style. We can try a different approach.`);
    }

    // Knowledge gap feedback
    const topWeakness = Object.entries(profile.weaknesses)
      .sort(([,a], [,b]) => b - a)[0];
    if (topWeakness && topWeakness[1] > 0.5) {
      feedbackComponents.push(`Let's focus on improving your understanding of ${topWeakness[0]} with some targeted practice.`);
    }

    return feedbackComponents.join(" ");
  }

  // Enhanced methods for comprehensive adaptive learning
  private static calculatePerformanceStatistics(metrics: PerformanceMetrics[]): {
    averageScore: number;
    averageEngagement: number;
    averageCognitiveLoad: number;
    consistency: number;
    improvementTrend: number;
  } {
    const scores = metrics.map(m => this.calculatePerformanceScore(m));
    const engagement = metrics.map(m => m.engagementLevel);
    const cognitiveLoad = metrics.map(m => m.cognitiveLoad);

    // Calculate average values
    const averageScore = scores.reduce((a, b) => a + b, 0) / scores.length;
    const averageEngagement = engagement.reduce((a, b) => a + b, 0) / engagement.length;
    const averageCognitiveLoad = cognitiveLoad.reduce((a, b) => a + b, 0) / cognitiveLoad.length;

    // Calculate consistency (inverse of standard deviation)
    const scoreStdDev = this.calculateStandardDeviation(scores);
    const consistency = 1 - Math.min(scoreStdDev / 0.5, 1); // Normalize to 0-1

    // Calculate improvement trend using linear regression
    const improvementTrend = this.calculateImprovementTrend(scores);

    return {
      averageScore,
      averageEngagement,
      averageCognitiveLoad,
      consistency,
      improvementTrend,
    };
  }

  private static calculateStandardDeviation(values: number[]): number {
    const mean = values.reduce((a, b) => a + b, 0) / values.length;
    const squareDiffs = values.map(value => Math.pow(value - mean, 2));
    const avgSquareDiff = squareDiffs.reduce((a, b) => a + b, 0) / squareDiffs.length;
    return Math.sqrt(avgSquareDiff);
  }

  private static calculateImprovementTrend(values: number[]): number {
    // Simple linear regression to determine trend
    const n = values.length;
    if (n < 2) return 0;

    let sumX = 0, sumY = 0, sumXY = 0, sumXX = 0;
    for (let i = 0; i < n; i++) {
      sumX += i;
      sumY += values[i];
      sumXY += i * values[i];
      sumXX += i * i;
    }

    const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
    return slope; // Positive = improving, Negative = declining
  }

  private static calculateKnowledgeGaps(knowledgeGraph: LearningProfile['knowledgeGraph']): 
    Record<string, number> {
    const gaps: Record<string, number> = {};
    
    for (const [concept, data] of Object.entries(knowledgeGraph)) {
      // Gap is 1 - mastery, but weighted by confidence and retention
      const retentionFactor = this.calculateRetentionFactor(data.lastReviewed);
      gaps[concept] = (1 - data.mastery) * (1 - data.confidence) * retentionFactor;
    }

    return gaps;
  }

  private static calculateRetentionFactor(lastReviewed: Date): number {
    const daysSinceReview = (Date.now() - lastReviewed.getTime()) / (1000 * 60 * 60 * 24);
    // Exponential decay: retention decreases by RETENTION_DECAY_RATE per day
    return Math.max(Math.pow(1 - this.RETENTION_DECAY_RATE, daysSinceReview), 0.1);
  }

  private static identifyHighPriorityConcepts(
    knowledgeGaps: Record<string, number>,
    learningObjectives: string[],
    knowledgeGraph: LearningProfile['knowledgeGraph']
  ): string[] {
    // Create a combined priority score for each concept
    const conceptPriorities: Array<{concept: string, priority: number}> = [];

    // Consider all concepts from learning objectives and knowledge graph
    const combinedConcepts = [...learningObjectives, ...Object.keys(knowledgeGraph)];
    const allConcepts = Array.from(new Set(combinedConcepts));

    for (const concept of allConcepts) {
      const gap = knowledgeGaps[concept] || 0;
      const mastery = knowledgeGraph[concept]?.mastery || 0;
      
      // Priority is higher for concepts with larger gaps, lower mastery, and in learning objectives
      const objectiveWeight = learningObjectives.includes(concept) ? 1.5 : 1;
      const priority = gap * (1 - mastery) * objectiveWeight;

      conceptPriorities.push({ concept, priority });
    }

    // Sort by priority and return top concepts
    return conceptPriorities
      .sort((a, b) => b.priority - a.priority)
      .slice(0, 3)
      .map(item => item.concept);
  }

  private static selectOptimalChallengeType(
    learningStyle: LearningProfile['preferredLearningStyle'],
    difficulty: number,
    timeOfDay: string,
    engagement: number
  ): string {
    // Base type selection on learning style
    let baseTypes: Array<{type: string, weight: number}> = [];
    
    switch (learningStyle) {
      case 'visual':
        baseTypes = [
          { type: 'interactive_visualization', weight: 0.4 },
          { type: 'diagram_analysis', weight: 0.3 },
          { type: 'video_based', weight: 0.2 },
          { type: 'mixed_challenge', weight: 0.1 }
        ];
        break;
      case 'auditory':
        baseTypes = [
          { type: 'audio_explanation', weight: 0.4 },
          { type: 'podcast_style', weight: 0.3 },
          { type: 'voice_interaction', weight: 0.2 },
          { type: 'mixed_challenge', weight: 0.1 }
        ];
        break;
      case 'kinesthetic':
        baseTypes = [
          { type: 'interactive_simulation', weight: 0.4 },
          { type: 'hands_on_activity', weight: 0.3 },
          { type: 'game_based', weight: 0.2 },
          { type: 'mixed_challenge', weight: 0.1 }
        ];
        break;
      case 'reading-writing':
        baseTypes = [
          { type: 'text_based', weight: 0.4 },
          { type: 'writing_prompt', weight: 0.3 },
          { type: 'reading_comprehension', weight: 0.2 },
          { type: 'mixed_challenge', weight: 0.1 }
        ];
        break;
    }

    // Adjust weights based on difficulty
    if (difficulty > 0.7) {
      // For high difficulty, favor more structured types
      baseTypes = baseTypes.map(t => ({
        ...t,
        weight: t.weight * (t.type.includes('challenge') || t.type.includes('comprehension') ? 1.2 : 0.8)
      }));
    } else if (difficulty < 0.3) {
      // For low difficulty, favor more engaging types
      baseTypes = baseTypes.map(t => ({
        ...t,
        weight: t.weight * (t.type.includes('game') || t.type.includes('interactive') ? 1.2 : 0.8)
      }));
    }

    // Adjust based on time of day
    const hour = parseInt(timeOfDay.split(':')[0]);
    const isEvening = hour >= 18;
    
    if (isEvening && engagement < 0.5) {
      // In evening with low engagement, favor shorter, more engaging types
      baseTypes = baseTypes.map(t => ({
        ...t,
        weight: t.weight * (t.type.includes('game') || t.type.includes('interactive') ? 1.3 : 0.7)
      }));
    }

    // Select type based on weighted random selection
    const totalWeight = baseTypes.reduce((sum, t) => sum + t.weight, 0);
    let random = Math.random() * totalWeight;
    
    for (const type of baseTypes) {
      random -= type.weight;
      if (random <= 0) {
        return type.type;
      }
    }

    return baseTypes[0].type;
  }

  private static calculateEstimatedTime(
    difficulty: number,
    challengeType: string,
    focusDuration: number
  ): number {
    // Base time estimates by type (in minutes)
    const baseTimes: Record<string, number> = {
      'interactive_visualization': 8,
      'diagram_analysis': 6,
      'video_based': 10,
      'audio_explanation': 7,
      'podcast_style': 12,
      'voice_interaction': 5,
      'interactive_simulation': 15,
      'hands_on_activity': 20,
      'game_based': 12,
      'text_based': 6,
      'writing_prompt': 15,
      'reading_comprehension': 8,
      'mixed_challenge': 10
    };

    let baseTime = baseTimes[challengeType] || 10;

    // Adjust based on difficulty
    baseTime *= 0.5 + difficulty * 1.5; // Scale between 0.5x and 2x

    // Adjust based on user's focus duration
    // Users with shorter focus get slightly shorter challenges
    baseTime *= 1 + (20 - Math.min(focusDuration, 20)) * 0.02;

    return Math.round(baseTime * 10) / 10; // Round to nearest 0.1
  }

  private static predictEngagementScore(
    challengeType: string,
    preferredStyle: LearningProfile['preferredLearningStyle'],
    difficulty: number
  ): number {
    // Base engagement by type
    const baseEngagement: Record<string, number> = {
      'interactive_visualization': 0.8,
      'diagram_analysis': 0.6,
      'video_based': 0.7,
      'audio_explanation': 0.6,
      'podcast_style': 0.5,
      'voice_interaction': 0.7,
      'interactive_simulation': 0.9,
      'hands_on_activity': 0.8,
      'game_based': 0.9,
      'text_based': 0.5,
      'writing_prompt': 0.6,
      'reading_comprehension': 0.5,
      'mixed_challenge': 0.7
    };

    let engagement = baseEngagement[challengeType] || 0.7;

    // Boost if matches preferred learning style
    const styleMatch = this.getLearningStyleMatch(challengeType, preferredStyle);
    engagement = engagement * 0.7 + styleMatch * 0.3; // Weighted average

    // Adjust based on difficulty (optimal engagement at medium difficulty)
    const difficultyAdjustment = 1 - Math.abs(difficulty - 0.5) * 0.8;
    engagement *= difficultyAdjustment;

    return Math.max(0.1, Math.min(1, engagement));
  }

  private static getLearningStyleMatch(
    challengeType: string,
    preferredStyle: LearningProfile['preferredLearningStyle']
  ): number {
    // Map challenge types to learning styles
    const typeStyles: Record<string, LearningProfile['preferredLearningStyle']> = {
      'interactive_visualization': 'visual',
      'diagram_analysis': 'visual',
      'video_based': 'visual',
      'audio_explanation': 'auditory',
      'podcast_style': 'auditory',
      'voice_interaction': 'auditory',
      'interactive_simulation': 'kinesthetic',
      'hands_on_activity': 'kinesthetic',
      'game_based': 'kinesthetic',
      'text_based': 'reading-writing',
      'writing_prompt': 'reading-writing',
      'reading_comprehension': 'reading-writing',
      'mixed_challenge': 'visual' // Default to visual for mixed
    };

    return typeStyles[challengeType] === preferredStyle ? 1 : 0.3;
  }

  private static estimateCognitiveLoad(
    challengeType: string,
    difficulty: number,
    conceptCount: number
  ): number {
    // Base cognitive load by type
    const baseLoad: Record<string, number> = {
      'interactive_visualization': 0.6,
      'diagram_analysis': 0.7,
      'video_based': 0.5,
      'audio_explanation': 0.4,
      'podcast_style': 0.6,
      'voice_interaction': 0.5,
      'interactive_simulation': 0.8,
      'hands_on_activity': 0.9,
      'game_based': 0.7,
      'text_based': 0.5,
      'writing_prompt': 0.8,
      'reading_comprehension': 0.6,
      'mixed_challenge': 0.6
    };

    let load = baseLoad[challengeType] || 0.6;

    // Scale by difficulty
    load *= 0.5 + difficulty * 1.5;

    // Scale by number of concepts (more concepts = higher load)
    load *= 0.8 + conceptCount * 0.1;

    return Math.max(0.1, Math.min(1, load));
  }

  private static calculatePersonalizationFactors(
    preferredStyle: LearningProfile['preferredLearningStyle'],
    knowledgeGaps: Record<string, number>,
    engagementScore: number,
    difficulty: number
  ): Challenge['personalizationFactors'] {
    // Calculate weights for different personalization factors
    const totalGap = Object.values(knowledgeGaps).reduce((sum, gap) => sum + gap, 0);
    
    return {
      learningStyleWeight: preferredStyle ? 0.3 : 0.1,
      knowledgeGapWeight: totalGap > 0.1 ? 0.4 : 0.2,
      engagementWeight: engagementScore < 0.6 ? 0.2 : 0.1,
      challengeWeight: difficulty > 0.7 ? 0.1 : 0.6
    };
  }

  private static determinePrerequisites(
    concepts: string[],
    knowledgeGraph: LearningProfile['knowledgeGraph']
  ): string[] {
    // In a real implementation, this would use a knowledge dependency graph
    // For now, return empty array as placeholder
    return [];
  }

  private static updateKnowledgeGraph(
    currentGraph: LearningProfile['knowledgeGraph'],
    completedConcepts: string[],
    performanceStats: ReturnType<typeof this.calculatePerformanceStatistics>
  ): LearningProfile['knowledgeGraph'] {
    const updatedGraph = { ...currentGraph };

    // Update completed concepts
    for (const concept of completedConcepts) {
      if (!updatedGraph[concept]) {
        updatedGraph[concept] = {
          mastery: 0,
          confidence: 0,
          retention: 1,
          lastReviewed: new Date()
        };
      }

      // Update mastery based on performance
      updatedGraph[concept].mastery = Math.min(
        updatedGraph[concept].mastery + performanceStats.averageScore * 0.3,
        1
      );

      // Update confidence based on consistency
      updatedGraph[concept].confidence = Math.min(
        updatedGraph[concept].confidence + performanceStats.consistency * 0.2,
        1
      );

      // Update retention and last reviewed
      updatedGraph[concept].retention = 1;
      updatedGraph[concept].lastReviewed = new Date();
    }

    // Apply retention decay to all concepts
    for (const concept in updatedGraph) {
      const daysSinceReview = (Date.now() - updatedGraph[concept].lastReviewed.getTime()) / 
        (1000 * 60 * 60 * 24);
      updatedGraph[concept].retention = Math.max(
        updatedGraph[concept].retention * 
        Math.pow(1 - this.RETENTION_DECAY_RATE, daysSinceReview),
        0.1
      );
    }

    return updatedGraph;
  }

  private static analyzeKnowledgeGaps(
    knowledgeGraph: LearningProfile['knowledgeGraph']
  ): { strengths: Record<string, number>, weaknesses: Record<string, number> } {
    const strengths: Record<string, number> = {};
    const weaknesses: Record<string, number> = {};

    for (const [concept, data] of Object.entries(knowledgeGraph)) {
      const compositeScore = (data.mastery + data.confidence + data.retention) / 3;
      
      if (compositeScore > 0.7) {
        strengths[concept] = compositeScore;
      } else if (compositeScore < 0.4) {
        weaknesses[concept] = 1 - compositeScore;
      }
    }

    return { strengths, weaknesses };
  }

  private static updateLearningPatterns(
    currentPatterns: LearningProfile['learningPatterns'],
    recentPerformance: PerformanceMetrics[]
  ): LearningProfile['learningPatterns'] {
    // In a real implementation, this would analyze patterns in performance data
    // For now, return the current patterns
    return currentPatterns;
  }

  private static calculateCurrentLevel(
    knowledgeGraph: LearningProfile['knowledgeGraph']
  ): number {
    // Calculate level based on average mastery across all concepts
    const masteryValues = Object.values(knowledgeGraph).map(data => data.mastery);
    if (masteryValues.length === 0) return 1;

    const averageMastery = masteryValues.reduce((a, b) => a + b, 0) / masteryValues.length;
    return Math.max(1, Math.floor(averageMastery * 10)); // Scale to 1-10 levels
  }
}
