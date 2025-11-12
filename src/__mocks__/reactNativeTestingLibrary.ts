import * as rtl from '@testing-library/react';

const fireEvent = {
  ...rtl.fireEvent,
  press: (element: Element | Window | Document | Node) => rtl.fireEvent.click(element),
  changeText: (element: Element, value: string) =>
    rtl.fireEvent.change(element, { target: { value } })
};

export const render = rtl.render;
export const cleanup = rtl.cleanup;
export const act = rtl.act;
export const within = rtl.within;
export const screen = rtl.screen;

export { fireEvent };

const reactNativeTestingLibraryMock = {
  ...rtl,
  fireEvent,
  render
};

export default reactNativeTestingLibraryMock;

