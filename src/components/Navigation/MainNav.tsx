import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAccessibility } from '../../contexts/AccessibilityContext';
import { useUser } from '../../contexts/UserContext';
import './MainNav.css';

const MainNav: React.FC = () => {
  const location = useLocation();
  const { highContrast, fontSize } = useAccessibility();
  const { user, logout } = useUser();
  
  console.log('🔍 MainNav - User data:', user);
  console.log('🔍 MainNav - Is Admin:', user?.isAdmin);
  console.log('🔍 MainNav - Is Premium:', user?.isPremium);

  const isActive = (path: string) => location.pathname === path;

  const navClassName = [
    'main-nav',
    highContrast ? 'high-contrast' : '',
    fontSize === 'large' ? 'font-size-large' : '',
    fontSize === 'x-large' ? 'font-size-x-large' : ''
  ].filter(Boolean).join(' ');

  return (
    <nav className={navClassName} role="navigation" aria-label="Main navigation">
      <Link 
        to="/" 
        className={`main-nav-link ${isActive('/') ? 'active' : ''}`}
        aria-current={isActive('/') ? 'page' : undefined}
      >
        Home
      </Link>
      <Link 
        to="/accessibility" 
        className={`main-nav-link ${isActive('/accessibility') ? 'active' : ''}`}
        aria-current={isActive('/accessibility') ? 'page' : undefined}
      >
        Accessibility
      </Link>
      <Link 
        to="/premium" 
        className={`main-nav-link ${isActive('/premium') ? 'active' : ''}`}
        aria-current={isActive('/premium') ? 'page' : undefined}
      >
        Premium
      </Link>
      {user?.isAdmin && (
        <Link 
          to="/analytics" 
          className={`main-nav-link ${isActive('/analytics') ? 'active' : ''}`}
          aria-current={isActive('/analytics') ? 'page' : undefined}
        >
          🔧 Admin
        </Link>
      )}
      {user && (
        <button 
          onClick={logout}
          className="main-nav-link logout-button"
        >
          🚪 Sign Out
        </button>
      )}
    </nav>
  );
};

export default MainNav;