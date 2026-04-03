import React from 'react';
import { Card, CardContent } from '@mui/material';

const SummaryCard = ({ title, amount, icon, colorClass, bgColorClass }) => {
  return (
    <Card sx={{ 
      borderRadius: '20px', 
      boxShadow: '0 1px 3px rgba(0,0,0,0.05)', 
      border: '1px solid var(--mui-palette-divider)', 
      bgcolor: 'var(--mui-palette-background-paper)',
      backgroundImage: 'none',
      transition: 'all 0.2s', 
      '&:hover': { boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)' } 
    }}>
      <CardContent className="p-6">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-2 transition-colors">{title}</p>
            <h3 className="text-3xl font-bold text-slate-800 dark:text-slate-100 tracking-tight transition-colors">
              ${amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </h3>
          </div>
          <div className={`p-4 rounded-2xl ${bgColorClass} ${colorClass} transition-colors`}>
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default SummaryCard;
