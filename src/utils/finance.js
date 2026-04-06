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

export const calculateAdvancedSummary = (transactions) => {
  if (!transactions || transactions.length === 0) {
    return {
      totalBalance: 0, currentMonthlyIncome: 0, currentMonthlyExpenses: 0, netProfit: 0, monthOverMonthChange: { status: 'neutral', text: '0%', percentage: 0 }
    };
  }

  const sortedDates = [...transactions].sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const latestDate = new Date(sortedDates[0].date);
  const currentMonth = latestDate.toISOString().substring(0, 7);
  
  const previousDate = new Date(latestDate);
  previousDate.setMonth(previousDate.getMonth() - 1);
  const previousMonth = previousDate.toISOString().substring(0, 7);

  let totalBalance = 0;
  let cmIncome = 0;
  let cmExpense = 0;
  let pmIncome = 0;
  let pmExpense = 0;

  transactions.forEach(t => {
    const amt = typeof t.amount === 'number' ? t.amount : parseFloat(t.amount);
    if(t.type === 'income') totalBalance += amt;
    else totalBalance -= amt;

    const tMonth = t.date.substring(0, 7);
    if(tMonth === currentMonth) {
      if(t.type === 'income') cmIncome += amt;
      else cmExpense += amt;
    } else if (tMonth === previousMonth) {
      if(t.type === 'income') pmIncome += amt;
      else pmExpense += amt;
    }
  });

  const netProfit = cmIncome - cmExpense;
  const pmNetProfit = pmIncome - pmExpense;

  let mom = { status: 'neutral', text: 'No prior data', percentage: 0 };
  if (pmNetProfit !== 0 || pmIncome !== 0 || pmExpense !== 0) {
    const diff = netProfit - pmNetProfit;
    // Calculate percentage based on absolute previous month profit
    const base = pmNetProfit === 0 ? 1 : Math.abs(pmNetProfit);
    const perc = (diff / base) * 100;
    
    if (perc > 0) mom = { status: 'good', text: `+${perc.toFixed(1)}% vs last month`};
    else if (perc < 0) mom = { status: 'bad', text: `${perc.toFixed(1)}% vs last month` };
    else mom = { status: 'neutral', text: `0% vs last month` };
  } else if (netProfit > 0) {
    mom = { status: 'good', text: `+100% vs last month`};
  } else if (netProfit < 0) {
    mom = { status: 'bad', text: `-100% vs last month`};
  }

  // To build total percentage change strictly for total portfolio balance simply track if need be, but user requested Net Profit or strictly MoM change logic.

  return {
    totalBalance,
    currentMonthlyIncome: cmIncome,
    currentMonthlyExpenses: cmExpense,
    netProfit,
    monthOverMonthChange: mom
  };
};

export const aggregateByDateAdvanced = (transactions, viewMode = 'monthly') => {
  if (!transactions || !transactions.length) return [];

  const sorted = [...transactions].sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  
  const grouped = sorted.reduce((acc, curr) => {
    let key;
    if (viewMode === 'monthly') {
      key = curr.date.substring(0, 7); 
    } else if (viewMode === 'weekly') {
      const d = new Date(curr.date);
      const day = d.getDay() || 7; 
      d.setHours(-24 * (day - 1));
      key = d.toISOString().substring(0, 10); // Start of week (Monday)
    } else {
      key = curr.date; // Daily mapping
    }

    if (!acc[key]) acc[key] = { date: key, income: 0, expense: 0 };
    const amt = typeof curr.amount === 'number' ? curr.amount : parseFloat(curr.amount);
    if (curr.type === 'income') acc[key].income += amt;
    else acc[key].expense += amt;
    return acc;
  }, {});

  return Object.values(grouped).map(item => ({
    ...item,
    income: Number(item.income.toFixed(2)),
    expense: Number(item.expense.toFixed(2))
  }));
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
