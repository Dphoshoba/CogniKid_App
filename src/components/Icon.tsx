import React from 'react';

interface IconProps {
  name: string;
  size?: number;
  color?: string;
  style?: React.CSSProperties;
}

const Icon: React.FC<IconProps> = ({ name, size = 24, color = '#000000', style }) => {
  return (
    <span
      className="material-icons"
      style={{
        fontSize: size,
        color: color,
        ...style,
      }}
    >
      {name}
    </span>
  );
};

export default Icon; 