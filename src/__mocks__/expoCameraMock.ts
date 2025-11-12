export const Camera = {
  requestCameraPermissionsAsync: jest.fn().mockResolvedValue({ status: 'granted' }),
  Constants: {
    Type: {
      front: 'front',
      back: 'back'
    }
  }
};

const expoCameraMock = {
  Camera
};

export default expoCameraMock;

