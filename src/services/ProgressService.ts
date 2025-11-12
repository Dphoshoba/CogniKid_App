import type { Progress, Course, Module, Quiz, Project, Skill } from '../types/courses';
import type { Exercise } from '../types/exercises';

class ProgressService {
  private static instance: ProgressService;
  private progressData: Map<string, Progress> = new Map();

  private constructor() {}

  static getInstance(): ProgressService {
    if (!ProgressService.instance) {
      ProgressService.instance = new ProgressService();
    }
    return ProgressService.instance;
  }

  async getProgress(userId: string, courseId: string): Promise<Progress | undefined> {
    const key = `${userId}-${courseId}`;
    return this.progressData.get(key);
  }

  async updateProgress(userId: string, courseId: string, moduleId: string, data: Partial<Progress>): Promise<Progress> {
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

  if (!progress) {
    return this.updateProgress(userId, courseId, moduleId, {
      exercises: {
        [exercise.id]: {
          completed: true,
          score,
          attempts: 1,
          lastAttempt: new Date(),
          answers: {}, // Add this line
        },
      },
    });
  }

  const updatedExercises = {
    ...progress.exercises,
    [exercise.id]: {
      completed: true,
      score: Math.max(progress.exercises[exercise.id]?.score || 0, score),
      attempts: (progress.exercises[exercise.id]?.attempts || 0) + 1,
      lastAttempt: new Date(),
      answers: progress.exercises[exercise.id]?.answers || {}, // Add this line
    },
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

    if (!progress) {
      return this.updateProgress(userId, courseId, moduleId, {
        quizzes: {
          [quiz.id]: {
            completed: true,
            score,
            attempts: 1,
            lastAttempt: new Date(),
            answers,
          },
        },
      });
    }

    const updatedQuizzes = {
      ...progress.quizzes,
      [quiz.id]: {
        completed: true,
        score: Math.max(progress.quizzes[quiz.id]?.score || 0, score),
        attempts: (progress.quizzes[quiz.id]?.attempts || 0) + 1,
        lastAttempt: new Date(),
        answers,
      },
    };

    return this.updateProgress(userId, courseId, moduleId, {
      quizzes: updatedQuizzes,
      score: this.calculateOverallScore(progress, undefined, updatedQuizzes),
    });
  }

  async updateProjectStatus(
    userId: string,
    courseId: string,
    moduleId: string,
    project: Project,
    status: 'not-started' | 'in-progress' | 'submitted' | 'completed',
    milestoneId?: string
  ): Promise<Progress> {
    const key = `${userId}-${courseId}`;
    const progress = this.progressData.get(key);

    if (!progress) {
      return this.updateProgress(userId, courseId, moduleId, {
        projects: {
          [project.id]: {
            status,
            milestones: milestoneId
              ? {
                  [milestoneId]: {
                    completed: true,
                    submissionDate: new Date(),
                  },
                }
              : {},
          },
        },
      });
    }

    const existingProject = progress.projects[project.id] || {
      status: 'not-started',
      milestones: {},
    };

    const updatedProjects = {
      ...progress.projects,
      [project.id]: {
        ...existingProject,
        status,
        milestones: milestoneId
          ? {
              ...existingProject.milestones,
              [milestoneId]: {
                completed: true,
                submissionDate: new Date(),
              },
            }
          : existingProject.milestones,
      },
    };

    return this.updateProgress(userId, courseId, moduleId, {
      projects: updatedProjects,
    });
  }

  async updateSkill(
    userId: string,
    courseId: string,
    moduleId: string,
    skill: Skill,
    progress: number
  ): Promise<Progress> {
    const key = `${userId}-${courseId}`;
    const existingProgress = this.progressData.get(key);

    if (!existingProgress) {
      return this.updateProgress(userId, courseId, moduleId, {
        skills: {
          [skill.id]: {
            level: skill.level,
            progress,
            lastUpdated: new Date(),
          },
        },
      });
    }

    const updatedSkills = {
      ...existingProgress.skills,
      [skill.id]: {
        level: skill.level,
        progress: Math.min(100, progress),
        lastUpdated: new Date(),
      },
    };

    return this.updateProgress(userId, courseId, moduleId, {
      skills: updatedSkills,
    });
  }


  private calculateOverallScore(
    progress: Progress,
    updatedExercises?: Record<string, {
      completed: boolean;
      score: number;
      attempts: number;
      lastAttempt: Date;
    }>,
    updatedQuizzes?: Record<string, {
      completed: boolean;
      score: number;
      attempts: number;
      lastAttempt: Date;
      answers: Record<string, number | number[]>;
    }>
  ): number {
    const exercises = updatedExercises || progress.exercises;
    const quizzes = updatedQuizzes || progress.quizzes;

    const exerciseScores = Object.values(exercises).map(e => e.score);
    const quizScores = Object.values(quizzes).map(q => q.score);
    const allScores = [...exerciseScores, ...quizScores];

    if (allScores.length === 0) return 0;
    return Math.round(allScores.reduce((a, b) => a + b, 0) / allScores.length);
  }

  async checkCompletion(course: Course, progress: Progress): Promise<boolean> {
    // Check if all required modules are completed
    const allModulesCompleted = course.modules.every(module => {
      if (module.type === 'interactive') {
        if (module.content.quiz) {
          return progress.quizzes[module.content.quiz.id]?.completed;
        }
        return module.content.exercises?.every(
          exercise => progress.exercises[exercise.id]?.completed
        );
      }
      if (module.type === 'project') {
        return (
          module.content.project &&
          progress.projects[module.content.project.id]?.status === 'completed'
        );
      }
      return true;
    });

    // Check if overall score meets the requirement
    const meetsScoreRequirement = progress.score >= course.requiredScore;

    // Check if all required skills are acquired
    const allSkillsAcquired = course.skills.every(
      skill =>
        progress.skills[skill.id]?.level >= skill.level &&
        progress.skills[skill.id]?.progress >= 100
    );

    return allModulesCompleted && meetsScoreRequirement && allSkillsAcquired;
  }

  async completeModule(userId: string, courseId: string, moduleId: string, score: number): Promise<Progress> {
    const key = `${userId}-${courseId}`;
    const progress = this.progressData.get(key);

    if (!progress) {
      return this.updateProgress(userId, courseId, moduleId, {
        moduleId,
        score,
        completed: true,
        lastAttempt: new Date(),
        attempts: 1,
      });
    }

    return this.updateProgress(userId, courseId, moduleId, {
      score: Math.max(progress.score, score),
      completed: true,
      lastAttempt: new Date(),
      attempts: progress.attempts + 1,
    });
  }
}

export default ProgressService;
