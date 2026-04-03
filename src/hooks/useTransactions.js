import { useState, useEffect } from 'react';
import { transactionsData as initialDataSeeder } from '../data/transactions';

export const useTransactions = () => {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('finance-dashboard-transactions');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return initialDataSeeder;
      }
    }
    return initialDataSeeder;
  });

  // Automatically save to local storage on mutation
  useEffect(() => {
    localStorage.setItem('finance-dashboard-transactions', JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (transaction) => {
    setTransactions(prev => [transaction, ...prev]);
  };

  const updateTransaction = (updatedTransaction) => {
    setTransactions(prev => prev.map(t => t.id === updatedTransaction.id ? updatedTransaction : t));
  };

  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  return { transactions, addTransaction, updateTransaction, deleteTransaction };
};
