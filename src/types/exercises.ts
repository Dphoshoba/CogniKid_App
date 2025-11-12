export interface Sound {
  url: string;
  description: string;
}

export interface Exercise {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
  feedback: {
    correct: string;
    incorrect: string[];
  };
  explanation: string;
  images?: string[];
  imageAlt?: string;
  sounds?: Sound[];
  onAdvance?: () => void;
  exerciseType?: 'multiple-choice' | 'fill-in' | 'matching' | 'ordering' | 'drawing' | 'text-input';
  timeLimit?: number;
  animations?: {
    type: string;
    duration: number;
    repeat: boolean;
  };
  moduleContent?: ModuleContent;
}

export interface ModuleContent {
  theory: string;
  exercises?: Exercise[];
  lesson?: {
    title: string;
    description: string;
    steps: {
      id: string;
      title: string;
      content: string;
      type: 'concept' | 'example' | 'interactive' | 'visual';
      examples?: string[];
      visualAid?: string;
      interactiveElement?: string;
    }[];
  };
  tutorial?: {
    steps: {
      id: string;
      title: string;
      content: string;
    }[];
    checkpoints?: {
      id: string;
      title: string;
      content: string;
    }[];
  };
  project?: {
    id: string;
    description: string;
    requirements: string[];
    rubric?: {
      criterion: string;
      points: number;
    }[];
  };
  quiz?: {
    id: string;
    questions: Exercise[];
  };
  examples?: {
    id: string;
    title: string;
    description: string;
  }[];
}