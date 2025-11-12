import React from 'react';
import { useNavigate } from 'react-router-dom';
import './AgeSelectionScreen.css';

interface AgeGroup {
  id: string;
  title: string;
  description: string;
  route: string;
  icon: string;
  gradient: string;
}

const ageGroups: AgeGroup[] = [
  {
    id: 'infant-toddler',
    title: 'Infant & Toddler',
    description: 'Ages 0-3',
    route: '/infant-toddler',
    icon: '🎯', // Stacking rings
    gradient: 'linear-gradient(135deg, #FFE082 0%, #FFB74D 100%)', // Soft yellow
  },
  {
    id: 'early-childhood',
    title: 'Early Childhood',
    description: 'Ages 3-6',
    route: '/early-childhood',
    icon: '📚', // Book with rainbow
    gradient: 'linear-gradient(135deg, #A5D6A7 0%, #81C784 100%)', // Mint green
  },
  {
    id: 'pre-teen',
    title: 'Pre-Teen',
    description: 'Ages 7-12',
    route: '/pre-teen',
    icon: '⭐', // Stars
    gradient: 'linear-gradient(135deg, #F8BBD0 0%, #F48FB1 100%)', // Coral pink
  },
  {
    id: 'teen-adult',
    title: 'Teen & Adult',
    description: 'Ages 13+',
    route: '/teen-adult',
    icon: '📖', // Stack of books
    gradient: 'linear-gradient(135deg, #CE93D8 0%, #BA68C8 100%)', // Lavender
  },
  {
    id: 'parent',
    title: 'Parent Portal',
    description: 'Monitor progress',
    route: '/parent',
    icon: '👨‍👩‍👧‍👦', // Family icon
    gradient: 'linear-gradient(135deg, #90CAF9 0%, #64B5F6 100%)', // Sky blue
  },
];

const AgeSelectionScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="age-selection-container">
      <div className="age-selection-header">
        <button 
          className="back-button"
          onClick={() => navigate('/')}
          aria-label="Go back to home"
        >
          <span className="back-arrow">←</span>
          <span>Home</span>
        </button>
      </div>
      
      <h1 className="age-selection-title">Select Your Age Group</h1>
      
      <div className="age-cards-grid">
        {ageGroups.map((group) => (
          <button
            key={group.id}
            className="age-card"
            onClick={() => navigate(group.route)}
            style={{ background: group.gradient }}
            aria-label={`Go to ${group.title}`}
          >
            <div className="age-card-icon">{group.icon}</div>
            <h2 className="age-card-title">{group.title}</h2>
            <p className="age-card-description">{group.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
};

export default AgeSelectionScreen;
