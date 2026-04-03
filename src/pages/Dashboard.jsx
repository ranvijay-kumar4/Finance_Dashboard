import React, { useState, useEffect } from 'react';
import { Wallet, TrendingUp, TrendingDown } from 'lucide-react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import SummaryCard from '../components/dashboard/SummaryCard';
import ChartCard from '../components/dashboard/ChartCard';
import { useTransactions } from '../hooks/useTransactions';
import { calculateSummary, aggregateByCategory, aggregateByDate } from '../utils/finance';
import { useTheme } from '../context/ThemeContext';

const Dashboard = () => {
  const { transactions } = useTransactions();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const { darkMode } = useTheme();

  useEffect(() => {
    // Only simulate load on mount, not on every transactions change
    const timer = setTimeout(() => {
      setData(transactions);
      setLoading(false);
    }, 700);
    return () => clearTimeout(timer);
  }, []);

  // Sync data dynamically after initial load
  useEffect(() => {
    if (!loading) setData(transactions);
  }, [transactions, loading]);

  const summary = calculateSummary(data);
  const categoryData = aggregateByCategory(data);
  const timeData = aggregateByDate(data);

  const PIE_COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#14b8a6', '#f59e0b', '#3b82f6'];
  const gridColor = darkMode ? '#334155' : '#f1f5f9';
  const textColor = darkMode ? '#94a3b8' : '#64748b';

  return (
    <div className="space-y-8 pb-10">
      
      {/* Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SummaryCard 
          title="Total Balance" 
          amount={summary.totalBalance} 
          icon={<Wallet size={28} strokeWidth={2.5} />}
          colorClass={darkMode ? "text-blue-400" : "text-blue-600"}
          bgColorClass={darkMode ? "bg-blue-500/10" : "bg-blue-100/50"}
        />
        <SummaryCard 
          title="Total Income" 
          amount={summary.totalIncome} 
          icon={<TrendingUp size={28} strokeWidth={2.5} />}
          colorClass={darkMode ? "text-emerald-400" : "text-emerald-500"}
          bgColorClass={darkMode ? "bg-emerald-500/10" : "bg-emerald-100/50"}
        />
        <SummaryCard 
          title="Total Expenses" 
          amount={summary.totalExpenses} 
          icon={<TrendingDown size={28} strokeWidth={2.5} />}
          colorClass={darkMode ? "text-rose-400" : "text-rose-500"}
          bgColorClass={darkMode ? "bg-rose-500/10" : "bg-rose-100/50"}
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-10">
        
        <ChartCard title="Balance & Spend Velocity" isLoading={loading} isEmpty={!loading && timeData.length === 0}>
           <ResponsiveContainer width="100%" height="100%">
              <LineChart data={timeData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                <XAxis dataKey="date" stroke={textColor} fontSize={12} tickLine={false} axisLine={false} dy={10} />
                <YAxis stroke={textColor} fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: darkMode ? '#1e293b' : '#fff', borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', padding: '12px 16px', color: darkMode ? '#f8fafc' : '#0f172a' }}
                  itemStyle={{ fontWeight: 600 }}
                />
                <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px', fontSize: '13px', color: textColor }} />
                <Line type="monotone" dataKey="cumulativeBalance" name="Cumulative Balance" stroke="#6366f1" strokeWidth={3} dot={{ strokeWidth: 2, r: 4, fill: darkMode ? '#1e293b' : '#fff' }} activeDot={{ r: 6, strokeWidth: 0, fill: '#4f46e5' }} />
                <Line type="monotone" dataKey="expense" name="Monthly Expenses" stroke="#f43f5e" strokeWidth={2} dot={false} strokeOpacity={0.6} />
              </LineChart>
           </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Expenses breakdown" isLoading={loading} isEmpty={!loading && categoryData.length === 0}>
           <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={110}
                  paddingAngle={4}
                  dataKey="value"
                  stroke="none"
                  cornerRadius={6}
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                   contentStyle={{ backgroundColor: darkMode ? '#1e293b' : '#fff', borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', padding: '12px 16px', color: darkMode ? '#f8fafc' : '#0f172a' }}
                   itemStyle={{ fontWeight: 600 }}
                   formatter={(value) => [`$${value}`, 'Spent']}
                />
                <Legend iconType="circle" layout="vertical" verticalAlign="middle" align="right" wrapperStyle={{ fontSize: '13px', lineHeight: '28px', color: textColor }} />
              </PieChart>
           </ResponsiveContainer>
        </ChartCard>

      </div>
    </div>
  );
};

export default Dashboard;
