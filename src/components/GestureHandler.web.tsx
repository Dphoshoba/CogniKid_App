import React from 'react';

interface GestureHandlerProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
  onClick?: () => void;
  onMouseDown?: () => void;
  onMouseUp?: () => void;
  onMouseMove?: (event: React.MouseEvent) => void;
}

export const GestureHandlerRootView: React.FC<GestureHandlerProps> = ({
  children,
  style,
  ...props
}) => {
  return (
    <div style={{ flex: 1, ...style }} {...props}>
      {children}
    </div>
  );
};

export default GestureHandlerRootView; 