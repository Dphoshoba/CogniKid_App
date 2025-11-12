import React, { useState, useEffect } from 'react';
import styles from '../../styles/Components.module.css';

interface InteractiveDemoProps {
  type: 'code' | 'data' | 'simulation' | 'visualization' | 'game';
  title: string;
  description: string;
  onComplete?: () => void;
}

const InteractiveDemo: React.FC<InteractiveDemoProps> = ({ 
  type, 
  title, 
  description, 
  onComplete 
}) => {
  const [isActive, setIsActive] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    if (isActive) {
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            setIsActive(false);
            if (onComplete) onComplete();
            return 100;
          }
          return prev + 2;
        });
      }, 100);

      return () => clearInterval(interval);
    }
  }, [isActive, onComplete]);

  const startDemo = () => {
    setIsActive(true);
    setProgress(0);
    setCurrentStep(0);
  };

  const renderDemoContent = () => {
    switch (type) {
      case 'code':
        return (
          <div className={styles.codeDemo}>
            <div className={styles.codeEditor}>
              <div className={styles.codeHeader}>
                <span className={styles.codeTitle}>Interactive Code Editor</span>
                <div className={styles.codeButtons}>
                  <span className={styles.codeButton}></span>
                  <span className={styles.codeButton}></span>
                  <span className={styles.codeButton}></span>
                </div>
              </div>
              <div className={styles.codeContent}>
                <pre className={styles.codeText}>
{`function calculateInterest(principal, rate, time) {
  return principal * rate * time;
}

// Try changing these values:
const principal = 1000;
const rate = 0.05;
const time = 2;

console.log(calculateInterest(principal, rate, time));`}
                </pre>
              </div>
            </div>
            <div className={styles.codeOutput}>
              <div className={styles.outputHeader}>Output:</div>
              <div className={styles.outputText}>
                {isActive ? `Result: ${1000 * 0.05 * 2}` : 'Click "Run Code" to see output'}
              </div>
            </div>
          </div>
        );

      case 'data':
        return (
          <div className={styles.dataDemo}>
            <div className={styles.dataVisualization}>
              <div className={styles.chartContainer}>
                <div className={styles.chartTitle}>Sales Data Visualization</div>
                <div className={styles.chartBars}>
                  {['Jan', 'Feb', 'Mar', 'Apr', 'May'].map((month, index) => (
                    <div key={month} className={styles.chartBar}>
                      <div 
                        className={`${styles.barFill} ${isActive ? styles.barFillActive : ''}`}
                        data-height={isActive ? Math.random() * 80 + 20 : 0}
                      />
                      <span className={styles.barLabel}>{month}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className={styles.dataInsights}>
              <h4>Key Insights:</h4>
              <ul>
                <li>Peak sales in March</li>
                <li>Steady growth trend</li>
                <li>Seasonal patterns visible</li>
              </ul>
            </div>
          </div>
        );

      case 'simulation':
        return (
          <div className={styles.simulationDemo}>
            <div className={styles.simulationContainer}>
              <div className={styles.simulationTitle}>Physics Simulation</div>
              <div className={styles.simulationArea}>
                <div 
                  className={`${styles.simulationObject} ${isActive ? styles.simulationObjectActive : ''}`}
                  data-progress={progress}
                >
                  🚀
                </div>
                <div className={styles.simulationPath}></div>
              </div>
              <div className={styles.simulationControls}>
                <button 
                  className={styles.simButton}
                  onClick={startDemo}
                  disabled={isActive}
                >
                  {isActive ? 'Running...' : 'Start Simulation'}
                </button>
              </div>
            </div>
          </div>
        );

      case 'visualization':
        return (
          <div className={styles.visualizationDemo}>
            <div className={styles.vizContainer}>
              <div className={styles.vizTitle}>Interactive Network Visualization</div>
              <div className={styles.networkGraph}>
                {[1, 2, 3, 4, 5].map(node => (
                  <div 
                    key={node}
                    className={`${styles.networkNode} ${isActive ? styles.networkNodeActive : ''}`}
                    data-node={node}
                  >
                    {node}
                  </div>
                ))}
                {isActive && (
                  <svg className={styles.networkConnections}>
                    <line x1="20%" y1="30%" x2="35%" y2="45%" stroke="#2196F3" strokeWidth="2"/>
                    <line x1="35%" y1="45%" x2="50%" y2="25%" stroke="#2196F3" strokeWidth="2"/>
                    <line x1="50%" y1="25%" x2="65%" y2="40%" stroke="#2196F3" strokeWidth="2"/>
                    <line x1="65%" y1="40%" x2="80%" y2="35%" stroke="#2196F3" strokeWidth="2"/>
                  </svg>
                )}
              </div>
            </div>
          </div>
        );

      case 'game':
        return (
          <div className={styles.gameDemo}>
            <div className={styles.gameContainer}>
              <div className={styles.gameTitle}>Strategy Game</div>
              <div className={styles.gameBoard}>
                {Array.from({ length: 9 }, (_, i) => (
                  <div 
                    key={i}
                    className={`${styles.gameCell} ${isActive && i === currentStep ? styles.activeCell : ''}`}
                    onClick={() => setCurrentStep(i)}
                    data-cell={i}
                  >
                    {isActive && i === currentStep ? '🎯' : ''}
                  </div>
                ))}
              </div>
              <div className={styles.gameStats}>
                <div>Score: {currentStep * 10}</div>
                <div>Moves: {currentStep + 1}</div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className={styles.interactiveDemo}>
      <div className={styles.demoHeader}>
        <h3 className={styles.demoTitle}>{title}</h3>
        <p className={styles.demoDescription}>{description}</p>
      </div>
      
      <div className={styles.demoContent}>
        {renderDemoContent()}
      </div>

      {isActive && (
        <div className={styles.progressContainer}>
          <div className={styles.progressBar}>
            <div 
              className={styles.progressFill}
              data-progress={progress}
            />
          </div>
          <span className={styles.progressText}>{progress}% Complete</span>
        </div>
      )}

      <div className={styles.demoControls}>
        <button 
          className={styles.demoButton}
          onClick={startDemo}
          disabled={isActive}
        >
          {isActive ? 'Running Demo...' : 'Start Interactive Demo'}
        </button>
      </div>
    </div>
  );
};

export default InteractiveDemo;
