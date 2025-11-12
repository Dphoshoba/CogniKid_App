import { LearningAnalytics, AnalyticsFilters } from '../types/analytics';

class AnalyticsService {
  private static instance: AnalyticsService;
  private analytics: Map<string, LearningAnalytics> = new Map();

  private constructor() {
    // Initialize with some sample data
    this.analytics.set('user123', {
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
        {
          date: '2024-03-01',
          duration: 30,
        },
        {
          date: '2024-03-02',
          duration: 45,
        },
      ],
      performanceMetrics: {
        excellent: 5,
        good: 8,
        fair: 3,
        needsImprovement: 1,
      },
    });
  }

  public static getInstance(): AnalyticsService {
    if (!AnalyticsService.instance) {
      AnalyticsService.instance = new AnalyticsService();
    }
    return AnalyticsService.instance;
  }

  public async getAnalytics(userId: string, courseId: string): Promise<LearningAnalytics | null> {
    // In a real implementation, this would fetch from an API
    const userAnalytics = this.analytics.get(userId);
    if (!userAnalytics) return null;

    // If courseId is provided, filter for that course
    if (courseId && userAnalytics.courseId !== courseId) {
      return null;
    }

    return userAnalytics;
  }

  public async getFilteredAnalytics(filters: AnalyticsFilters): Promise<LearningAnalytics[]> {
    // In a real implementation, this would apply filters on the server side
    const allAnalytics = Array.from(this.analytics.values());
    
    return allAnalytics.filter(analytics => {
      // Apply time range filter
      if (filters.timeRange !== '7d') {
        // For demo purposes, always return true
        // In a real implementation, would check dates
        return true;
      }

      // Apply subject filter
      if (filters.subject !== 'all') {
        return analytics.skillProgression.some(skill => skill.category === filters.subject);
      }

      return true;
    });
  }
}

export default AnalyticsService;
