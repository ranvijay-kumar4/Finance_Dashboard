import React from 'react';
import { Card, CardContent } from '@mui/material';

const InsightCard = ({ title, value, description, icon, statusColor }) => {
  const getStatusClasses = () => {
    if (statusColor === 'good') return 'text-emerald-600 bg-emerald-50 border-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20';
    if (statusColor === 'bad') return 'text-rose-600 bg-rose-50 border-rose-100 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20';
    return 'text-indigo-600 bg-indigo-50 border-indigo-100 dark:bg-indigo-500/10 dark:text-indigo-400 dark:border-indigo-500/20';
  };

  return (
    <Card sx={{ borderRadius: '20px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', border: '1px solid var(--mui-palette-divider)', bgcolor: 'var(--mui-palette-background-paper)', backgroundImage: 'none', height: '100%', transition: 'all 0.2s', '&:hover': { transform: 'translateY(-2px)', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)' } }}>
      <CardContent className="p-6 h-full flex flex-col justify-between">
        <div className="flex justify-between items-start mb-5">
          <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">{title}</p>
          <div className={`p-2.5 rounded-xl border ${getStatusClasses()}`}>
            {icon}
          </div>
        </div>
        <div>
          <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 tracking-tight mb-2 truncate">
            {value}
          </h3>
          <p className={`text-xs font-semibold px-2.5 py-1 inline-block rounded-lg shadow-sm border ${getStatusClasses()}`}>
             {description}
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default InsightCard;
