import {
  CognitiveStage,
  DevelopmentalMilestone,
  LearningObjective,
  CognitiveSkill,
  IntelligenceType
} from '../types/cognitive-framework';

class DevelopmentalContentService {
  private static instance: DevelopmentalContentService;
  private milestones: Map<CognitiveStage, DevelopmentalMilestone[]> = new Map();
  private objectives: Map<string, LearningObjective> = new Map();

  private constructor() {
    this.initializeMilestones();
    this.initializeObjectives();
  }

  static getInstance(): DevelopmentalContentService {
    if (!DevelopmentalContentService.instance) {
      DevelopmentalContentService.instance = new DevelopmentalContentService();
    }
    return DevelopmentalContentService.instance;
  }

  private initializeMilestones() {
    // Sensorimotor Stage (0-2 years)
    this.milestones.set('sensorimotor', [
      {
        id: 'object-permanence',
        stage: 'sensorimotor',
        description: 'Understanding that objects continue to exist even when hidden',
        typicalAgeRange: { min: 8, max: 12 },
        indicators: [
          'Searches for hidden objects',
          'Shows excitement when playing peek-a-boo',
          'Remembers objects that are out of sight'
        ],
        supportStrategies: [
          'Play peek-a-boo games',
          'Hide and reveal objects',
          'Use object permanence boxes'
        ],
        nextMilestones: ['symbolic-play', 'means-end-behavior']
      },
      {
        id: 'means-end-behavior',
        stage: 'sensorimotor',
        description: 'Using objects or behaviors to achieve a goal',
        typicalAgeRange: { min: 12, max: 18 },
        indicators: [
          'Uses tools to reach objects',
          'Pulls strings to bring toys closer',
          'Stacks objects purposefully'
        ],
        supportStrategies: [
          'Provide cause-and-effect toys',
          'Create simple problem-solving scenarios',
          'Encourage tool use'
        ],
        nextMilestones: ['symbolic-play', 'early-categorization']
      }
    ]);

    // Preoperational Stage (2-7 years)
    this.milestones.set('preoperational', [
      {
        id: 'symbolic-play',
        stage: 'preoperational',
        description: 'Using objects to represent other things in play',
        typicalAgeRange: { min: 24, max: 36 },
        indicators: [
          'Pretends objects are something else',
          'Engages in imaginative play',
          'Uses language to describe pretend scenarios'
        ],
        supportStrategies: [
          'Provide dress-up materials',
          'Encourage storytelling',
          'Create pretend play scenarios'
        ],
        nextMilestones: ['conservation', 'classification']
      }
    ]);

    // Concrete Operational Stage (7-11 years)
    this.milestones.set('concrete-operational', [
      {
        id: 'conservation',
        stage: 'concrete-operational',
        description: 'Understanding that quantity remains the same despite changes in appearance',
        typicalAgeRange: { min: 84, max: 96 },
        indicators: [
          'Recognizes conservation of number',
          'Understands conservation of mass',
          'Grasps conservation of liquid'
        ],
        supportStrategies: [
          'Use physical demonstrations',
          'Practice with different containers',
          'Explore reversible changes'
        ],
        nextMilestones: ['abstract-reasoning', 'systematic-problem-solving']
      }
    ]);

    // Formal Operational Stage (11+ years)
    this.milestones.set('formal-operational', [
      {
        id: 'abstract-reasoning',
        stage: 'formal-operational',
        description: 'Ability to think abstractly and reason about hypothetical situations',
        typicalAgeRange: { min: 132, max: 144 },
        indicators: [
          'Solves abstract problems',
          'Thinks systematically',
          'Considers multiple perspectives'
        ],
        supportStrategies: [
          'Present theoretical scenarios',
          'Encourage scientific thinking',
          'Discuss abstract concepts'
        ],
        nextMilestones: ['complex-problem-solving', 'metacognitive-awareness']
      }
    ]);
  }

  private initializeObjectives() {
    // Sensorimotor Stage Objectives
    const sensorimortalObjectives: LearningObjective[] = [
      {
        id: 'visual-tracking',
        description: 'Follow moving objects with eyes',
        cognitiveLevel: 'remember',
        skills: ['perception', 'attention'],
        intelligenceTypes: ['spatial'],
        assessmentMethods: ['observation', 'interactive-tracking'],
        prerequisites: []
      },
      {
        id: 'object-manipulation',
        description: 'Grasp and manipulate objects purposefully',
        cognitiveLevel: 'apply',
        skills: ['perception', 'attention'],
        intelligenceTypes: ['bodily-kinesthetic'],
        assessmentMethods: ['observation', 'task-completion'],
        prerequisites: ['visual-tracking']
      }
    ];

    // Preoperational Stage Objectives
    const preoperationalObjectives: LearningObjective[] = [
      {
        id: 'symbolic-thinking',
        description: 'Use symbols and images to represent objects',
        cognitiveLevel: 'understand',
        skills: ['language', 'memory'],
        intelligenceTypes: ['linguistic', 'spatial'],
        assessmentMethods: ['observation', 'creative-tasks'],
        prerequisites: ['object-manipulation']
      }
    ];

    // Concrete Operational Stage Objectives
    const concreteOperationalObjectives: LearningObjective[] = [
      {
        id: 'logical-reasoning',
        description: 'Apply logical thinking to concrete situations',
        cognitiveLevel: 'analyze',
        skills: ['reasoning', 'memory'],
        intelligenceTypes: ['logical-mathematical'],
        assessmentMethods: ['problem-solving', 'explanation'],
        prerequisites: ['symbolic-thinking']
      }
    ];

    // Formal Operational Stage Objectives
    const formalOperationalObjectives: LearningObjective[] = [
      {
        id: 'abstract-thinking',
        description: 'Reason about abstract concepts and hypothetical situations',
        cognitiveLevel: 'evaluate',
        skills: ['reasoning', 'metacognition'],
        intelligenceTypes: ['logical-mathematical', 'intrapersonal'],
        assessmentMethods: ['theoretical-problems', 'discussions'],
        prerequisites: ['logical-reasoning']
      }
    ];

    // Add all objectives to the map
    [...sensorimortalObjectives, ...preoperationalObjectives,
     ...concreteOperationalObjectives, ...formalOperationalObjectives]
      .forEach(objective => this.objectives.set(objective.id, objective));
  }

  async getMilestones(stage: CognitiveStage): Promise<DevelopmentalMilestone[]> {
    return this.milestones.get(stage) || [];
  }

  async getObjectivesForStage(stage: CognitiveStage): Promise<LearningObjective[]> {
    const allObjectives = Array.from(this.objectives.values());
    return allObjectives.filter(objective => {
      // Match objectives to developmental stages based on cognitive level
      switch (stage) {
        case 'sensorimotor':
          return objective.cognitiveLevel === 'remember' || objective.cognitiveLevel === 'understand';
        case 'preoperational':
          return objective.cognitiveLevel === 'understand' || objective.cognitiveLevel === 'apply';
        case 'concrete-operational':
          return objective.cognitiveLevel === 'apply' || objective.cognitiveLevel === 'analyze';
        case 'formal-operational':
          return objective.cognitiveLevel === 'analyze' || objective.cognitiveLevel === 'evaluate' || objective.cognitiveLevel === 'create';
      }
    });
  }

  async getNextMilestones(currentMilestoneId: string): Promise<DevelopmentalMilestone[]> {
    let currentMilestone: DevelopmentalMilestone | undefined;
    
    // Find the current milestone
    for (const [_, milestones] of this.milestones) {
      currentMilestone = milestones.find(m => m.id === currentMilestoneId);
      if (currentMilestone) break;
    }

    if (!currentMilestone) return [];

    // Get the next milestones based on the nextMilestones array
    const nextMilestones: DevelopmentalMilestone[] = [];
    for (const nextId of currentMilestone.nextMilestones) {
      for (const [_, milestones] of this.milestones) {
        const milestone = milestones.find(m => m.id === nextId);
        if (milestone) nextMilestones.push(milestone);
      }
    }

    return nextMilestones;
  }

  async getSupportStrategies(
    milestoneId: string,
    intelligenceTypes: IntelligenceType[]
  ): Promise<string[]> {
    let milestone: DevelopmentalMilestone | undefined;
    
    // Find the milestone
    for (const [_, milestones] of this.milestones) {
      milestone = milestones.find(m => m.id === milestoneId);
      if (milestone) break;
    }

    if (!milestone) return [];

    // Filter and prioritize strategies based on intelligence types
    return milestone.supportStrategies.filter(strategy => {
      // Match strategies to intelligence types
      // This would be more sophisticated in a real implementation
      return intelligenceTypes.some(type => {
        switch (type) {
          case 'linguistic':
            return strategy.includes('storytelling') || strategy.includes('discussion');
          case 'logical-mathematical':
            return strategy.includes('problem') || strategy.includes('systematic');
          case 'spatial':
            return strategy.includes('visual') || strategy.includes('demonstration');
          case 'bodily-kinesthetic':
            return strategy.includes('physical') || strategy.includes('movement');
          case 'musical':
            return strategy.includes('music') || strategy.includes('rhythm');
          case 'interpersonal':
            return strategy.includes('group') || strategy.includes('collaborative');
          case 'intrapersonal':
            return strategy.includes('reflection') || strategy.includes('individual');
          case 'naturalistic':
            return strategy.includes('nature') || strategy.includes('environment');
          default:
            return true;
        }
      });
    });
  }
}

export default DevelopmentalContentService;















