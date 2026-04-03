export const calculateSummary = (transactions) => {
  if (!transactions || transactions.length === 0) {
    return {
      totalBalance: 0,
      totalIncome: 0,
      totalExpenses: 0,
    };
  }

  return transactions.reduce(
    (acc, transaction) => {
      if (transaction.type === 'income') {
        acc.totalIncome += transaction.amount;
        acc.totalBalance += transaction.amount;
      } else if (transaction.type === 'expense') {
        acc.totalExpenses += transaction.amount;
        acc.totalBalance -= transaction.amount;
      }
      return acc;
    },
    { totalBalance: 0, totalIncome: 0, totalExpenses: 0 }
  );
};

export const aggregateByCategory = (transactions) => {
  const categories = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, curr) => {
      if (acc[curr.category]) {
        acc[curr.category] += curr.amount;
      } else {
        acc[curr.category] = curr.amount;
      }
      return acc;
    }, {});

  return Object.keys(categories).map(key => ({
    name: key,
    value: Number(categories[key].toFixed(2))
  }));
};

export const aggregateByDate = (transactions) => {
  const dates = transactions.reduce((acc, curr) => {
    // Assuming date format YYYY-MM-DD
    const month = curr.date.substring(0, 7); 
    if (!acc[month]) {
      acc[month] = { date: month, income: 0, expense: 0, balance: 0 };
    }
    
    if (curr.type === 'income') {
      acc[month].income += curr.amount;
      acc[month].balance += curr.amount;
    } else {
      acc[month].expense += curr.amount;
      acc[month].balance -= curr.amount;
    }
    return acc;
  }, {});

  // Cumulative balance calculation can be refined here if needed,
  // currently saving purely the monthly performance.
  let cumulativeBalance = 0;
  return Object.values(dates).sort((a, b) => a.date.localeCompare(b.date)).map(item => {
    cumulativeBalance += item.balance;
    return {
      ...item,
      cumulativeBalance: Number(cumulativeBalance.toFixed(2)),
      expense: Number(item.expense.toFixed(2)),
      income: Number(item.income.toFixed(2))
    };
  });
};

export const generateInsights = (transactions) => {
  if (!transactions || transactions.length === 0) return null;

  const expenses = transactions.filter(t => t.type === 'expense');

  // Highest spending category
  const categoryTotals = expenses.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {});
  
  let highestCategory = { name: 'None', amount: 0 };
  for (const [name, amount] of Object.entries(categoryTotals)) {
    if (amount > highestCategory.amount) highestCategory = { name, amount };
  }

  // Latest transaction
  const sortedByDate = [...transactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const latestTransaction = sortedByDate[0];

  // Biggest single expense
  const sortedExpensesByAmount = [...expenses].sort((a, b) => b.amount - a.amount);
  const biggestExpense = sortedExpensesByAmount[0] || { category: '-', amount: 0, date: '-' };

  // Monthly totals & comparison
  const monthlyTotals = expenses.reduce((acc, curr) => {
    const month = curr.date.substring(0, 7); // YYYY-MM
    acc[month] = (acc[month] || 0) + curr.amount;
    return acc;
  }, {});

  const sortedMonths = Object.keys(monthlyTotals).sort((a, b) => b.localeCompare(a));
  const currentMonthTotal = sortedMonths[0] ? monthlyTotals[sortedMonths[0]] : 0;
  const previousMonthTotal = sortedMonths[1] ? monthlyTotals[sortedMonths[1]] : 0;
  
  let monthComparison = { percentage: '0', status: 'neutral', trendText: 'No change' };
  if (previousMonthTotal > 0) {
    const diff = currentMonthTotal - previousMonthTotal;
    const percentage = (diff / previousMonthTotal) * 100;
    
    if (percentage > 0) {
      monthComparison = { percentage: percentage.toFixed(1), status: 'bad', trendText: `+${percentage.toFixed(1)}%` };
    } else if (percentage < 0) {
      monthComparison = { percentage: Math.abs(percentage).toFixed(1), status: 'good', trendText: `-${Math.abs(percentage).toFixed(1)}%` };
    }
  } else if (currentMonthTotal > 0 && previousMonthTotal === 0) {
      monthComparison = { percentage: '100', status: 'bad', trendText: 'Up 100%' };
  }

  // Formatting expenses by category for Bar chart
  const barChartData = Object.keys(categoryTotals).map(key => ({
    name: key,
    amount: Number(categoryTotals[key].toFixed(2))
  })).sort((a, b) => b.amount - a.amount);

  return {
    highestCategory,
    latestTransaction,
    biggestExpense,
    currentMonthTotal,
    monthComparison,
    barChartData
  };
};
