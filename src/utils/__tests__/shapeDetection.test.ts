import { detectShape } from '../shapeDetection';
import * as tf from '@tensorflow/tfjs';

jest.mock('@tensorflow/tfjs', () => {
  const divReturn = {
    dispose: jest.fn()
  };

  const expandReturn = {
    div: jest.fn().mockReturnValue(divReturn),
    dispose: jest.fn()
  };

  const toFloatReturn = {
    expandDims: jest.fn().mockReturnValue(expandReturn)
  };

  const resizeReturn = {
    toFloat: jest.fn().mockReturnValue(toFloatReturn)
  };

  const browserMock = {
    fromPixels: jest.fn().mockReturnValue({
      resizeBilinear: jest.fn().mockReturnValue(resizeReturn)
    })
  };

  const predictMock = jest.fn();

  return {
    browser: browserMock,
    loadGraphModel: jest.fn().mockResolvedValue({ predict: predictMock }),
    setBackend: jest.fn(),
    __predictMock: predictMock
  };
});

describe('detectShape', () => {
  const mockImageData = {
    data: new Uint8ClampedArray(400),
    width: 10,
    height: 10
  } as unknown as ImageData;

  let mockTensor: { dispose: jest.Mock };
  let mockPredictions: { data: jest.Mock; dispose: jest.Mock };
  let mockPredict: jest.Mock;

  beforeEach(() => {
    mockTensor = { dispose: jest.fn() };
    mockPredictions = {
      data: jest.fn().mockResolvedValue([0.92, 0.04, 0.02]),
      dispose: jest.fn()
    };

    mockPredict = (tf as any).__predictMock;
    mockPredict.mockReset();
    mockPredict.mockReturnValue(mockPredictions);

    (tf.browser.fromPixels as jest.Mock).mockReturnValue({
      resizeBilinear: jest.fn().mockReturnValue({
        toFloat: jest.fn().mockReturnValue({
          expandDims: jest.fn().mockReturnValue({
            div: jest.fn().mockReturnValue(mockTensor),
            dispose: jest.fn()
          })
        })
      })
    });
  });

  it('returns the detected shape when confidence exceeds the threshold', async () => {
    const result = await detectShape(mockImageData);

    expect(result.shape).toBe('circle');
    expect(result.confidence).toBeCloseTo(0.92);
    expect(mockPredict).toHaveBeenCalled();
    expect(mockTensor.dispose).toHaveBeenCalled();
    expect(mockPredictions.dispose).toHaveBeenCalled();
  });

  it('returns unknown when confidence is below the threshold', async () => {
    mockPredictions.data.mockResolvedValueOnce([0.4, 0.35, 0.25]);

    const result = await detectShape(mockImageData);

    expect(result.shape).toBe('unknown');
    expect(result.confidence).toBeCloseTo(0.4);
  });

  it('falls back to unknown when an error occurs', async () => {
    mockPredict.mockImplementationOnce(() => {
      throw new Error('Inference failure');
    });

    const result = await detectShape(mockImageData);

    expect(result).toEqual({ shape: 'unknown', confidence: 0 });
  });
});
