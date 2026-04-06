import React from 'react';
import { Card, CardContent, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import { LineChart, Line, ResponsiveContainer, YAxis } from 'recharts';
import { TrendingUp, TrendingDown, Briefcase } from 'lucide-react';
import SummaryCard from '../components/dashboard/SummaryCard';
import { mockInvestments } from '../data/investments';
import { useTheme } from '../context/ThemeContext';

const Investments = () => {
  const { darkMode } = useTheme();
  const { overview, assets } = mockInvestments;

  return (
    <div className="space-y-6 pb-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 transition-colors duration-300">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white tracking-tight">Investments</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Track your stocks, crypto, and overall portfolio health.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SummaryCard 
          title="Total Portfolio Value" 
          amount={overview.totalPortfolioValue} 
          icon={<Briefcase size={28} strokeWidth={2.5} />}
          colorClass={darkMode ? "text-indigo-400" : "text-indigo-600"}
          bgColorClass={darkMode ? "bg-indigo-500/10" : "bg-indigo-100/50"}
        />
        <SummaryCard 
          title="Total Profit / Loss" 
          amount={Math.abs(overview.profitOrLoss)} 
          icon={overview.profitOrLoss >= 0 ? <TrendingUp size={28} /> : <TrendingDown size={28} />}
          colorClass={overview.profitOrLoss >= 0 ? (darkMode ? "text-emerald-400" : "text-emerald-600") : (darkMode ? "text-rose-400" : "text-rose-600")}
          bgColorClass={overview.profitOrLoss >= 0 ? (darkMode ? "bg-emerald-500/10" : "bg-emerald-100/50") : (darkMode ? "bg-rose-500/10" : "bg-rose-100/50")}
          trendText={overview.profitOrLoss >= 0 ? 'Surplus' : 'Deficit'}
          trendStatus={overview.profitOrLoss >= 0 ? 'good' : 'bad'}
        />
        <SummaryCard 
          title="Growth Percentage" 
          amount={overview.growthPercentage} 
          icon={<TrendingUp size={28} strokeWidth={2.5} />}
          colorClass={overview.growthPercentage >= 0 ? (darkMode ? "text-emerald-400" : "text-emerald-600") : (darkMode ? "text-rose-400" : "text-rose-600")}
          bgColorClass={overview.growthPercentage >= 0 ? (darkMode ? "bg-emerald-500/10" : "bg-emerald-100/50") : (darkMode ? "bg-rose-500/10" : "bg-rose-100/50")}
          trendText={overview.growthPercentage >= 0 ? 'Positive Growth' : 'Negative Drop'}
          trendStatus={overview.growthPercentage >= 0 ? 'good' : 'bad'}
        />
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 transition-colors p-6">
         <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-6">Asset Allocation List</h3>
         <TableContainer>
            <Table sx={{ minWidth: 650 }}>
               <TableHead>
                  <TableRow className="bg-slate-50 dark:bg-slate-800/50">
                     <TableCell sx={{ fontWeight: 600, color: 'var(--mui-palette-text-primary)' }}>Asset Name</TableCell>
                     <TableCell sx={{ fontWeight: 600, color: 'var(--mui-palette-text-primary)' }}>Invested</TableCell>
                     <TableCell align="right" sx={{ fontWeight: 600, color: 'var(--mui-palette-text-primary)' }}>Current Value</TableCell>
                     <TableCell align="right" sx={{ fontWeight: 600, color: 'var(--mui-palette-text-primary)' }}>Profit/Loss</TableCell>
                     <TableCell align="center" sx={{ fontWeight: 600, color: 'var(--mui-palette-text-primary)' }}>30D Trend</TableCell>
                  </TableRow>
               </TableHead>
               <TableBody>
                  {assets.map((asset) => {
                     const pl = asset.currentValue - asset.investedAmount;
                     const isProfit = pl >= 0;
                     const plColor = isProfit ? 'text-emerald-500 dark:text-emerald-400' : 'text-rose-500 dark:text-rose-400';
                     const chartColor = isProfit ? '#10b981' : '#f43f5e';

                     return (
                        <TableRow key={asset.id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                           <TableCell>
                              <div className="flex flex-col">
                                 <span className="font-semibold text-slate-800 dark:text-slate-100">{asset.name}</span>
                                 <span className="text-xs font-medium text-slate-400 dark:text-slate-500">{asset.type}</span>
                              </div>
                           </TableCell>
                           <TableCell sx={{ color: 'var(--mui-palette-text-secondary)', fontWeight: 500 }}>
                              ₹{asset.investedAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                           </TableCell>
                           <TableCell align="right" sx={{ color: 'var(--mui-palette-text-primary)', fontWeight: 700 }}>
                              ₹{asset.currentValue.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                           </TableCell>
                           <TableCell align="right" className={`${plColor} font-bold`}>
                              {isProfit ? '+' : '-'}₹{Math.abs(pl).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                           </TableCell>
                           <TableCell align="center" sx={{ width: '150px' }}>
                              <ResponsiveContainer width={120} height={40}>
                                 <LineChart data={asset.sparkline}>
                                    <YAxis domain={['dataMin', 'dataMax']} hide />
                                    <Line type="monotone" dataKey="value" stroke={chartColor} strokeWidth={2.5} dot={false} isAnimationActive={false} />
                                 </LineChart>
                              </ResponsiveContainer>
                           </TableCell>
                        </TableRow>
                     );
                  })}
               </TableBody>
            </Table>
         </TableContainer>
      </div>

    </div>
  );
};

export default Investments;
