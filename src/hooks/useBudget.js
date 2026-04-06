import { useState, useEffect } from 'react';

export const useBudget = () => {
  const [budgetLimit, setBudgetLimit] = useState(() => {
    const saved = localStorage.getItem('finance-dashboard-budget');
    if (saved) {
      try {
        return parseFloat(saved);
      } catch (e) {
         return 5000;
      }
    }
    return 5000; // Default $5000 if nothing available
  });

  useEffect(() => {
    localStorage.setItem('finance-dashboard-budget', budgetLimit.toString());
  }, [budgetLimit]);

  const updateBudget = (newLimit) => {
    const parsed = typeof newLimit === 'number' ? newLimit : parseFloat(newLimit);
    if (!isNaN(parsed) && parsed >= 0) {
      setBudgetLimit(parsed);
    }
  };

  return { budgetLimit, updateBudget };
};
