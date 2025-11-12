export type ExperimentType = 'pendulum' | 'chemical-reaction' | 'circuit';

export interface ExperimentResult {
  type: ExperimentType;
  parameters: {
    [key: string]: number | string | string[] | number[];
  };
  result: number;
  timestamp: string;
  accuracy: number;
  prediction?: string;
}

export interface ExperimentConfig {
  pendulum: {
    length: number;
    gravity: number;
    initialAngle: number;
  };
  'chemical-reaction': {
    reagents: string[];
    concentration: number;
    temperature: number;
  };
  circuit: {
    voltage: number;
    resistance: number;
    components: string[];
  };
} 