import React, { useMemo } from 'react';
import { Lightbulb, Tag, AlertTriangle, TrendingDown, TrendingUp, Clock, Zap } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useTransactions } from '../hooks/useTransactions';
import { generateInsights } from '../utils/finance';
import InsightCard from '../components/insights/InsightCard';
import InsightChart from '../components/insights/InsightChart';
import { useTheme } from '../context/ThemeContext';

const Insights = () => {
  const { transactions } = useTransactions();
  const { darkMode } = useTheme();
  const insights = useMemo(() => generateInsights(transactions), [transactions]);

  if (!insights) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-4">
        <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-full transition-colors"><Lightbulb size={32} className="text-slate-400 dark:text-slate-500" /></div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 transition-colors">No Insights Available</h2>
        <p className="text-slate-500 dark:text-slate-400 max-w-md transition-colors">Add some transactions to your dashboard to generate powerful financial insights.</p>
      </div>
    );
  }

  const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#14b8a6', '#f59e0b'];
  const gridColor = darkMode ? '#334155' : '#f1f5f9';
  const textColor = darkMode ? '#94a3b8' : '#64748b';

  return (
    <div className="space-y-8 pb-10">
      
      {/* AI Header Card */}
      <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-800 dark:from-indigo-900 dark:via-purple-900 dark:to-slate-900 rounded-2xl p-8 text-white shadow-xl shadow-indigo-500/20 relative overflow-hidden flex flex-col items-start transition-colors duration-500">
        <div className="absolute -right-4 -top-8 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 w-full">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-white/20 rounded-xl backdrop-blur-sm border border-white/10">
              <Zap size={24} className="text-indigo-50" fill="currentColor" />
            </div>
            <h2 className="text-2xl font-bold tracking-tight">AI Financial Insights</h2>
          </div>
          <p className="text-indigo-100/90 max-w-2xl text-lg leading-relaxed">
            {insights.monthComparison.status === 'good' 
              ? `Great job! Your spending is down ${insights.monthComparison.percentage}% compared to last month. Keep up this healthy financial habit.`
              : `Heads up! Your expenses have increased by ${insights.monthComparison.percentage}% this month. Check your ${insights.highestCategory.name} category to optimize spending.`}
          </p>
        </div>
      </div>

      {/* Insight Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <InsightCard 
          title="Top Category" 
          value={insights.highestCategory.name} 
          description={`$${insights.highestCategory.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })} total`}
          icon={<Tag size={24} />}
          statusColor="neutral"
        />
        <InsightCard 
          title="Biggest Expense" 
          value={`$${insights.biggestExpense.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}`}
          description={insights.biggestExpense.category}
          icon={<AlertTriangle size={24} />}
          statusColor="bad"
        />
        <InsightCard 
          title="Monthly Trend" 
          value={`$${insights.currentMonthTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}`}
          description={`${insights.monthComparison.trendText} from prior`}
          icon={insights.monthComparison.status === 'bad' ? <TrendingUp size={24} /> : <TrendingDown size={24} />}
          statusColor={insights.monthComparison.status}
        />
        <InsightCard 
          title="Latest Activity" 
          value={`$${insights.latestTransaction.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}`}
          description={insights.latestTransaction.date}
          icon={<Clock size={24} />}
          statusColor="good"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
        <InsightChart title="Expenses by Category (Volume)" isEmpty={insights.barChartData.length === 0}>
           <ResponsiveContainer width="100%" height="100%">
              <BarChart data={insights.barChartData} margin={{ top: 20, right: 30, left: 10, bottom: 5 }} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke={gridColor} />
                <XAxis type="number" stroke={textColor} fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                <YAxis dataKey="name" type="category" stroke={textColor} fontSize={13} fontWeight={500} tickLine={false} axisLine={false} width={100} />
                <Tooltip 
                  cursor={{ fill: darkMode ? '#1e293b' : '#f8fafc' }}
                  contentStyle={{ backgroundColor: darkMode ? '#1e293b' : '#fff', borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', padding: '12px 16px', color: darkMode ? '#f8fafc' : '#0f172a' }}
                  itemStyle={{ fontWeight: 600 }}
                  formatter={(value) => [`$${value}`, 'Total Spent']}
                />
                <Bar dataKey="amount" radius={[0, 8, 8, 0]} barSize={24}>
                  {insights.barChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
           </ResponsiveContainer>
        </InsightChart>
        
        <div className="hidden md:block">
           <InsightChart title="Monthly Breakdown" isEmpty={true} />
        </div>
      </div>

    </div>
  );
};

export default Insights;
