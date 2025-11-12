import { ShapeDetector, ShapeDetectionResult } from '../shapeDetection';
import * as tf from '@tensorflow/tfjs';
import { Camera } from 'expo-camera';

// Mock TensorFlow.js
jest.mock('@tensorflow/tfjs', () => ({
  ready: jest.fn().mockResolvedValue(undefined),
  loadLayersModel: jest.fn().mockResolvedValue({
    predict: jest.fn().mockReturnValue({
      data: jest.fn().mockResolvedValue([0.9, 0.05, 0.05]), // High confidence for circle
    }),
  }),
  browser: {
    fromPixels: jest.fn().mockReturnValue({
      toFloat: jest.fn().mockReturnValue({
        div: jest.fn().mockReturnValue({
          expandDims: jest.fn().mockReturnValue('processed_tensor'),
        }),
      }),
    }),
  },
  scalar: jest.fn().mockReturnValue(255),
  dispose: jest.fn(),
}));

// Mock expo-image-manipulator
jest.mock('expo-image-manipulator', () => ({
  manipulateAsync: jest.fn().mockResolvedValue({ uri: 'manipulated_image_uri' }),
  SaveFormat: {
    JPEG: 'jpeg',
  },
}));

describe('ShapeDetector', () => {
  let shapeDetector: ShapeDetector;
  const mockPhoto: Camera.PhotoFile = {
    uri: 'test_uri',
    width: 1000,
    height: 1000,
  };

  beforeEach(() => {
    shapeDetector = new ShapeDetector();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('initialize', () => {
    it('should initialize successfully', async () => {
      await expect(shapeDetector.initialize()).resolves.not.toThrow();
      expect(tf.ready).toHaveBeenCalled();
      expect(tf.loadLayersModel).toHaveBeenCalled();
    });

    it('should handle initialization errors', async () => {
      const error = new Error('Initialization failed');
      (tf.ready as jest.Mock).mockRejectedValueOnce(error);

      await expect(shapeDetector.initialize()).rejects.toThrow(error);
    });
  });

  describe('detectShape', () => {
    beforeEach(async () => {
      await shapeDetector.initialize();
    });

    it('should detect a shape successfully', async () => {
      const result = await shapeDetector.detectShape(mockPhoto);

      expect(result).toEqual({
        shape: 'circle',
        confidence: 0.9,
      });
    });

    it('should return unknown shape on error', async () => {
      (tf.browser.fromPixels as jest.Mock).mockImplementationOnce(() => {
        throw new Error('Processing error');
      });

      const result = await shapeDetector.detectShape(mockPhoto);

      expect(result).toEqual({
        shape: 'unknown',
        confidence: 0,
      });
    });
  });

  describe('generateFeedback', () => {
    it('should generate success feedback for correct shape', () => {
      const feedback = shapeDetector.generateFeedback('circle', 'circle');
      expect(feedback).toContain('Great job');
      expect(feedback).toContain('circle');
    });

    it('should generate guidance feedback for unknown shape', () => {
      const feedback = shapeDetector.generateFeedback('unknown', 'circle');
      expect(feedback).toContain('closer to the camera');
    });

    it('should generate correction feedback for wrong shape', () => {
      const feedback = shapeDetector.generateFeedback('square', 'circle');
      expect(feedback).toContain('That\'s a square');
      expect(feedback).toContain('find a circle');
    });
  });

  describe('isCorrectShape', () => {
    it('should return true for correct shape with high confidence', () => {
      const result: ShapeDetectionResult = {
        shape: 'circle',
        confidence: 0.8,
      };

      expect(shapeDetector.isCorrectShape(result, 'circle')).toBe(true);
    });

    it('should return false for correct shape with low confidence', () => {
      const result: ShapeDetectionResult = {
        shape: 'circle',
        confidence: 0.6,
      };

      expect(shapeDetector.isCorrectShape(result, 'circle')).toBe(false);
    });

    it('should return false for wrong shape', () => {
      const result: ShapeDetectionResult = {
        shape: 'square',
        confidence: 0.9,
      };

      expect(shapeDetector.isCorrectShape(result, 'circle')).toBe(false);
    });

    it('should use custom confidence threshold', () => {
      const result: ShapeDetectionResult = {
        shape: 'circle',
        confidence: 0.6,
      };

      expect(shapeDetector.isCorrectShape(result, 'circle', 0.5)).toBe(true);
    });
  });
}); 