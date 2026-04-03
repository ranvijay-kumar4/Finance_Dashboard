import React from 'react';
import { Card, CardContent } from '@mui/material';

const InsightChart = ({ title, children, isEmpty }) => {
  return (
    <Card sx={{ borderRadius: '20px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', border: '1px solid var(--mui-palette-divider)', bgcolor: 'var(--mui-palette-background-paper)', backgroundImage: 'none', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardContent className="p-6 flex-1 flex flex-col w-full h-full">
        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-6">{title}</h3>
        
        <div className="flex-1 w-full flex items-center justify-center min-h-[350px]">
           {isEmpty ? (
            <div className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500">
               <p className="font-medium text-slate-500 dark:text-slate-400">Not enough data to visualize insights</p>
            </div>
          ) : (
            <div className="w-full h-full relative min-h-[350px]">
               {children}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default InsightChart;
