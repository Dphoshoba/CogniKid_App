// Cognitive Development Framework Types
export type CognitiveStage = 
  | 'sensorimotor'           // 0-2 years
  | 'preoperational'         // 2-7 years
  | 'concrete-operational'   // 7-11 years
  | 'formal-operational';    // 11+ years

export type IntelligenceType =
  | 'linguistic'
  | 'logical-mathematical'
  | 'spatial'
  | 'musical'
  | 'bodily-kinesthetic'
  | 'interpersonal'
  | 'intrapersonal'
  | 'naturalistic';

export type CognitiveSkill =
  | 'attention'
  | 'memory'
  | 'perception'
  | 'language'
  | 'reasoning'
  | 'metacognition';

export type LearningStyle =
  | 'visual'
  | 'auditory'
  | 'kinesthetic'
  | 'reading-writing';

export interface CognitiveDomain {
  id: string;
  name: string;
  description: string;
  skills: CognitiveSkill[];
  developmentalMarkers: {
    beginner: string[];
    intermediate: string[];
    advanced: string[];
  };
  assessmentCriteria: {
    skill: CognitiveSkill;
    criteria: string[];
    minimumThreshold: number;
  }[];
}

export interface LearningObjective {
  id: string;
  description: string;
  cognitiveLevel: 'remember' | 'understand' | 'apply' | 'analyze' | 'evaluate' | 'create';
  skills: CognitiveSkill[];
  intelligenceTypes: IntelligenceType[];
  assessmentMethods: string[];
  prerequisites: string[];
}

export interface AdaptiveLearningPath {
  id: string;
  studentId: string;
  currentStage: CognitiveStage;
  dominantIntelligences: IntelligenceType[];
  preferredLearningStyles: LearningStyle[];
  skillLevels: Record<CognitiveSkill, number>;
  completedObjectives: string[];
  currentObjectives: string[];
  adaptationHistory: {
    timestamp: Date;
    adjustment: string;
    reason: string;
    outcome: string;
  }[];
  recommendations: {
    nextObjectives: string[];
    focusAreas: CognitiveSkill[];
    suggestedActivities: string[];
  };
}

export interface MetacognitivePrompt {
  id: string;
  type: 'reflection' | 'planning' | 'monitoring' | 'evaluation';
  question: string;
  scaffoldingHints: string[];
  followUpQuestions: string[];
  applicationContext: string[];
}

export interface LearningAnalytics {
  studentId: string;
  timestamp: Date;
  cognitiveMetrics: {
    attention: number;
    comprehension: number;
    retention: number;
    application: number;
  };
  skillProgress: Record<CognitiveSkill, {
    level: number;
    recentGains: number;
    challengeAreas: string[];
  }>;
  learningPatterns: {
    preferredTimes: string[];
    optimalDifficulty: number;
    engagementTriggers: string[];
    strugglePoints: string[];
  };
  recommendations: {
    nextSteps: string[];
    adjustments: string[];
    supportNeeded: string[];
  };
}

export interface DevelopmentalMilestone {
  id: string;
  stage: CognitiveStage;
  description: string;
  typicalAgeRange: {
    min: number;
    max: number;
  };
  indicators: string[];
  supportStrategies: string[];
  nextMilestones: string[];
}

export interface CognitiveAssessment {
  id: string;
  type: 'diagnostic' | 'formative' | 'summative';
  skills: CognitiveSkill[];
  format: 'interactive' | 'observation' | 'task-based';
  adaptivityRules: {
    skill: CognitiveSkill;
    threshold: number;
    adjustment: 'increase' | 'decrease' | 'maintain';
    magnitude: number;
  }[];
  scoringCriteria: {
    dimension: string;
    levels: {
      level: number;
      description: string;
      indicators: string[];
    }[];
  }[];
}















