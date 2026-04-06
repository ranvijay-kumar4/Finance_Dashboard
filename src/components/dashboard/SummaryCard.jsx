import React from 'react';
import { Card, CardContent } from '@mui/material';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

const SummaryCard = ({ title, amount, icon, colorClass, bgColorClass, trendText, trendStatus }) => {
  const getTrendStyles = () => {
    if (trendStatus === 'good') return 'text-emerald-600 bg-emerald-50 border-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20';
    if (trendStatus === 'bad') return 'text-rose-600 bg-rose-50 border-rose-100 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20';
    return 'text-slate-600 bg-slate-50 border-slate-200 dark:bg-slate-700/50 dark:text-slate-400 dark:border-slate-700/30';
  };

  const TrendIcon = () => {
    if (trendStatus === 'good') return <TrendingUp size={12} className="mr-1 inline-block" />;
    if (trendStatus === 'bad') return <TrendingDown size={12} className="mr-1 inline-block" />;
    return <Minus size={12} className="mr-1 inline-block" />;
  };

  return (
    <Card sx={{ 
      borderRadius: '20px', 
      boxShadow: '0 1px 3px rgba(0,0,0,0.05)', 
      border: '1px solid var(--mui-palette-divider)', 
      bgcolor: 'var(--mui-palette-background-paper)',
      backgroundImage: 'none',
      transition: 'all 0.2s', 
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      '&:hover': { transform: 'translateY(-2px)', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)' } 
    }}>
      <CardContent className="p-5 flex flex-col h-full w-full">
        <div className="flex justify-between items-start mb-3">
          <p className="text-xs font-bold tracking-wider uppercase text-slate-500 dark:text-slate-400 transition-colors">{title}</p>
          <div className={`p-2.5 rounded-xl ${bgColorClass} ${colorClass} transition-colors`}>
            {icon}
          </div>
        </div>
        <div>
          <h3 className="text-3xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight transition-colors mb-2">
            {title.includes('Change') && amount !== undefined ? `${amount.toFixed(1)}%` : `₹${amount?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) || '0.00'}`}
          </h3>
          
          {trendText && (
             <div className="mt-2">
               <span className={`text-[11px] font-bold px-2.5 py-1 flex items-center w-max rounded-md border shadow-sm ${getTrendStyles()}`}>
                 <TrendIcon /> {trendText}
               </span>
             </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default SummaryCard;
