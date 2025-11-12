import React from 'react';
import { render, fireEvent, act } from '@testing-library/react-native';
import { Camera } from 'expo-camera';
import * as tf from '@tensorflow/tfjs';
import * as faceDetection from '@tensorflow-models/face-detection';
import { EmotionRecognition } from '../EmotionRecognition';

// Mock the native modules
jest.mock('expo-camera', () => ({
  Camera: {
    requestCameraPermissionsAsync: jest.fn().mockResolvedValue({ status: 'granted' }),
    Constants: {
      Type: {
        front: 'front',
      },
    },
  },
}));

jest.mock('@tensorflow/tfjs', () => ({
  ready: jest.fn().mockResolvedValue(undefined),
  loadLayersModel: jest.fn().mockResolvedValue({
    predict: jest.fn().mockReturnValue({
      data: jest.fn().mockResolvedValue([0.1, 0.8, 0.05, 0.03, 0.02]), // High confidence for 'sad'
    }),
  }),
  image: {
    cropAndResize: jest.fn().mockReturnValue({
      expandDims: jest.fn().mockReturnValue('processed_tensor'),
    }),
  },
  browser: {
    fromPixels: jest.fn().mockReturnValue({
      expandDims: jest.fn().mockReturnValue('expanded_tensor'),
    }),
  },
  dispose: jest.fn(),
}));

jest.mock('@tensorflow-models/face-detection', () => ({
  SupportedModels: {
    MediaPipeFaceDetector: 'MediaPipeFaceDetector',
  },
  createDetector: jest.fn().mockResolvedValue({
    estimateFaces: jest.fn().mockResolvedValue([
      {
        box: {
          xMin: 0,
          yMin: 0,
          xMax: 100,
          yMax: 100,
        },
      },
    ]),
  }),
}));

jest.mock('expo-av', () => ({
  Audio: {
    Sound: {
      createAsync: jest.fn().mockResolvedValue({
        sound: {
          playAsync: jest.fn(),
          unloadAsync: jest.fn(),
        },
      }),
    },
  },
}));

describe('EmotionRecognition', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should request camera permissions on mount', async () => {
    await act(async () => {
      render(<EmotionRecognition />);
    });

    expect(Camera.requestCameraPermissionsAsync).toHaveBeenCalled();
  });

  it('should initialize TensorFlow and models', async () => {
    await act(async () => {
      render(<EmotionRecognition />);
    });

    expect(tf.ready).toHaveBeenCalled();
    expect(faceDetection.createDetector).toHaveBeenCalled();
    expect(tf.loadLayersModel).toHaveBeenCalled();
  });

  it('should show loading state while initializing', () => {
    const { getByText } = render(<EmotionRecognition />);
    expect(getByText('Loading AI models...')).toBeTruthy();
  });

  it('should handle camera permission denied', async () => {
    (Camera.requestCameraPermissionsAsync as jest.Mock).mockResolvedValueOnce({
      status: 'denied',
    });

    const { getByText } = render(<EmotionRecognition />);
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 0));
    });

    expect(getByText('No access to camera')).toBeTruthy();
  });

  it('should call onEmotionDetected when emotion is detected', async () => {
    const onEmotionDetected = jest.fn();
    const { getByText } = render(
      <EmotionRecognition onEmotionDetected={onEmotionDetected} />
    );

    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 0));
    });

    // Simulate a frame processed with emotion detection
    const tensorCamera = getByText('SAD');
    expect(tensorCamera).toBeTruthy();
    expect(onEmotionDetected).toHaveBeenCalledWith('sad', 0.8);
  });

  it('should provide feedback in teaching mode', async () => {
    const { getByText } = render(
      <EmotionRecognition isTeachingMode targetEmotion="sad" />
    );

    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 0));
    });

    expect(getByText('Great job! You showed the correct emotion! 🌟')).toBeTruthy();
  });

  it('should handle errors gracefully', async () => {
    const onError = jest.fn();
    (tf.ready as jest.Mock).mockRejectedValueOnce(new Error('TF initialization failed'));

    await act(async () => {
      render(<EmotionRecognition onError={onError} />);
    });

    expect(onError).toHaveBeenCalledWith(expect.any(Error));
  });

  it('should toggle camera active state', async () => {
    const { getByText } = render(<EmotionRecognition />);

    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 0));
    });

    const pauseButton = getByText('Pause');
    fireEvent.press(pauseButton);

    expect(getByText('Resume')).toBeTruthy();
  });

  it('should cleanup resources on unmount', async () => {
    const { unmount } = render(<EmotionRecognition />);

    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 0));
    });

    unmount();

    // Verify cleanup
    expect(tf.dispose).toHaveBeenCalled();
  });
}); 