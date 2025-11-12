import React from 'react';
import TeachingModule from '../../components/TeachingModule/TeachingModule';
import { debugLog } from '../../utils/logger';

const moduleData = {
  title: 'Neural Networks',
  content: `
    Neural networks are computing systems inspired by the biological neural networks in animal brains.
    They are designed to recognize patterns and learn from examples, making them powerful tools for
    machine learning and artificial intelligence.

    Key concepts covered in this module:
    - Artificial Neurons and Perceptrons
    - Neural Network Architecture
    - Activation Functions
    - Forward and Backward Propagation
    - Training Neural Networks
  `,
  questions: [
    {
      id: '1',
      text: 'What is the basic unit of a neural network?',
      options: [
        'Neuron',
        'Synapse',
        'Dendrite',
        'Axon',
      ],
      correctAnswer: 'Neuron',
    },
    {
      id: '2',
      text: 'Which of the following is NOT an activation function?',
      options: [
        'ReLU',
        'Sigmoid',
        'Pythagorean',
        'Tanh',
      ],
      correctAnswer: 'Pythagorean',
    },
    {
      id: '3',
      text: 'What is the purpose of backpropagation in neural networks?',
      options: [
        'To calculate the output of the network',
        'To update weights and minimize error',
        'To initialize network parameters',
        'To normalize input data',
      ],
      correctAnswer: 'To update weights and minimize error',
    },
    {
      id: '4',
      text: 'Which layer in a neural network processes the input data first?',
      options: [
        'Hidden Layer',
        'Output Layer',
        'Input Layer',
        'Processing Layer',
      ],
      correctAnswer: 'Input Layer',
    },
    {
      id: '5',
      text: 'What is the main advantage of using ReLU activation function?',
      options: [
        'It prevents the vanishing gradient problem',
        'It always outputs values between 0 and 1',
        'It is computationally expensive',
        'It produces negative values',
      ],
      correctAnswer: 'It prevents the vanishing gradient problem',
    },
  ],
};

const NeuralNetworks: React.FC = () => {
  const handleComplete = (score: number) => {
    debugLog('Module completed with score:', score);
  };

  return (
    <TeachingModule
      title={moduleData.title}
      content={moduleData.content}
      questions={moduleData.questions}
      onComplete={handleComplete}
    />
  );
};

export default NeuralNetworks; 