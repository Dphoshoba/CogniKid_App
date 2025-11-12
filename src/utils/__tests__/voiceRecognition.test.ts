import VoiceRecognition from '../voiceRecognition';

class MockRecognition {
  continuous = false;
  interimResults = false;
  lang = '';
  onresult: ((event: SpeechRecognitionEvent) => void) | null = null;
  start = jest.fn();
  stop = jest.fn();
}

class MockSpeechSynthesisUtterance {
  text: string;
  lang = '';
  pitch = 0;
  rate = 0;
  onend: (() => void) | null = null;
  onerror: ((error: Event) => void) | null = null;

  constructor(text: string) {
    this.text = text;
  }
}

describe('VoiceRecognition (web speech API)', () => {
  let recognitionInstance: MockRecognition;
  const speakMock = jest.fn();

  beforeEach(() => {
    recognitionInstance = new MockRecognition();

    (window as any).SpeechRecognition = jest
      .fn()
      .mockImplementation(() => recognitionInstance);
    (window as any).webkitSpeechRecognition = undefined;
    (window as any).speechSynthesis = {
      speak: jest.fn((utterance: MockSpeechSynthesisUtterance) => {
        speakMock(utterance);
        utterance.onend?.();
      })
    };
    (window as any).SpeechSynthesisUtterance = MockSpeechSynthesisUtterance;
    speakMock.mockClear();
  });

  afterEach(() => {
    delete (window as any).SpeechRecognition;
    delete (window as any).webkitSpeechRecognition;
    delete (window as any).speechSynthesis;
    delete (window as any).SpeechSynthesisUtterance;
  });

  it('throws during initialization when the browser lacks support', async () => {
    delete (window as any).SpeechRecognition;
    delete (window as any).speechSynthesis;

    const voiceRecognition = new VoiceRecognition();
    await expect(voiceRecognition.initialize()).rejects.toThrow(
      'Speech recognition is not supported in this browser'
    );
  });

  it('reports support when APIs are available', () => {
    const voiceRecognition = new VoiceRecognition();
    expect(voiceRecognition.isSupported()).toBe(true);
  });

  it('starts listening and emits results', async () => {
    const voiceRecognition = new VoiceRecognition();
    await voiceRecognition.initialize();

    const onResult = jest.fn();
    await voiceRecognition.startListening(onResult);

    expect(recognitionInstance.start).toHaveBeenCalled();

    const mockEvent = {
      results: [
        [{ transcript: 'hello world' }],
        [{ transcript: 'final result' }]
      ]
    } as unknown as SpeechRecognitionEvent;

    recognitionInstance.onresult?.(mockEvent);
    expect(onResult).toHaveBeenCalledWith('final result');
  });

  it('ignores duplicate start requests', async () => {
    const voiceRecognition = new VoiceRecognition();
    await voiceRecognition.initialize();

    await voiceRecognition.startListening(() => undefined);
    await voiceRecognition.startListening(() => undefined);

    expect(recognitionInstance.start).toHaveBeenCalledTimes(1);
  });

  it('stops listening when requested', async () => {
    const voiceRecognition = new VoiceRecognition();
    await voiceRecognition.initialize();

    await voiceRecognition.startListening(() => undefined);
    await voiceRecognition.stopListening();

    expect(recognitionInstance.stop).toHaveBeenCalledTimes(1);
  });

  it('speaks using the browser speech synthesis API', async () => {
    const voiceRecognition = new VoiceRecognition({
      language: 'en-US',
      pitch: 1.1,
      rate: 0.9
    });
    await voiceRecognition.initialize();

    await voiceRecognition.speak('Hello there');

    expect(speakMock).toHaveBeenCalled();
    const utterance = speakMock.mock.calls[0][0] as MockSpeechSynthesisUtterance;
    expect(utterance.text).toBe('Hello there');
    expect(utterance.lang).toBe('en-US');
    expect(utterance.pitch).toBe(1.1);
    expect(utterance.rate).toBe(0.9);
  });
});
