import React, { useState } from 'react';
import styles from '../../styles/Components.module.css';

const UserManual: React.FC = () => {
  const [selectedSection, setSelectedSection] = useState<string>('getting-started');

  const sections = [
    {
      id: 'getting-started',
      title: 'Getting Started',
      content: (
        <>
          <h3>Welcome to CogniKid!</h3>
          <p>CogniKid is an adaptive learning platform designed to help children develop essential cognitive and academic skills through engaging, interactive activities.</p>
          <h4>Key Features:</h4>
          <ul>
            <li>Adaptive Learning: Activities adjust to your child's skill level</li>
            <li>Interactive Exercises: Hands-on learning through games and puzzles</li>
            <li>Progress Tracking: Monitor your child's development</li>
            <li>Multiplayer Learning: Collaborative learning with peers</li>
          </ul>
        </>
      ),
    },
    {
      id: 'learning-modules',
      title: 'Learning Modules',
      content: (
        <>
          <h3>Available Learning Modules</h3>
          <ul>
            <li>
              <h4>Adaptive Learning</h4>
              <p>Personalized quizzes and exercises that adapt to your child's progress.</p>
            </li>
            <li>
              <h4>Virtual Laboratory</h4>
              <p>Interactive science experiments and simulations.</p>
            </li>
            <li>
              <h4>Music Learning</h4>
              <p>Introduction to musical concepts through interactive exercises.</p>
            </li>
            <li>
              <h4>Block Coding</h4>
              <p>Visual programming basics using block-based coding.</p>
            </li>
          </ul>
        </>
      ),
    },
    {
      id: 'multiplayer',
      title: 'Multiplayer Features',
      content: (
        <>
          <h3>Learning Together</h3>
          <h4>Creating a Room</h4>
          <ol>
            <li>Enter your name</li>
            <li>Click "Create Room"</li>
            <li>Share the room code with friends</li>
          </ol>
          <h4>Joining a Room</h4>
          <ol>
            <li>Enter your name</li>
            <li>Enter the room code</li>
            <li>Click "Join Room"</li>
          </ol>
          <p>Once all players are ready, the game will begin automatically!</p>
        </>
      ),
    },
    {
      id: 'accessibility',
      title: 'Accessibility Features',
      content: (
        <>
          <h3>Making Learning Accessible</h3>
          <h4>Visual Settings</h4>
          <ul>
            <li>High Contrast Mode</li>
            <li>Adjustable Font Size</li>
            <li>Color Blind Support</li>
          </ul>
          <h4>Motion & Animation</h4>
          <ul>
            <li>Reduced Motion Option</li>
            <li>Adjustable Animation Speed</li>
          </ul>
          <h4>Audio & Text</h4>
          <ul>
            <li>Text-to-Speech Support</li>
            <li>Closed Captions</li>
            <li>Multiple Language Support</li>
          </ul>
        </>
      ),
    },
    {
      id: 'parent-tools',
      title: 'Parent Tools',
      content: (
        <>
          <h3>Monitoring Progress</h3>
          <h4>Dashboard Features</h4>
          <ul>
            <li>Progress Charts</li>
            <li>Skill Development Tracking</li>
            <li>Activity History</li>
            <li>Performance Reports</li>
          </ul>
          <h4>Customization Options</h4>
          <ul>
            <li>Set Learning Goals</li>
            <li>Adjust Difficulty Levels</li>
            <li>Schedule Learning Sessions</li>
          </ul>
        </>
      ),
    },
    {
      id: 'content-creation',
      title: 'Content Creation',
      content: (
        <>
          <h3>Creating Custom Content</h3>
          <h4>Story Builder</h4>
          <ul>
            <li>Create Interactive Stories</li>
            <li>Add Multiple Choice Points</li>
            <li>Include Images and Sound</li>
          </ul>
          <h4>Custom Quizzes</h4>
          <ul>
            <li>Create Question Banks</li>
            <li>Set Difficulty Levels</li>
            <li>Add Explanations and Hints</li>
          </ul>
        </>
      ),
    },
  ];

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>User Manual</h2>
      <div className={styles.content}>
        <div className={styles.sidebar}>
          {sections.map(section => (
            <button
              key={section.id}
              className={`${styles.sectionButton} ${selectedSection === section.id ? styles.selectedSection : ''}`}
              onClick={() => setSelectedSection(section.id)}
            >
              {section.title}
            </button>
          ))}
        </div>
        <div className={styles.mainContent}>
          {sections.find(s => s.id === selectedSection)?.content}
        </div>
      </div>
    </div>
  );
};


export default UserManual; 