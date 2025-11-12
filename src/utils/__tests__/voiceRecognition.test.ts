import VoiceRecognition from '../voiceRecognition';
import * as Speech from 'expo-speech';
import { Audio } from 'expo-av';

// Mock expo-speech
jest.mock('expo-speech', () => ({
  speak: jest.fn(),
}));

// Mock expo-av
jest.mock('expo-av', () => ({
  Audio: {
    Recording: jest.fn().mockImplementation(() => ({
      prepareToRecordAsync: jest.fn().mockResolvedValue(undefined),
      startAsync: jest.fn().mockResolvedValue(undefined),
      stopAndUnloadAsync: jest.fn().mockResolvedValue(undefined),
      getURI: jest.fn().mockReturnValue('recording_uri'),
    })),
    Sound: {
      createAsync: jest.fn().mockResolvedValue({ sound: { playAsync: jest.fn() } }),
    },
    requestPermissionsAsync: jest.fn().mockResolvedValue({ granted: true }),
    setAudioModeAsync: jest.fn().mockResolvedValue(undefined),
  },
}));

describe('VoiceRecognition', () => {
  let voiceRecognition: VoiceRecognition;

  beforeEach(() => {
    voiceRecognition = new VoiceRecognition();
    jest.clearAllMocks();
  });

  describe('initialize', () => {
    it('should initialize successfully', async () => {
      await expect(voiceRecognition.initialize()).resolves.not.toThrow();
      expect(Audio.requestPermissionsAsync).toHaveBeenCalled();
      expect(Audio.setAudioModeAsync).toHaveBeenCalledWith({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });
    });

    it('should handle initialization errors', async () => {
      const error = new Error('Permission denied');
      (Audio.requestPermissionsAsync as jest.Mock).mockRejectedValueOnce(error);

      await expect(voiceRecognition.initialize()).rejects.toThrow(error);
    });
  });

  describe('startListening', () => {
    beforeEach(async () => {
      await voiceRecognition.initialize();
    });

    it('should start recording successfully', async () => {
      await expect(voiceRecognition.startListening()).resolves.not.toThrow();
      expect(Audio.Recording).toHaveBeenCalled();
    });

    it('should not start if already listening', async () => {
      await voiceRecognition.startListening();
      await voiceRecognition.startListening();
      expect(Audio.Recording).toHaveBeenCalledTimes(1);
    });

    it('should handle recording errors', async () => {
      const error = new Error('Recording failed');
      const mockRecording = new Audio.Recording();
      (mockRecording.startAsync as jest.Mock).mockRejectedValueOnce(error);

      const onError = jest.fn();
      await voiceRecognition.startListening({ onError });

      expect(onError).toHaveBeenCalledWith(error);
    });
  });

  describe('stopListening', () => {
    beforeEach(async () => {
      await voiceRecognition.initialize();
      await voiceRecognition.startListening();
    });

    it('should stop recording successfully', async () => {
      const uri = await voiceRecognition.stopListening();
      expect(uri).toBe('recording_uri');
    });

    it('should handle stop errors', async () => {
      const error = new Error('Stop failed');
      const mockRecording = new Audio.Recording();
      (mockRecording.stopAndUnloadAsync as jest.Mock).mockRejectedValueOnce(error);

      await expect(voiceRecognition.stopListening()).rejects.toThrow(error);
    });
  });

  describe('speak', () => {
    it('should speak text successfully', async () => {
      const text = 'Hello world';
      await voiceRecognition.speak(text);

      expect(Speech.speak).toHaveBeenCalledWith(text, {
        language: 'en-US',
        pitch: 1.0,
        rate: 0.8,
      });
    });

    it('should use custom speech options', async () => {
      const text = 'Hello world';
      const options = {
        language: 'es-ES',
        pitch: 1.2,
        rate: 1.0,
      };

      await voiceRecognition.speak(text, options);

      expect(Speech.speak).toHaveBeenCalledWith(text, options);
    });
  });

  describe('provideFeedback', () => {
    it('should provide success feedback with higher pitch', async () => {
      await voiceRecognition.provideFeedback({
        type: 'success',
        message: 'Great job!',
      });

      expect(Speech.speak).toHaveBeenCalledWith('Great job!', {
        language: 'en-US',
        pitch: 1.2,
        rate: 0.9,
      });
    });

    it('should provide encouragement feedback', async () => {
      await voiceRecognition.provideFeedback({
        type: 'encouragement',
        message: 'Keep trying!',
      });

      expect(Speech.speak).toHaveBeenCalledWith('Keep trying!', {
        language: 'en-US',
        pitch: 1.1,
        rate: 0.85,
      });
    });

    it('should provide correction feedback with lower pitch', async () => {
      await voiceRecognition.provideFeedback({
        type: 'correction',
        message: 'Try again',
      });

      expect(Speech.speak).toHaveBeenCalledWith('Try again', {
        language: 'en-US',
        pitch: 0.9,
        rate: 0.75,
      });
    });
  });

  describe('matchesPhrase', () => {
    it('should match exact phrases', () => {
      expect(voiceRecognition.matchesPhrase('hello world', 'hello world')).toBe(true);
    });

    it('should match phrases case-insensitively', () => {
      expect(voiceRecognition.matchesPhrase('Hello World', 'hello world')).toBe(true);
    });

    it('should match partial phrases', () => {
      expect(voiceRecognition.matchesPhrase('hello beautiful world', 'hello world')).toBe(true);
    });

    it('should handle whitespace', () => {
      expect(voiceRecognition.matchesPhrase('  hello  world  ', 'hello world')).toBe(true);
    });
  });

  describe('analyzeSpeechPattern', () => {
    it('should analyze short phrases', () => {
      const result = voiceRecognition.analyzeSpeechPattern('hello');
      expect(result.clarity).toBeLessThan(1);
      expect(result.confidence).toBe(0.5);
      expect(result.completeness).toBeLessThan(1);
    });

    it('should analyze medium phrases', () => {
      const result = voiceRecognition.analyzeSpeechPattern('hello world today');
      expect(result.clarity).toBeLessThan(1);
      expect(result.confidence).toBe(0.8);
      expect(result.completeness).toBe(1);
    });

    it('should analyze long phrases', () => {
      const result = voiceRecognition.analyzeSpeechPattern('this is a longer phrase with many words');
      expect(result.clarity).toBe(1);
      expect(result.confidence).toBe(0.8);
      expect(result.completeness).toBe(1);
    });
  });
}); 