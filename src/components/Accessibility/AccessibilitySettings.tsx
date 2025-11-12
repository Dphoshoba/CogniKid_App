import React from 'react';
import { useAccessibility } from '../../contexts/AccessibilityContext';
import './AccessibilitySettings.css';

const AccessibilitySettings: React.FC = () => {
  const { screenReader, highContrast, fontSize, setScreenReader, setHighContrast, setFontSize } = useAccessibility();

  return (
    <div className="accessibility-container">
      <h2>Accessibility Settings</h2>
      <div className="accessibility-setting">
        <label>
          <input
            type="checkbox"
            checked={screenReader}
            onChange={(e) => setScreenReader(e.target.checked)}
          />
          Enable Screen Reader
        </label>
      </div>
      <div className="accessibility-setting">
        <label>
          <input
            type="checkbox"
            checked={highContrast}
            onChange={(e) => setHighContrast(e.target.checked)}
          />
          High Contrast Mode
        </label>
      </div>
      <div className="accessibility-setting">
        <label htmlFor="font-size">Font Size:</label>
        <select
          id="font-size"
          value={fontSize}
          onChange={(e) => setFontSize(e.target.value as 'normal' | 'large' | 'x-large')}
          aria-label="Select font size"
        >
          <option value="normal">Normal</option>
          <option value="large">Large</option>
          <option value="x-large">Extra Large</option>
        </select>
      </div>
    </div>
  );
};

export default AccessibilitySettings;