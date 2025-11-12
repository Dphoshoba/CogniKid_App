import React from 'react';
import styles from '../../styles/Components.module.css';

interface ShapeDisplayProps {
  shapes: Array<{
    type: 'square' | 'rectangle' | 'triangle' | 'circle' | 'star';
    color: string;
    size?: number;
  }>;
  title?: string;
}

const ShapeDisplay: React.FC<ShapeDisplayProps> = ({ shapes, title }) => {
  const renderShape = (shape: ShapeDisplayProps['shapes'][0], index: number) => {
    const size = shape.size || 80;
    const shapeStyle = {
      width: `${size}px`,
      height: `${size}px`,
      backgroundColor: shape.color,
      margin: '10px',
      display: 'inline-block',
      border: '2px solid #333',
    };

    switch (shape.type) {
      case 'square':
        return (
          <div
            key={index}
            style={shapeStyle}
            className={styles.shapeSquare}
            aria-label={`${shape.color} square`}
          />
        );
      case 'rectangle':
        return (
          <div
            key={index}
            style={{ ...shapeStyle, width: `${size * 1.5}px` }}
            className={styles.shapeRectangle}
            aria-label={`${shape.color} rectangle`}
          />
        );
      case 'triangle':
        return (
          <div
            key={index}
            style={{
              width: 0,
              height: 0,
              borderLeft: `${size/2}px solid transparent`,
              borderRight: `${size/2}px solid transparent`,
              borderBottom: `${size}px solid ${shape.color}`,
              margin: '10px',
              display: 'inline-block',
            }}
            className={styles.shapeTriangle}
            aria-label={`${shape.color} triangle`}
          />
        );
      case 'circle':
        return (
          <div
            key={index}
            style={{
              ...shapeStyle,
              borderRadius: '50%',
            }}
            className={styles.shapeCircle}
            aria-label={`${shape.color} circle`}
          />
        );
      case 'star':
        return (
          <div
            key={index}
            style={{
              ...shapeStyle,
              clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)',
            }}
            className={styles.shapeStar}
            aria-label={`${shape.color} star`}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className={styles.shapeDisplayContainer}>
      {title && <h3 className={styles.shapeDisplayTitle}>{title}</h3>}
      <div className={styles.shapesContainer}>
        {shapes.map((shape, index) => renderShape(shape, index))}
      </div>
    </div>
  );
};

export default ShapeDisplay;









