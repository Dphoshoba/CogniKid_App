import React, { useState, useEffect } from 'react';
import styles from '../../styles/Components.module.css';

interface LearningGoalsProps {
  childId: string;
}

interface Goal {
  id: string;
  title: string;
  description: string;
  category: 'daily' | 'weekly' | 'monthly' | 'long-term';
  target: number;
  current: number;
  unit: string;
  deadline?: string;
  priority: 'low' | 'medium' | 'high';
  status: 'active' | 'completed' | 'paused' | 'overdue';
  icon: string;
}

const LearningGoals: React.FC<LearningGoalsProps> = ({ childId }) => {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [showAddGoal, setShowAddGoal] = useState(false);
  const [newGoal, setNewGoal] = useState({
    title: '',
    description: '',
    category: 'weekly' as Goal['category'],
    target: 1,
    unit: 'modules',
    priority: 'medium' as Goal['priority'],
    icon: '🎯'
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate data fetching
    const mockGoals: Goal[] = [
      {
        id: '1',
        title: 'Daily Learning Streak',
        description: 'Complete at least one learning module every day',
        category: 'daily',
        target: 7,
        current: 5,
        unit: 'days',
        deadline: '2024-02-15',
        priority: 'high',
        status: 'active',
        icon: '🔥'
      },
      {
        id: '2',
        title: 'Math Mastery',
        description: 'Complete all math modules with 90%+ average score',
        category: 'weekly',
        target: 8,
        current: 6,
        unit: 'modules',
        deadline: '2024-02-20',
        priority: 'high',
        status: 'active',
        icon: '🧮'
      },
      {
        id: '3',
        title: 'Reading Comprehension',
        description: 'Improve reading scores by 15% this month',
        category: 'monthly',
        target: 15,
        current: 8,
        unit: '%',
        deadline: '2024-02-28',
        priority: 'medium',
        status: 'active',
        icon: '📚'
      },
      {
        id: '4',
        title: 'Perfect Week',
        description: 'Get 100% on all modules for one week',
        category: 'weekly',
        target: 1,
        current: 0,
        unit: 'week',
        deadline: '2024-02-10',
        priority: 'low',
        status: 'active',
        icon: '⭐'
      },
      {
        id: '5',
        title: 'Art Exploration',
        description: 'Complete all art and creativity modules',
        category: 'long-term',
        target: 12,
        current: 12,
        unit: 'modules',
        deadline: '2024-03-15',
        priority: 'medium',
        status: 'completed',
        icon: '🎨'
      }
    ];

    setTimeout(() => {
      setGoals(mockGoals);
      setLoading(false);
    }, 500);
  }, [childId]);

  const handleAddGoal = () => {
    if (!newGoal.title.trim()) return;

    const goal: Goal = {
      id: Date.now().toString(),
      ...newGoal,
      current: 0,
      status: 'active',
      deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    };

    setGoals([...goals, goal]);
    setNewGoal({
      title: '',
      description: '',
      category: 'weekly',
      target: 1,
      unit: 'modules',
      priority: 'medium',
      icon: '🎯'
    });
    setShowAddGoal(false);
  };

  const handleUpdateProgress = (goalId: string, increment: number) => {
    setGoals(goals.map(goal => {
      if (goal.id === goalId) {
        const newCurrent = Math.min(goal.current + increment, goal.target);
        const newStatus = newCurrent >= goal.target ? 'completed' : goal.status;
        return { ...goal, current: newCurrent, status: newStatus };
      }
      return goal;
    }));
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return '#F44336';
      case 'medium': return '#FF9800';
      case 'low': return '#4CAF50';
      default: return '#9E9E9E';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return '#4CAF50';
      case 'active': return '#2196F3';
      case 'paused': return '#FF9800';
      case 'overdue': return '#F44336';
      default: return '#9E9E9E';
    }
  };

  const getProgressPercentage = (goal: Goal) => {
    return Math.min((goal.current / goal.target) * 100, 100);
  };

  const activeGoals = goals.filter(goal => goal.status === 'active');
  const completedGoals = goals.filter(goal => goal.status === 'completed');
  const overdueGoals = goals.filter(goal => goal.status === 'overdue');

  if (loading) {
    return (
      <div className={styles.goalsCard}>
        <h3>Learning Goals</h3>
        <div className={styles.loading}>
          <div className={styles.spinner}></div>
          <p>Loading goals...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.goalsCard}>
      <div className={styles.goalsHeader}>
        <h3>Learning Goals</h3>
        <button 
          className={styles.addGoalButton}
          onClick={() => setShowAddGoal(!showAddGoal)}
        >
          + Add Goal
        </button>
      </div>

      {/* Goal Summary */}
      <div className={styles.goalSummary}>
        <div className={styles.summaryItem}>
          <span className={styles.summaryNumber}>{activeGoals.length}</span>
          <span className={styles.summaryLabel}>Active</span>
        </div>
        <div className={styles.summaryItem}>
          <span className={styles.summaryNumber}>{completedGoals.length}</span>
          <span className={styles.summaryLabel}>Completed</span>
        </div>
        <div className={styles.summaryItem}>
          <span className={styles.summaryNumber}>{overdueGoals.length}</span>
          <span className={styles.summaryLabel}>Overdue</span>
        </div>
      </div>

      {/* Add Goal Form */}
      {showAddGoal && (
        <div className={styles.addGoalForm}>
          <h4>Add New Goal</h4>
          <div className={styles.formRow}>
            <input
              type="text"
              placeholder="Goal title"
              value={newGoal.title}
              onChange={(e) => setNewGoal({...newGoal, title: e.target.value})}
              className={styles.input}
            />
          </div>
          <div className={styles.formRow}>
            <input
              type="text"
              placeholder="Description"
              value={newGoal.description}
              onChange={(e) => setNewGoal({...newGoal, description: e.target.value})}
              className={styles.input}
            />
          </div>
          <div className={styles.formRow}>
            <select
              value={newGoal.category}
              onChange={(e) => setNewGoal({...newGoal, category: e.target.value as Goal['category']})}
              className={styles.select}
              aria-label="Goal category"
            >
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
              <option value="long-term">Long-term</option>
            </select>
            <input
              type="number"
              placeholder="Target"
              value={newGoal.target}
              onChange={(e) => setNewGoal({...newGoal, target: parseInt(e.target.value) || 1})}
              className={styles.input}
              min="1"
            />
            <input
              type="text"
              placeholder="Unit"
              value={newGoal.unit}
              onChange={(e) => setNewGoal({...newGoal, unit: e.target.value})}
              className={styles.input}
            />
          </div>
          <div className={styles.formActions}>
            <button className={styles.saveButton} onClick={handleAddGoal}>
              Add Goal
            </button>
            <button className={styles.cancelButton} onClick={() => setShowAddGoal(false)}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Goals List */}
      <div className={styles.goalsList}>
        {goals.map(goal => (
          <div key={goal.id} className={`${styles.goalItem} ${styles[goal.status]}`}>
            <div className={styles.goalHeader}>
              <div className={styles.goalTitle}>
                <span className={styles.goalIcon}>{goal.icon}</span>
                <h4>{goal.title}</h4>
              </div>
              <div className={styles.goalMeta}>
                <span 
                  className={styles.priorityBadge}
                  style={{ backgroundColor: getPriorityColor(goal.priority) }}
                >
                  {goal.priority}
                </span>
                <span 
                  className={styles.statusBadge}
                  style={{ backgroundColor: getStatusColor(goal.status) }}
                >
                  {goal.status}
                </span>
              </div>
            </div>
            
            <p className={styles.goalDescription}>{goal.description}</p>
            
            <div className={styles.goalProgress}>
              <div className={styles.progressInfo}>
                <span className={styles.progressText}>
                  {goal.current} / {goal.target} {goal.unit}
                </span>
                <span className={styles.progressPercentage}>
                  {Math.round(getProgressPercentage(goal))}%
                </span>
              </div>
              <div className={styles.progressBar}>
                <div 
                  className={styles.progressFill}
                  style={{ width: `${getProgressPercentage(goal)}%` }}
                ></div>
              </div>
            </div>

            {goal.status === 'active' && (
              <div className={styles.goalActions}>
                <button 
                  className={styles.updateButton}
                  onClick={() => handleUpdateProgress(goal.id, 1)}
                >
                  +1 Progress
                </button>
                <button 
                  className={styles.completeButton}
                  onClick={() => handleUpdateProgress(goal.id, goal.target - goal.current)}
                >
                  Mark Complete
                </button>
              </div>
            )}

            {goal.deadline && (
              <div className={styles.goalDeadline}>
                <span className={styles.deadlineLabel}>Deadline:</span>
                <span className={styles.deadlineDate}>
                  {new Date(goal.deadline).toLocaleDateString()}
                </span>
              </div>
            )}
          </div>
        ))}
      </div>

      {goals.length === 0 && (
        <div className={styles.noGoals}>
          <div className={styles.noGoalsIcon}>🎯</div>
          <p>No goals set yet</p>
          <p className={styles.noGoalsSubtext}>
            Set learning goals to help track progress and motivation!
          </p>
        </div>
      )}
    </div>
  );
};

export default LearningGoals;
