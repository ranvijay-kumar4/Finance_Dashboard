import React, { useState, useEffect, useMemo } from 'react';
import { ToggleButtonGroup, ToggleButton } from '@mui/material';
import { Wallet, TrendingUp, TrendingDown, PiggyBank, PercentSquare } from 'lucide-react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, BarChart, Bar
} from 'recharts';
import SummaryCard from '../components/dashboard/SummaryCard';
import ChartCard from '../components/dashboard/ChartCard';
import BudgetCard from '../components/dashboard/BudgetCard';
import RecentTransactions from '../components/dashboard/RecentTransactions';
import { useTransactions } from '../hooks/useTransactions';
import { useBudget } from '../hooks/useBudget';
import { calculateAdvancedSummary, aggregateByCategory, aggregateByDateAdvanced } from '../utils/finance';
import { useTheme } from '../context/ThemeContext';

const Dashboard = () => {
  const { transactions } = useTransactions();
  const { budgetLimit, updateBudget } = useBudget();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const { darkMode } = useTheme();

  const [viewMode, setViewMode] = useState('monthly');

  useEffect(() => {
    const timer = setTimeout(() => {
      setData(transactions);
      setLoading(false);
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!loading) setData(transactions);
  }, [transactions, loading]);

  const summary = useMemo(() => calculateAdvancedSummary(data), [data]);
  const categoryData = useMemo(() => aggregateByCategory(data).sort((a, b) => b.value - a.value), [data]);
  const timelineData = useMemo(() => aggregateByDateAdvanced(data, viewMode), [data, viewMode]);

  const PIE_COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#14b8a6', '#f59e0b', '#3b82f6'];
  const gridColor = darkMode ? '#334155' : '#f1f5f9';
  const textColor = darkMode ? '#94a3b8' : '#64748b';

  return (
    <div className="space-y-6 pb-12 animate-in fade-in slide-in-from-bottom-4 duration-500">



      {/* 5 Cards Grid Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
        <SummaryCard
          title="Total Balance"
          amount={summary.totalBalance}
          icon={<Wallet size={24} strokeWidth={2.5} />}
          colorClass={darkMode ? "text-blue-400" : "text-blue-600"}
          bgColorClass={darkMode ? "bg-blue-500/10" : "bg-blue-100/50"}
        />
        <SummaryCard
          title="Monthly Income"
          amount={summary.currentMonthlyIncome}
          icon={<TrendingUp size={24} strokeWidth={2.5} />}
          colorClass={darkMode ? "text-emerald-400" : "text-emerald-500"}
          bgColorClass={darkMode ? "bg-emerald-500/10" : "bg-emerald-100/50"}
        />
        <SummaryCard
          title="Monthly Expenses"
          amount={summary.currentMonthlyExpenses}
          icon={<TrendingDown size={24} strokeWidth={2.5} />}
          colorClass={darkMode ? "text-rose-400" : "text-rose-500"}
          bgColorClass={darkMode ? "bg-rose-500/10" : "bg-rose-100/50"}
        />
        <SummaryCard
          title="Net Profit"
          amount={Math.abs(summary.netProfit)}
          icon={<PiggyBank size={24} strokeWidth={2.5} />}
          colorClass={darkMode ? "text-indigo-400" : "text-indigo-600"}
          bgColorClass={darkMode ? "bg-indigo-500/10" : "bg-indigo-100/50"}
          trendText={summary.netProfit > 0 ? 'Surplus' : summary.netProfit < 0 ? 'Deficit' : 'Break Even'}
          trendStatus={summary.netProfit > 0 ? 'good' : summary.netProfit < 0 ? 'bad' : 'neutral'}
        />
        <SummaryCard
          title="MoM Change"
          amount={summary.monthOverMonthChange.percentage}
          icon={<PercentSquare size={24} strokeWidth={2.5} />}
          colorClass={darkMode ? "text-amber-400" : "text-amber-600"}
          bgColorClass={darkMode ? "bg-amber-500/10" : "bg-amber-100/50"}
          trendText={summary.monthOverMonthChange.text}
          trendStatus={summary.monthOverMonthChange.status}
        />
      </div>

      {/* Row 2: Budgeting & Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Left Column */}
        <div className="flex flex-col gap-6 lg:col-span-2">
          <BudgetCard
            budgetLimit={budgetLimit}
            setBudgetLimit={updateBudget}
            currentExpenses={summary.currentMonthlyExpenses}
          />
          <ChartCard title="Distribution" isLoading={loading} isEmpty={!loading && categoryData.length === 0}>
            <ResponsiveContainer width="100%" height="100%" minHeight={240}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={95}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                  cornerRadius={6}
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip
                  contentStyle={{ backgroundColor: darkMode ? '#1e293b' : '#fff', borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', padding: '12px 16px', color: darkMode ? '#f8fafc' : '#0f172a' }}
                  itemStyle={{ fontWeight: 600 }}
                  formatter={(value) => [`₹${value.toLocaleString()}`, 'Spent']}
                />
                <Legend iconType="circle" layout="vertical" verticalAlign="middle" align="right" wrapperStyle={{ fontSize: '13px', lineHeight: '28px', color: textColor }} />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-1 flex">
          <div className="w-full h-full">
            <RecentTransactions transactions={data} />
          </div>
        </div>

      </div>

      {/* Row 3: Timelines */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ChartCard title={`Income vs Expense Timeline (${viewMode.charAt(0).toUpperCase() + viewMode.slice(1)})`} isLoading={loading} isEmpty={!loading && timelineData.length === 0}>
            <ResponsiveContainer width="100%" height="100%" minHeight={350}>
              <LineChart data={timelineData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                <XAxis dataKey="date" stroke={textColor} fontSize={12} tickLine={false} axisLine={false} dy={10} />
                <YAxis stroke={textColor} fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `₹${value}`} />
                <RechartsTooltip
                  contentStyle={{ backgroundColor: darkMode ? '#1e293b' : '#fff', borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', padding: '12px 16px', color: darkMode ? '#f8fafc' : '#0f172a' }}
                  itemStyle={{ fontWeight: 600 }}
                  formatter={(value) => [`₹${value.toLocaleString()}`, '']}
                />
                <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px', fontSize: '13px', color: textColor }} />
                <Line type="monotone" dataKey="income" name="Income" stroke="#10b981" strokeWidth={3} dot={{ strokeWidth: 2, r: 4, fill: darkMode ? '#1e293b' : '#fff' }} activeDot={{ r: 6, strokeWidth: 0, fill: '#059669' }} />
                <Line type="monotone" dataKey="expense" name="Expenses" stroke="#f43f5e" strokeWidth={3} dot={{ strokeWidth: 2, r: 4, fill: darkMode ? '#1e293b' : '#fff' }} activeDot={{ r: 6, strokeWidth: 0, fill: '#e11d48' }} />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
        <div className="lg:col-span-1">
          <ChartCard title="Spend Comparison" isLoading={loading} isEmpty={!loading && categoryData.length === 0}>
            <ResponsiveContainer width="100%" height="100%" minHeight={350}>
              <BarChart data={categoryData.slice(0, 6)} margin={{ top: 20, right: 30, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                <XAxis dataKey="name" stroke={textColor} fontSize={12} tickLine={false} axisLine={false} dy={10} />
                <YAxis stroke={textColor} fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `₹${value}`} />
                <RechartsTooltip
                  cursor={{ fill: darkMode ? '#334155' : '#f8fafc' }}
                  contentStyle={{ backgroundColor: darkMode ? '#1e293b' : '#fff', borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', padding: '12px 16px', color: darkMode ? '#f8fafc' : '#0f172a' }}
                  itemStyle={{ fontWeight: 600 }}
                  formatter={(value) => [`₹${value.toLocaleString()}`, 'Total Spent']}
                />
                <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={50}>
                  {categoryData.slice(0, 6).map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;
