import type { Exercise, ModuleContent } from './exercises';

export type AgeGroup = 'infant-toddler' | 'early-childhood' | 'pre-teen' | 'teen-adult';

export interface Course {
  id: string;
  title: string;
  description: string;
  ageGroup: AgeGroup;
  duration: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  requiredScore: number;
  prerequisites: string[];
  skills: Skill[];
  modules: Module[];
  learningPath: LearningPath;
}

export interface Skill {
  id: string;
  name: string;
  description: string;
  level: number;
  category: string;
}

export interface Module {
  id: string;
  title: string;
  type: 'lesson' | 'interactive' | 'project';
  content: ModuleContent;
}

export interface Example {
  id: string;
  title: string;
  description: string;
  explanation: string;
}

export interface Tutorial {
  steps: Step[];
  checkpoints?: Checkpoint[];
}

export interface Step {
  id: string;
  title: string;
  content: string;
  hints?: string[];
}

export interface Checkpoint {
  id: string;
  title: string;
  content: string;
  requirements?: string[];
  reward?: string;
}

export interface LearningPath {
  stages: Stage[];
  finalProject: FinalProject;
}

export interface Stage {
  id: string;
  title: string;
  description: string;
  modules: string[];
  requiredScore: number;
  unlockCriteria?: UnlockCriteria;
}

export interface UnlockCriteria {
  requiredStages: string[];
  minimumScore: number;
}

export interface FinalProject {
  title: string;
  description: string;
  requirements: string[];
}

export interface Progress {
  userId: string;
  courseId: string;
  moduleId: string;
  completed: boolean;
  score: number;
  lastAttempt: Date;
  attempts: number;
  exercises: { [id: string]: { score: number; attempts: number; lastAttempt: Date; answers: Record<string, number | number[]>; completed: boolean } };
  quizzes: { [id: string]: { completed: boolean; score: number; attempts: number; lastAttempt: Date; answers: Record<string, number | number[]> } };
  projects: { [id: string]: { status: 'completed' | 'in-progress' | 'not-started' | 'submitted'; milestones: { [id: string]: { completed: boolean; submissionDate: Date } } } };
  skills: { [id: string]: { level: number; progress: number; lastUpdated: Date } };
  rewards: {};
}

export interface Quiz {
  id: string;
  questions: Exercise[];
}

export interface Project {
  id: string;
  description: string;
  requirements: string[];
  rubric: { criterion: string; points: number }[];
}