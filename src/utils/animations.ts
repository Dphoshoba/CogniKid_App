/**
 * Animation Utilities
 * 
 * This utility provides reusable animation functions and CSS classes for:
 * - Smooth transitions
 * - Micro-interactions
 * - Loading animations
 * - Page transitions
 * - Interactive feedback
 */

export const animations = {
  // Fade animations
  fadeIn: {
    opacity: 1,
    transition: 'opacity 0.3s ease-in-out'
  },
  fadeOut: {
    opacity: 0,
    transition: 'opacity 0.3s ease-in-out'
  },
  fadeInUp: {
    opacity: 1,
    transform: 'translateY(0)',
    transition: 'opacity 0.4s ease-out, transform 0.4s ease-out'
  },
  fadeInDown: {
    opacity: 1,
    transform: 'translateY(0)',
    transition: 'opacity 0.4s ease-out, transform 0.4s ease-out'
  },
  fadeInLeft: {
    opacity: 1,
    transform: 'translateX(0)',
    transition: 'opacity 0.4s ease-out, transform 0.4s ease-out'
  },
  fadeInRight: {
    opacity: 1,
    transform: 'translateX(0)',
    transition: 'opacity 0.4s ease-out, transform 0.4s ease-out'
  },

  // Scale animations
  scaleIn: {
    transform: 'scale(1)',
    transition: 'transform 0.2s ease-out'
  },
  scaleOut: {
    transform: 'scale(0.95)',
    transition: 'transform 0.2s ease-out'
  },
  scaleUp: {
    transform: 'scale(1.05)',
    transition: 'transform 0.2s ease-out'
  },

  // Slide animations
  slideInUp: {
    transform: 'translateY(0)',
    transition: 'transform 0.3s ease-out'
  },
  slideInDown: {
    transform: 'translateY(0)',
    transition: 'transform 0.3s ease-out'
  },
  slideInLeft: {
    transform: 'translateX(0)',
    transition: 'transform 0.3s ease-out'
  },
  slideInRight: {
    transform: 'translateX(0)',
    transition: 'transform 0.3s ease-out'
  },

  // Bounce animations
  bounce: {
    animation: 'bounce 0.6s ease-in-out'
  },
  bounceIn: {
    animation: 'bounceIn 0.6s ease-out'
  },
  bounceOut: {
    animation: 'bounceOut 0.6s ease-in'
  },

  // Pulse animations
  pulse: {
    animation: 'pulse 2s infinite'
  },
  heartbeat: {
    animation: 'heartbeat 1.5s ease-in-out infinite'
  },

  // Shake animations
  shake: {
    animation: 'shake 0.5s ease-in-out'
  },
  wiggle: {
    animation: 'wiggle 0.5s ease-in-out'
  },

  // Rotate animations
  rotate: {
    animation: 'rotate 2s linear infinite'
  },
  rotateIn: {
    animation: 'rotateIn 0.6s ease-out'
  },

  // Loading animations
  spin: {
    animation: 'spin 1s linear infinite'
  },
  loadingDots: {
    animation: 'loadingDots 1.4s infinite ease-in-out both'
  },

  // Hover effects
  hoverLift: {
    transition: 'transform 0.2s ease-out, box-shadow 0.2s ease-out',
    ':hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'
    }
  },
  hoverGlow: {
    transition: 'box-shadow 0.3s ease-out',
    ':hover': {
      boxShadow: '0 0 20px rgba(0, 123, 255, 0.3)'
    }
  },
  hoverScale: {
    transition: 'transform 0.2s ease-out',
    ':hover': {
      transform: 'scale(1.05)'
    }
  }
};

// CSS keyframes for animations
export const keyframes = `
  @keyframes bounce {
    0%, 20%, 53%, 80%, 100% {
      transform: translate3d(0, 0, 0);
    }
    40%, 43% {
      transform: translate3d(0, -30px, 0);
    }
    70% {
      transform: translate3d(0, -15px, 0);
    }
    90% {
      transform: translate3d(0, -4px, 0);
    }
  }

  @keyframes bounceIn {
    0% {
      opacity: 0;
      transform: scale(0.3);
    }
    50% {
      opacity: 1;
      transform: scale(1.05);
    }
    70% {
      transform: scale(0.9);
    }
    100% {
      opacity: 1;
      transform: scale(1);
    }
  }

  @keyframes bounceOut {
    0% {
      transform: scale(1);
    }
    25% {
      transform: scale(0.95);
    }
    50% {
      opacity: 1;
      transform: scale(1.02);
    }
    100% {
      opacity: 0;
      transform: scale(0.3);
    }
  }

  @keyframes pulse {
    0% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.05);
    }
    100% {
      transform: scale(1);
    }
  }

  @keyframes heartbeat {
    0% {
      transform: scale(1);
    }
    14% {
      transform: scale(1.3);
    }
    28% {
      transform: scale(1);
    }
    42% {
      transform: scale(1.3);
    }
    70% {
      transform: scale(1);
    }
  }

  @keyframes shake {
    0%, 100% {
      transform: translateX(0);
    }
    10%, 30%, 50%, 70%, 90% {
      transform: translateX(-10px);
    }
    20%, 40%, 60%, 80% {
      transform: translateX(10px);
    }
  }

  @keyframes wiggle {
    0%, 7% {
      transform: rotateZ(0);
    }
    15% {
      transform: rotateZ(-15deg);
    }
    20% {
      transform: rotateZ(10deg);
    }
    25% {
      transform: rotateZ(-10deg);
    }
    30% {
      transform: rotateZ(6deg);
    }
    35% {
      transform: rotateZ(-4deg);
    }
    40%, 100% {
      transform: rotateZ(0);
    }
  }

  @keyframes rotate {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }

  @keyframes rotateIn {
    0% {
      opacity: 0;
      transform: rotate(-200deg);
    }
    100% {
      opacity: 1;
      transform: rotate(0);
    }
  }

  @keyframes spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }

  @keyframes loadingDots {
    0%, 80%, 100% {
      transform: scale(0);
      opacity: 0.5;
    }
    40% {
      transform: scale(1);
      opacity: 1;
    }
  }

  @keyframes slideInUp {
    from {
      opacity: 0;
      transform: translate3d(0, 100%, 0);
    }
    to {
      opacity: 1;
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes slideInDown {
    from {
      opacity: 0;
      transform: translate3d(0, -100%, 0);
    }
    to {
      opacity: 1;
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes slideInLeft {
    from {
      opacity: 0;
      transform: translate3d(-100%, 0, 0);
    }
    to {
      opacity: 1;
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes slideInRight {
    from {
      opacity: 0;
      transform: translate3d(100%, 0, 0);
    }
    to {
      opacity: 1;
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translate3d(0, 40px, 0);
    }
    to {
      opacity: 1;
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes fadeInDown {
    from {
      opacity: 0;
      transform: translate3d(0, -40px, 0);
    }
    to {
      opacity: 1;
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes fadeInLeft {
    from {
      opacity: 0;
      transform: translate3d(-40px, 0, 0);
    }
    to {
      opacity: 1;
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes fadeInRight {
    from {
      opacity: 0;
      transform: translate3d(40px, 0, 0);
    }
    to {
      opacity: 1;
      transform: translate3d(0, 0, 0);
    }
  }
`;

// Animation presets for common use cases
export const animationPresets = {
  // Page transitions
  pageEnter: {
    initial: { opacity: 0, transform: 'translateY(20px)' },
    animate: { opacity: 1, transform: 'translateY(0)' },
    exit: { opacity: 0, transform: 'translateY(-20px)' },
    transition: { duration: 0.3, ease: 'easeOut' }
  },

  // Card animations
  cardHover: {
    initial: { scale: 1, boxShadow: '0 2px 8px rgba(0,0,0,0.1)' },
    hover: { scale: 1.02, boxShadow: '0 4px 16px rgba(0,0,0,0.15)' },
    transition: { duration: 0.2, ease: 'easeOut' }
  },

  // Button animations
  buttonPress: {
    initial: { scale: 1 },
    tap: { scale: 0.95 },
    transition: { duration: 0.1, ease: 'easeOut' }
  },

  // Loading states
  loadingPulse: {
    animate: { opacity: [0.5, 1, 0.5] },
    transition: { duration: 1.5, repeat: Infinity, ease: 'easeInOut' }
  },

  // Success feedback
  successBounce: {
    initial: { scale: 0 },
    animate: { scale: [0, 1.2, 1] },
    transition: { duration: 0.6, ease: 'easeOut' }
  },

  // Error feedback
  errorShake: {
    animate: { x: [0, -10, 10, -10, 10, 0] },
    transition: { duration: 0.5, ease: 'easeOut' }
  }
};

// Utility functions
export const createStaggeredAnimation = (delay: number = 0.1) => ({
  transition: {
    staggerChildren: delay
  }
});

export const createFadeInUp = (delay: number = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.4, ease: 'easeOut' }
});

export const createSlideIn = (direction: 'left' | 'right' | 'up' | 'down', delay: number = 0) => {
  const directions = {
    left: { x: -50, y: 0 },
    right: { x: 50, y: 0 },
    up: { x: 0, y: -50 },
    down: { x: 0, y: 50 }
  };

  return {
    initial: { opacity: 0, ...directions[direction] },
    animate: { opacity: 1, x: 0, y: 0 },
    transition: { delay, duration: 0.4, ease: 'easeOut' }
  };
};

export default animations;









