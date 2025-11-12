import React, { useState, useEffect } from 'react';
import styles from '../../styles/Components.module.css';

interface BudgetingCalculatorProps {
  onComplete?: () => void;
}

const BudgetingCalculator: React.FC<BudgetingCalculatorProps> = ({ onComplete }) => {
  const [income, setIncome] = useState<number>(5000);
  const [needs, setNeeds] = useState<number>(0);
  const [wants, setWants] = useState<number>(0);
  const [savings, setSavings] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);

  useEffect(() => {
    if (income > 0) {
      setNeeds(income * 0.5);
      setWants(income * 0.3);
      setSavings(income * 0.2);
      setIsCalculated(true);
    }
  }, [income]);

  useEffect(() => {
    // Set CSS custom properties for dynamic styling
    const budgetBars = document.querySelectorAll('[data-width]');
    budgetBars.forEach((bar: any) => {
      bar.style.setProperty('--bar-width', `${bar.dataset.width}%`);
      bar.style.setProperty('--bar-color', bar.dataset.color);
    });

    const legendColors = document.querySelectorAll('[data-color]');
    legendColors.forEach((color: any) => {
      color.style.setProperty('--legend-color', color.dataset.color);
    });
  }, [isCalculated]);

  const handleIncomeChange = (value: number) => {
    setIncome(value);
    setIsCalculated(false);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'needs': return '#FF6B6B';
      case 'wants': return '#4ECDC4';
      case 'savings': return '#45B7D1';
      default: return '#96CEB4';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'needs': return '🏠';
      case 'wants': return '🎯';
      case 'savings': return '💰';
      default: return '📊';
    }
  };

  const categories = [
    {
      id: 'needs',
      name: 'Needs (50%)',
      amount: needs,
      description: 'Essential expenses like rent, groceries, utilities',
      examples: ['Rent/Mortgage', 'Groceries', 'Utilities', 'Insurance', 'Transportation']
    },
    {
      id: 'wants',
      name: 'Wants (30%)',
      amount: wants,
      description: 'Non-essential but enjoyable expenses',
      examples: ['Entertainment', 'Dining out', 'Hobbies', 'Travel', 'Shopping']
    },
    {
      id: 'savings',
      name: 'Savings (20%)',
      amount: savings,
      description: 'Emergency fund, retirement, investments',
      examples: ['Emergency Fund', 'Retirement', 'Investments', 'Debt Payoff', 'Future Goals']
    }
  ];

  return (
    <div className={styles.budgetingCalculator}>
      <div className={styles.calculatorHeader}>
        <h3 className={styles.calculatorTitle}>Interactive 50/30/20 Budget Calculator</h3>
        <p className={styles.calculatorDescription}>
          Enter your monthly income to see how the 50/30/20 rule applies to your budget
        </p>
      </div>

      <div className={styles.incomeInput}>
        <label className={styles.inputLabel}>Monthly Income:</label>
        <div className={styles.inputContainer}>
          <span className={styles.currencySymbol}>$</span>
          <input
            type="number"
            value={income}
            onChange={(e) => handleIncomeChange(Number(e.target.value))}
            className={styles.incomeInputField}
            min="0"
            step="100"
            aria-label="Monthly income amount"
            placeholder="Enter your monthly income"
          />
        </div>
      </div>

      {isCalculated && (
        <div className={styles.budgetResults}>
          <div className={styles.resultsHeader}>
            <h4>Your 50/30/20 Budget Breakdown</h4>
            <p>Total: {formatCurrency(income)}</p>
          </div>

          <div className={styles.categoriesGrid}>
            {categories.map((category) => (
              <div 
                key={category.id}
                className={styles.categoryCard}
                data-category={category.id}
              >
                <div className={styles.categoryHeader}>
                  <span className={styles.categoryIcon}>{getCategoryIcon(category.id)}</span>
                  <h5 className={styles.categoryName}>{category.name}</h5>
                </div>
                
                <div className={styles.categoryAmount}>
                  {formatCurrency(category.amount)}
                </div>
                
                <p className={styles.categoryDescription}>{category.description}</p>
                
                <div className={styles.categoryExamples}>
                  <strong>Examples:</strong>
                  <ul className={styles.examplesList}>
                    {category.examples.map((example, index) => (
                      <li key={index} className={styles.exampleItem}>{example}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.budgetVisualization}>
            <h4>Budget Visualization</h4>
            <div className={styles.budgetChart}>
              {categories.map((category) => (
                <div 
                  key={category.id}
                  className={styles.budgetBar}
                  data-width={(category.amount / income) * 100}
                  data-color={getCategoryColor(category.id)}
                  title={`${category.name}: ${formatCurrency(category.amount)}`}
                />
              ))}
            </div>
            <div className={styles.budgetLegend}>
              {categories.map((category) => (
                <div key={category.id} className={styles.legendItem}>
                  <div 
                    className={styles.legendColor}
                    data-color={getCategoryColor(category.id)}
                  />
                  <span className={styles.legendLabel}>{category.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.budgetTips}>
            <h4>💡 Budgeting Tips</h4>
            <ul className={styles.tipsList}>
              <li>Start with your needs - these are non-negotiable expenses</li>
              <li>Be honest about your wants - track your spending for a month</li>
              <li>Pay yourself first - automate your savings</li>
              <li>Review and adjust your budget monthly</li>
              <li>Build an emergency fund with 3-6 months of expenses</li>
            </ul>
          </div>
        </div>
      )}

      {onComplete && (
        <div className={styles.calculatorActions}>
          <button 
            className={styles.completeButton}
            onClick={onComplete}
            disabled={!isCalculated}
          >
            I understand the 50/30/20 rule
          </button>
        </div>
      )}
    </div>
  );
};

export default BudgetingCalculator;
