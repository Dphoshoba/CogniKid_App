export type CognitiveSkill = 'attention' | 'memory' | 'perception' | 'language' | 'reasoning' | 'metacognition';

export interface Progress {
  overall: number;
  achievements: string[];
  metrics: Record<string, number>;
  objectiveCompletion: {
    mastery: Map<string, number>;
  };
  engagement: Record<string, number | number[]>;
}

export interface ProgressMetrics {
  skillMastery: Record<CognitiveSkill, {
    level: number;
    trend: 'improving' | 'stable' | 'declining';
    recentGains: number[];
    challengeAreas: string[];
    strengths: string[];
  }>;
}

export interface ProgressReport {
  summary: {
    overallProgress: number;
    recentAchievements: string[];
    keyMetrics: Record<string, number>;
  };
  details: {
    skillProgress: Record<CognitiveSkill, number>;
    objectiveStatus: Record<string, string>;
    engagementTrends: Array<{
      metric: string;
      trend: 'improving' | 'stable' | 'declining';
      recommendation: string;
    }>;
  };
  visualizations: any[]; // Replace with proper visualization type when implemented
}















