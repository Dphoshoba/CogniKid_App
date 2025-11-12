const path = require('path');
const { defaults } = require('jest-config');
const babelConfigPath = path.resolve(__dirname, 'babel.config.js');

module.exports = {
  preset: 'ts-jest/presets/js-with-ts',
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.ts'],
  moduleFileExtensions: [...new Set([...defaults.moduleFileExtensions, 'ts', 'tsx'])],
  moduleNameMapper: {
    '\\.(css|less|scss|sass)$': '<rootDir>/src/__mocks__/styleMock.js',
    '\\.(png|jpg|jpeg|gif|svg|mp3|mp4|wav)$': '<rootDir>/src/__mocks__/fileMock.js',
    '^@testing-library/react-native$': '<rootDir>/src/__mocks__/reactNativeTestingLibrary.ts',
    '^expo-speech$': '<rootDir>/src/__mocks__/expoSpeechMock.ts',
    '^expo-camera$': '<rootDir>/src/__mocks__/expoCameraMock.ts',
    '^expo-image-manipulator$': '<rootDir>/src/__mocks__/expoImageManipulatorMock.ts',
    '^tone$': '<rootDir>/src/__mocks__/toneMock.ts'
  },
  transform: {
    '^.+\\.(ts|tsx)$': [
      'ts-jest',
      {
        tsconfig: 'tsconfig.json',
        diagnostics: false
      }
    ],
    '^.+\\.(js|jsx|mjs|cjs)$': [
      'babel-jest',
      { configFile: babelConfigPath }
    ]
  },
  transformIgnorePatterns: ['/node_modules/']
};

