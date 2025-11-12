export interface SkillProgression {
  id: string;
  name: string;
  category: string;
  mastery: number;
}

export interface ActivityHistory {
  date: string;
  duration: number;
}

export interface PerformanceMetrics {
  excellent: number;
  good: number;
  fair: number;
  needsImprovement: number;
}

export interface AnalyticsSummary {
  totalTime: number;
  completedModules: number;
  averageScore: number;
}

export interface LearningAnalytics {
  userId: string;
  courseId?: string;
  summary: AnalyticsSummary;
  skillProgression: SkillProgression[];
  activityHistory: ActivityHistory[];
  performanceMetrics: PerformanceMetrics;
}

export interface AnalyticsFilters {
  timeRange: string;
  subject: string;
}
