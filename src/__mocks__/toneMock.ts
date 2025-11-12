const PolySynth = jest.fn().mockImplementation(() => ({
  toDestination: jest.fn().mockReturnThis(),
  triggerAttackRelease: jest.fn(),
  dispose: jest.fn()
}));

export { PolySynth };

