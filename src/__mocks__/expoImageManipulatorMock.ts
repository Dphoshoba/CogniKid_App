export const SaveFormat = {
  PNG: 'png',
  JPEG: 'jpeg',
  WEBP: 'webp'
};

export const manipulateAsync = jest.fn(async (uri: string) => ({
  uri,
  width: 100,
  height: 100,
  base64: null
}));

const expoImageManipulatorMock = {
  SaveFormat,
  manipulateAsync
};

export default expoImageManipulatorMock;

