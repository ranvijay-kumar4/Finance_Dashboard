import React from 'react';
import { Card, CardContent, Chip } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const RecentTransactions = ({ transactions }) => {
  const navigate = useNavigate();
  // Get top 5 sorted chronologically
  const recent = [...transactions]
    .sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  return (
    <Card sx={{ 
      borderRadius: '20px', 
      boxShadow: '0 1px 3px rgba(0,0,0,0.05)', 
      border: '1px solid var(--mui-palette-divider)', 
      bgcolor: 'var(--mui-palette-background-paper)',
      backgroundImage: 'none',
      height: '100%',
      display: 'flex',
      flexDirection: 'column'
    }}>
      <CardContent className="p-6 flex flex-col h-full w-full">
         <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 transition-colors">Recent Transactions</h3>
            <button 
               onClick={() => navigate('/transactions')}
               className="text-sm font-semibold text-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              View All
            </button>
         </div>

         {recent.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-400 dark:text-slate-500">
               <p className="font-medium text-sm">No recent transactions</p>
            </div>
         ) : (
            <div className="flex flex-col gap-4">
               {recent.map((trx) => (
                  <div key={trx.id} className="flex justify-between items-center p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors border border-transparent hover:border-slate-100 dark:hover:border-slate-800">
                     <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${trx.type === 'income' ? 'bg-emerald-100/50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400' : 'bg-rose-100/50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400'}`}>
                           {trx.name ? trx.name.substring(0,2).toUpperCase() : trx.category.substring(0,2).toUpperCase()}
                        </div>
                        <div>
                           <p className="font-semibold text-slate-800 dark:text-slate-100 text-sm">{trx.name || trx.category}</p>
                           <p className="text-[11px] font-medium text-slate-400 dark:text-slate-500 mt-0.5">{trx.date} • {trx.category}</p>
                        </div>
                     </div>
                     <div className="text-right">
                        <p className={`font-bold text-sm ${trx.type === 'income' ? 'text-emerald-500 dark:text-emerald-400' : 'text-slate-700 dark:text-slate-200'}`}>
                           {trx.type === 'income' ? '+' : '-'}₹{trx.amount.toLocaleString(undefined, {minimumFractionDigits: 2})}
                        </p>
                     </div>
                  </div>
               ))}
            </div>
         )}
      </CardContent>
    </Card>
  );
};

export default RecentTransactions;
