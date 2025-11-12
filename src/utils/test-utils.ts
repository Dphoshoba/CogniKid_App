export const Alert = {
  alert: jest.fn(),
};

export const mockNavigation = {
  navigate: jest.fn(),
  goBack: jest.fn(),
  setOptions: jest.fn(),
};

export const mockRoute = {
  params: {},
};

export const mockDimensions = {
  get: jest.fn(() => ({
    width: 375,
    height: 812,
  })),
};

export const mockGestureHandler = {
  PanGestureHandler: jest.fn(),
  State: {
    ACTIVE: 'ACTIVE',
    END: 'END',
  },
};

export const mockSvg = {
  Svg: jest.fn(),
  Path: jest.fn(),
  Circle: jest.fn(),
  Rect: jest.fn(),
}; 