import React from 'react';
import ShapeDisplay from './ShapeDisplay';
import styles from '../../styles/Components.module.css';

interface FallbackContentProps {
  exerciseId: string;
  exerciseType?: string;
  question?: string;
  imageAlt?: string;
}

const FallbackContent: React.FC<FallbackContentProps> = ({ 
  exerciseId, 
  exerciseType, 
  question, 
  imageAlt 
}) => {
  // Shape-related exercises
  if (exerciseId.includes('shape') || exerciseId.includes('basic-shapes')) {
    return (
      <ShapeDisplay 
        shapes={[
          { type: 'square', color: '#4CAF50', size: 80 },
          { type: 'rectangle', color: '#2196F3', size: 80 },
          { type: 'triangle', color: '#FF9800', size: 80 }
        ]}
        title="Look at these shapes"
      />
    );
  }

  // Color-related exercises
  if (exerciseId.includes('color') || exerciseId.includes('matching')) {
    return (
      <div className={styles.colorDisplayContainer}>
        <h3>Color Matching</h3>
        <div className={styles.colorSwatches}>
          <div className={styles.colorSwatch} style={{ backgroundColor: '#FF0000' }}>Red</div>
          <div className={styles.colorSwatch} style={{ backgroundColor: '#00FF00' }}>Green</div>
          <div className={styles.colorSwatch} style={{ backgroundColor: '#0000FF' }}>Blue</div>
          <div className={styles.colorSwatch} style={{ backgroundColor: '#FFFF00' }}>Yellow</div>
        </div>
      </div>
    );
  }

  // Number/counting exercises
  if (exerciseId.includes('count') || exerciseId.includes('number') || exerciseId.includes('star')) {
    return (
      <div className={styles.numberDisplayContainer}>
        <h3>Count the Stars</h3>
        <div className={styles.starsContainer}>
          {[1, 2, 3, 4, 5].map(num => (
            <div key={num} className={styles.star}>⭐</div>
          ))}
        </div>
      </div>
    );
  }

  // Pattern exercises
  if (exerciseId.includes('pattern') || exerciseId.includes('sequence')) {
    return (
      <div className={styles.patternDisplayContainer}>
        <h3>Pattern Sequence</h3>
        <div className={styles.patternContainer}>
          <div className={styles.patternItem} style={{ backgroundColor: '#FF0000' }}>🔴</div>
          <div className={styles.patternItem} style={{ backgroundColor: '#00FF00' }}>🟢</div>
          <div className={styles.patternItem} style={{ backgroundColor: '#FF0000' }}>🔴</div>
          <div className={styles.patternItem} style={{ backgroundColor: '#00FF00' }}>🟢</div>
          <div className={styles.patternItem} style={{ backgroundColor: '#FF0000' }}>🔴</div>
        </div>
      </div>
    );
  }

  // Animal exercises
  if (exerciseId.includes('animal') || exerciseId.includes('sound')) {
    return (
      <div className={styles.animalDisplayContainer}>
        <h3>Animal Sounds</h3>
        <div className={styles.animalsContainer}>
          <div className={styles.animal}>🐱 Cat</div>
          <div className={styles.animal}>🐶 Dog</div>
          <div className={styles.animal}>🐄 Cow</div>
          <div className={styles.animal}>🦆 Duck</div>
        </div>
      </div>
    );
  }

  // Letter exercises
  if (exerciseId.includes('letter') || exerciseId.includes('alphabet')) {
    return (
      <div className={styles.letterDisplayContainer}>
        <h3>Letter Recognition</h3>
        <div className={styles.lettersContainer}>
          <div className={styles.letter}>A</div>
          <div className={styles.letter}>B</div>
          <div className={styles.letter}>C</div>
        </div>
      </div>
    );
  }

  // Shellfish/marine exercises
  if (exerciseId.includes('shellfish') || exerciseId.includes('crab') || exerciseId.includes('lobster') || exerciseId.includes('clam') || exerciseId.includes('oyster') || question?.toLowerCase().includes('shellfish') || question?.toLowerCase().includes('crab') || question?.toLowerCase().includes('lobster')) {
    return (
      <div className={styles.animalDisplayContainer}>
        <h3>Shellfish</h3>
        <div className={styles.animalsContainer}>
          <div className={styles.animal}>🦀 Crab</div>
          <div className={styles.animal}>🦞 Lobster</div>
          <div className={styles.animal}>🦐 Shrimp</div>
          <div className={styles.animal}>🦪 Oyster</div>
        </div>
        <p style={{ marginTop: '10px', color: '#666' }}>Shellfish are animals that live in water with shells or hard outer coverings</p>
      </div>
    );
  }

  // Hardware tools exercises
  if (exerciseId.includes('bolt') || exerciseId.includes('nut') || exerciseId.includes('hardware') || exerciseId.includes('screw') || exerciseId.includes('nail') || question?.toLowerCase().includes('bolt') || question?.toLowerCase().includes('nut') || question?.toLowerCase().includes('hardware')) {
    return (
      <div className={styles.animalDisplayContainer}>
        <h3>Hardware Tools</h3>
        <div className={styles.animalsContainer}>
          <div className={styles.animal}>🔩 Bolt & Nut</div>
          <div className={styles.animal}>🔨 Hammer</div>
          <div className={styles.animal}>⚙️ Screw</div>
          <div className={styles.animal}>📎 Washer</div>
        </div>
        <p style={{ marginTop: '10px', color: '#666' }}>Hardware tools are metal pieces used to join, fasten, or secure materials together. Bolts and nuts work as a team!</p>
      </div>
    );
  }

  // Triangle/geometry exercises
  if (exerciseId.includes('triangle') || exerciseId.includes('angle') || exerciseId.includes('geometry') || question?.toLowerCase().includes('triangle') || question?.toLowerCase().includes('angle')) {
    return (
      <div className={styles.shapeDisplayContainer}>
        <h3>Triangle Diagram</h3>
        <div className={styles.triangleDisplay}>
          <svg width="200" height="200" viewBox="0 0 200 200" style={{ maxWidth: '100%', height: 'auto' }}>
            <polygon points="100,20 180,170 20,170" fill="none" stroke="#2196F3" strokeWidth="3" />
            <text x="100" y="50" fontSize="16" textAnchor="middle" fill="#FF9800">α</text>
            <text x="160" y="140" fontSize="16" textAnchor="middle" fill="#FF9800">β</text>
            <text x="40" y="140" fontSize="16" textAnchor="middle" fill="#FF9800">θ</text>
            <text x="100" y="195" fontSize="14" textAnchor="middle" fill="#666">α + β + θ = 180°</text>
          </svg>
        </div>
        <p style={{ marginTop: '10px', color: '#666' }}>The sum of all interior angles in any triangle is always 180°</p>
      </div>
    );
  }

  // Default fallback
  return (
    <div className={styles.defaultFallback}>
      <h3>Interactive Content</h3>
      <p>This exercise contains interactive content that will help you learn!</p>
      <div className={styles.placeholderContent}>
        <div className={styles.placeholderBox}>📚</div>
        <div className={styles.placeholderBox}>🎯</div>
        <div className={styles.placeholderBox}>✨</div>
      </div>
    </div>
  );
};

export default FallbackContent;


