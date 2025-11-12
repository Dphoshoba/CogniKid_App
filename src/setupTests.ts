// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';
import '@testing-library/jest-dom/extend-expect';

// Let React know tests are running in an act-enabled environment to silence legacy warnings.
(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

// Extend Jest matchers
declare global {
  namespace jest {
    interface Matchers<R> {
      toHaveTextContent: (text: string) => R;
      toBeVisible: () => R;
      toBeEnabled: () => R;
      toHaveStyle: (style: object) => R;
    }
  }
} 

// Silence noisy framework deprecation warnings that don't affect test outcomes.
const suppressedMessages = ['ReactDOMTestUtils.act', 'React Router Future Flag Warning', 'Shape detection error'];

const originalConsoleError = console.error.bind(console);
const originalConsoleWarn = console.warn.bind(console);

jest.spyOn(console, 'error').mockImplementation((...args: unknown[]) => {
  const suppress = args.some(
    (arg) => typeof arg === 'string' && suppressedMessages.some((msg) => arg.toString().includes(msg))
  );
  if (!suppress) {
    originalConsoleError(...args);
  }
});

jest.spyOn(console, 'warn').mockImplementation((...args: unknown[]) => {
  const suppress = args.some(
    (arg) => typeof arg === 'string' && suppressedMessages.some((msg) => arg.toString().includes(msg))
  );
  if (!suppress) {
    originalConsoleWarn(...args);
  }
});