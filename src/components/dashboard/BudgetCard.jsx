import React, { useState } from 'react';
import { Card, CardContent, LinearProgress, IconButton, TextField, Button } from '@mui/material';
import { Edit3, Check, X } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

const BudgetCard = ({ budgetLimit, setBudgetLimit, currentExpenses }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [tempLimit, setTempLimit] = useState(budgetLimit.toString());
  const { showToast } = useToast();

  const handleSave = () => {
    const val = parseFloat(tempLimit);
    if (isNaN(val) || val <= 0) {
       showToast("Please enter a valid budget amount", "error");
       return;
    }
    setBudgetLimit(val);
    setIsEditing(false);
    showToast("Monthly Budget successfully updated!", "success");
  };

  const remaining = budgetLimit - currentExpenses;
  const utilizedPercent = Math.min((currentExpenses / budgetLimit) * 100, 100);

  let progressColor = "success";
  if (utilizedPercent >= 90) progressColor = "error";
  else if (utilizedPercent >= 70) progressColor = "warning";

  let headerColorDark = "text-emerald-400";
  if (utilizedPercent >= 90) headerColorDark = "text-rose-400";
  else if (utilizedPercent >= 70) headerColorDark = "text-amber-400";

  let headerColorLight = "text-emerald-500";
  if (utilizedPercent >= 90) headerColorLight = "text-rose-500";
  else if (utilizedPercent >= 70) headerColorLight = "text-amber-500";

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
      '&:hover': { transform: 'translateY(-2px)', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)' } 
    }}>
      <CardContent className="p-6 flex flex-col h-full w-full justify-between">
        <div className="flex justify-between items-start mb-6">
          <div>
             <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 tracking-tight transition-colors">Monthly Budget</h3>
             <p className="text-sm text-slate-500 dark:text-slate-400 transition-colors mt-0.5">Track your spending limits.</p>
          </div>
          {!isEditing ? (
            <IconButton onClick={() => setIsEditing(true)} size="small" sx={{ color: 'var(--mui-palette-text-secondary)', bgcolor: 'var(--mui-palette-action-hover)' }}>
              <Edit3 size={16} />
            </IconButton>
          ) : (
            <div className="flex gap-1">
              <IconButton onClick={() => { setIsEditing(false); setTempLimit(budgetLimit.toString()); }} size="small" sx={{ color: '#f43f5e' }}>
                <X size={16} />
              </IconButton>
              <IconButton onClick={handleSave} size="small" sx={{ color: '#10b981' }}>
                <Check size={16} />
              </IconButton>
            </div>
          )}
        </div>

        {isEditing ? (
           <div className="mb-4 space-y-3">
             <TextField
               size="small"
               label="Update Limit (₹)"
               type="number"
               value={tempLimit}
               onChange={(e) => setTempLimit(e.target.value)}
               fullWidth
               InputProps={{ inputProps: { min: 0 } }}
               sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
             />
           </div>
        ) : (
          <>
            <div className="flex items-end justify-between mb-2">
              <div>
                <p className={`text-2xl font-extrabold ${headerColorLight} dark:${headerColorDark}`}>
                  ₹{currentExpenses.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
                <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mt-1">Used of ₹{budgetLimit}</p>
              </div>
              <div className="text-right">
                <p className={`text-sm font-bold ${remaining < 0 ? 'text-rose-500' : 'text-slate-700 dark:text-slate-200'}`}>
                  {remaining < 0 ? 'Over' : 'Left'}: ₹{Math.abs(remaining).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </div>
            </div>

            <div className="mt-4">
              <LinearProgress 
                 variant="determinate" 
                 value={utilizedPercent} 
                 color={progressColor} 
                 sx={{ height: 10, borderRadius: 5, bgcolor: 'var(--mui-palette-action-hover)' }} 
              />
              {utilizedPercent >= 90 && (
                <p className="text-xs text-rose-500 font-semibold flex items-center gap-1 mt-3">
                   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                   {utilizedPercent >= 100 ? "You have exceeded your monthly budget." : "You are nearing your budget limit."}
                </p>
              )}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default BudgetCard;
