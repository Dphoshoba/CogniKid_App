// Mock implementation of react-native-reanimated for web
const Reanimated = {
  useSharedValue: (initialValue) => ({ value: initialValue }),
  useAnimatedStyle: () => ({}),
  withSpring: (toValue) => toValue,
  withTiming: (toValue) => toValue,
  withSequence: (...animations) => animations[animations.length - 1],
  withDelay: (delay, animation) => animation,
  interpolate: (value, input, output) => output[0],
  Extrapolate: {
    CLAMP: 'clamp',
    EXTEND: 'extend',
    IDENTITY: 'identity',
  },
  createAnimatedComponent: (component) => component,
  runOnJS: (fn) => fn,
  runOnUI: (fn) => fn,
  measure: () => ({
    x: 0,
    y: 0,
    width: 0,
    height: 0,
    pageX: 0,
    pageY: 0,
  }),
};

export const {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  withSequence,
  withDelay,
  interpolate,
  Extrapolate,
  createAnimatedComponent,
  runOnJS,
  runOnUI,
  measure,
} = Reanimated;

export default Reanimated; 