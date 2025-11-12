import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAccessibility } from '../../contexts/AccessibilityContext';
import { useUser } from '../../contexts/UserContext';
import styles from '../../styles/Components.module.css';
import { courses } from '../../data/courses';
import CourseCard from '../Course/CourseCard';

interface PremiumFeature {
  id: string;
  title: string;
  description: string;
  icon: string;
}

interface PremiumPlan {
  id: string;
  name: string;
  price: number;
  interval: 'month' | 'year';
  features: string[];
  recommended?: boolean;
}

const PremiumOffer: React.FC = () => {
  const { } = useAccessibility(); // Keep the context for future use
  const { user, upgradeToPremium } = useUser();
  const navigate = useNavigate();
  const [selectedPlan, setSelectedPlan] = useState<string>('');
  const [isUpgrading, setIsUpgrading] = useState(false);

  if (user?.isPremium) {
    return (
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>You're a Premium Member!</h2>
          <p className={styles.subtitle}>
            Your premium membership is active until{' '}
            {user.premiumExpiry ? new Date(user.premiumExpiry).toLocaleDateString() : 'forever'}.
          </p>
        </div>
        <button
          className={styles.subscribeButton}
          onClick={() => navigate('/course')}
        >
          Browse Premium Courses
        </button>
      </div>
    );
  }

  const features: PremiumFeature[] = [
    {
      id: 'personalized',
      title: 'Personalized Learning Path',
      description: 'AI-driven curriculum tailored to your child\'s unique learning style and pace',
      icon: '🎯',
    },
    {
      id: 'advanced-analytics',
      title: 'Advanced Analytics',
      description: 'Detailed insights into your child\'s progress and learning patterns',
      icon: '📊',
    },
    {
      id: 'unlimited',
      title: 'Unlimited Access',
      description: 'Access to all premium content, courses, and interactive exercises',
      icon: '🔓',
    },
    {
      id: 'multiplayer',
      title: 'Multiplayer Learning',
      description: 'Collaborative learning experiences with peers in a safe environment',
      icon: '👥',
    },
    {
      id: 'virtual-lab',
      title: 'Virtual Laboratory',
      description: 'Advanced science simulations and interactive experiments',
      icon: '🔬',
    },
    {
      id: 'parent-tools',
      title: 'Advanced Parent Tools',
      description: 'Comprehensive progress tracking and customization options',
      icon: '🛠️',
    },
  ];

  const plans: PremiumPlan[] = [
    {
      id: 'monthly',
      name: 'Monthly',
      price: 9.99,
      interval: 'month',
      features: ['personalized', 'unlimited', 'multiplayer'],
    },
    {
      id: 'annual',
      name: 'Annual',
      price: 89.99,
      interval: 'year',
      features: ['personalized', 'unlimited', 'multiplayer', 'advanced-analytics', 'virtual-lab', 'parent-tools'],
      recommended: true,
    },
  ];

  const handlePlanSelect = (planId: string) => {
    setSelectedPlan(planId);
  };

  const handleSubscribe = async () => {
    if (!selectedPlan || isUpgrading) return;

    if (!user) {
      navigate('/login', { state: { returnTo: '/premium' } });
      return;
    }

    try {
      setIsUpgrading(true);
      await upgradeToPremium();
      navigate('/course');
    } catch (error) {
      console.error('Failed to upgrade:', error);
      // TODO: Show error message to user
    } finally {
      setIsUpgrading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>Upgrade to Premium</h2>
        <p className={styles.subtitle}>
          Unlock the full potential of your child's learning journey
        </p>
      </div>

      <div className={styles.features}>
        {features.map(feature => (
          <div key={feature.id} className={styles.feature}>
            <span className={styles.featureIcon} role="img" aria-label={feature.title}>
              {feature.icon}
            </span>
            <div className={styles.featureContent}>
              <h3 className={styles.featureTitle}>{feature.title}</h3>
              <p className={styles.featureDescription}>{feature.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.plans}>
        {plans.map(plan => (
          <div
            key={plan.id}
            className={`${styles.plan} ${plan.recommended ? styles.recommendedPlan : ''} ${selectedPlan === plan.id ? styles.selectedPlan : ''}`}
            onClick={() => handlePlanSelect(plan.id)}
            tabIndex={0}
          >
            {plan.recommended && (
              <div className={styles.recommendedBadge}>
                Recommended
              </div>
            )}
            <h3 className={styles.planName}>{plan.name}</h3>
            <div className={styles.price}>
              <span className={styles.currency}>$</span>
              <span className={styles.amount}>{plan.price}</span>
              <span className={styles.interval}>/{plan.interval}</span>
            </div>
            <ul className={styles.planFeatures}>
              {plan.features.map(featureId => {
                const feature = features.find(f => f.id === featureId);
                return feature ? (
                  <li key={featureId} className={styles.planFeature}>
                    <span role="img" aria-hidden="true">✓</span>
                    {feature.title}
                  </li>
                ) : null;
              })}
            </ul>
          </div>
        ))}
      </div>

      <button
        className={`${styles.subscribeButton} ${selectedPlan && !isUpgrading ? '' : styles.disabledButton}`}
        onClick={handleSubscribe}
        disabled={!selectedPlan || isUpgrading}
        aria-label={`Subscribe to ${plans.find(p => p.id === selectedPlan)?.name || ''} plan`}
      >
        {isUpgrading ? 'Processing...' : 'Subscribe Now'}
      </button>

      {/* Premium catalog preview */}
      <div className={styles.section}>
        <h3 className={styles.title}>Explore Premium Courses</h3>
        {(['infant-toddler','early-childhood','pre-teen','teen-adult'] as const).map(group => {
          const premiumByGroup = courses.filter(c => c.ageGroup === group && c.difficulty === 'advanced');
          if (premiumByGroup.length === 0) return null;
          return (
            <div key={group} className={styles.catalogSection}>
              <h4 className={styles.subtitle}>{group.replace('-', ' ').replace('teen', 'Teen').replace('adult', 'Adult')}</h4>
              <div className={styles.grid}>
                {premiumByGroup.map(course => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};


export default PremiumOffer;