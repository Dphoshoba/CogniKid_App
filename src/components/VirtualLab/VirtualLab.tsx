import React, { useState } from 'react';
import * as tf from '@tensorflow/tfjs';
import styles from '../../styles/Components.module.css';

interface VirtualLabProps {
  experimentType: string;
  difficulty: number;
  onComplete: (score: number) => void;
}

const VirtualLab: React.FC<VirtualLabProps> = ({ experimentType, difficulty, onComplete }) => {
  const [experimentData, setExperimentData] = useState<Record<string, any> | null>(null);
  const [prediction, setPrediction] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [score, setScore] = useState(0);

  const loadExperimentConfig = async (type: string, diff: number): Promise<Record<string, any>> => {
    // Simulated experiment configurations
    const configs = {
      'pendulum': {
        length: 1.0 + diff * 0.5, // meters
        mass: 0.5 + diff * 0.25, // kg
        initialAngle: 30, // degrees
        gravity: 9.81, // m/s²
      },
      'circuit': {
        voltage: 5.0 + diff * 2.5, // volts
        resistance: 100 + diff * 50, // ohms
        capacitance: 0.001, // farads
        inductance: 0.1, // henries
      },
      'chemical-reaction': {
        temperature: 25 + diff * 10, // celsius
        concentration: 0.1 + diff * 0.05, // mol/L
        catalystPresent: diff > 1,
        reactionTime: 60 - diff * 10, // seconds
      },
    };

    return configs[type as keyof typeof configs] || {};
  };

  const simulateExperiment = async (data: Record<string, any>): Promise<string> => {
    setIsRunning(true);

    try {
      // Create a simple neural network for simulation
      const model = tf.sequential({
        layers: [
          tf.layers.dense({ units: 8, activation: 'relu', inputShape: [4] }),
          tf.layers.dense({ units: 4, activation: 'relu' }),
          tf.layers.dense({ units: 1 }),
        ],
      });

      // Convert experiment parameters to tensor
      const parameterValues = Object.values(data).flat().map(val => 
        typeof val === 'string' ? val.length : val
      );
      const inputTensor = tf.tensor2d([parameterValues], [1, 4]);

      // Make prediction
      const prediction = model.predict(inputTensor) as tf.Tensor;
      const result = await prediction.data();

      // Calculate score based on prediction accuracy
      const newScore = Math.min(100, Math.max(0, result[0] * 100));
      setScore(newScore);
      if (newScore >= 80) {
        onComplete(newScore);
      }

      return `${result[0].toFixed(2)} units`;
    } catch (error) {
      console.error('Error in simulation:', error);
      return 'Error in simulation';
    } finally {
      setIsRunning(false);
    }
  };

  const handleStartExperiment = async () => {
    if (!experimentType || isRunning) return;

    const config = await loadExperimentConfig(experimentType, difficulty);
    setExperimentData(config);
    const result = await simulateExperiment(config);
    setPrediction(result);
  };

  return (
    <div className={styles.container}>
      <h2>Virtual Laboratory</h2>
      <div className={styles.experimentInfo}>
        <h3>{experimentType} Experiment</h3>
        <p>Difficulty Level: {difficulty}</p>
      </div>

      {experimentData && (
        <div className={styles.parameters}>
          <h3>Parameters</h3>
          {Object.entries(experimentData).map(([key, value]) => (
            <div key={key} className={styles.parameter}>
              <span className={styles.parameterName}>{key}:</span>
              <span className={styles.parameterValue}>{value}</span>
            </div>
          ))}
        </div>
      )}

      <button
        className={styles.button}
        onClick={handleStartExperiment}
        disabled={isRunning}
      >
        {isRunning ? 'Running Experiment...' : 'Start Experiment'}
      </button>

      {prediction && (
        <div className={styles.results}>
          <h3>Results</h3>
          <p>Prediction: {prediction}</p>
          <p>Score: {score.toFixed(1)}%</p>
        </div>
      )}
    </div>
  );
};


export default VirtualLab; 