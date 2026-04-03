import React from 'react';
import { Card, CardContent } from '@mui/material';

const ChartCard = ({ title, children, isEmpty, isLoading }) => {
  return (
    <Card sx={{ 
      borderRadius: '20px', 
      boxShadow: '0 1px 3px rgba(0,0,0,0.05)', 
      border: '1px solid var(--mui-palette-divider)', 
      bgcolor: 'var(--mui-palette-background-paper)',
      backgroundImage: 'none',
      height: '100%', 
      display: 'flex', 
      flexDirection: 'column',
      transition: 'all 0.3s'
    }}>
      <CardContent className="p-6 flex-1 flex flex-col w-full h-full">
        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-6 transition-colors">{title}</h3>
        
        <div className="flex-1 w-full flex items-center justify-center min-h-[320px]">
          {isLoading ? (
            <div className="animate-pulse flex flex-col items-center justify-center space-y-4">
              <div className="w-10 h-10 border-4 border-slate-100 dark:border-slate-800 border-t-indigo-500 rounded-full animate-spin"></div>
              <p className="text-slate-400 dark:text-slate-500 font-medium text-sm">Loading visual insights...</p>
            </div>
          ) : isEmpty ? (
            <div className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500">
               <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-full mb-3">
                 <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
               </div>
               <p className="font-medium">No data available for this period</p>
            </div>
          ) : (
            <div className="w-full h-full relative min-h-[320px]">
               {children}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default ChartCard;
