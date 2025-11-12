export const speak = jest.fn();
export const stop = jest.fn();
export const getAvailableVoicesAsync = jest.fn().mockResolvedValue([]);
export const isSpeakingAsync = jest.fn().mockResolvedValue(false);

const expoSpeechMock = {
  speak,
  stop,
  getAvailableVoicesAsync,
  isSpeakingAsync
};

export default expoSpeechMock;

