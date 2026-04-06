import React from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, IconButton, Chip } from '@mui/material';
import { Edit2, Trash2, FileStack } from 'lucide-react';
import { useRole } from '../../context/RoleContext';

const TransactionTable = ({ transactions, onEdit, onDelete }) => {
  const { role } = useRole();

  if (transactions.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-900 p-16 text-center rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col items-center justify-center transition-colors">
        <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-full mb-4">
           <FileStack size={32} className="text-slate-300 dark:text-slate-600" />
        </div>
        <p className="text-slate-500 dark:text-slate-400 font-medium text-lg">No transactions found</p>
        <p className="text-slate-400 dark:text-slate-500 text-sm mt-1">Try adjusting your search or filters to find what you're looking for.</p>
      </div>
    );
  }

  return (
    <TableContainer className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden transition-colors">
      <Table sx={{ minWidth: 650 }}>
        <TableHead className="bg-slate-50 dark:bg-slate-800">
          <TableRow>
            <TableCell sx={{ fontWeight: 600, color: 'var(--mui-palette-text-primary)' }}>Date</TableCell>
            <TableCell sx={{ fontWeight: 600, color: 'var(--mui-palette-text-primary)' }}>Transaction</TableCell>
            <TableCell sx={{ fontWeight: 600, color: 'var(--mui-palette-text-primary)' }}>Type</TableCell>
            <TableCell align="right" sx={{ fontWeight: 600, color: 'var(--mui-palette-text-primary)' }}>Amount</TableCell>
            {role === 'admin' && (
              <TableCell align="center" sx={{ fontWeight: 600, color: 'var(--mui-palette-text-primary)' }}>Actions</TableCell>
            )}
          </TableRow>
        </TableHead>
        <TableBody>
          {transactions.map((row) => (
            <TableRow key={row.id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 }, transition: 'background-color 0.15s' }}>
              <TableCell sx={{ color: 'var(--mui-palette-text-secondary)', fontSize: '0.9rem' }}>{row.date}</TableCell>
              <TableCell>
                <div className="flex flex-col">
                  {/* Mapping fallback so legacy transactions still show safely */}
                  <span className="font-semibold text-slate-800 dark:text-slate-100">
                    {row.name || row.category}
                  </span>
                  <span className="text-xs font-medium text-slate-400 dark:text-slate-500">
                    {row.category}
                  </span>
                </div>
              </TableCell>
              <TableCell>
                <Chip 
                  label={row.type === 'income' ? 'Income' : 'Expense'} 
                  size="small"
                  sx={{ 
                    backgroundColor: row.type === 'income' ? 'rgba(5, 150, 105, 0.1)' : 'rgba(225, 29, 72, 0.1)', 
                    color: row.type === 'income' ? '#059669' : '#e11d48',
                    fontWeight: 600,
                    borderRadius: '8px'
                  }}
                />
              </TableCell>
              <TableCell align="right" sx={{ fontWeight: 600, fontSize: '0.95rem', color: row.type === 'income' ? '#059669' : '#e11d48' }}>
                {row.type === 'income' ? '+' : '-'}₹{row.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </TableCell>
              {role === 'admin' && (
                <TableCell align="center">
                  <div className="flex justify-center gap-1">
                    <IconButton size="small" onClick={() => onEdit(row)} sx={{ color: '#6366f1', '&:hover': { backgroundColor: 'rgba(99, 102, 241, 0.1)' } }}>
                      <Edit2 size={16} />
                    </IconButton>
                    <IconButton size="small" onClick={() => onDelete(row)} sx={{ color: '#f43f5e', '&:hover': { backgroundColor: 'rgba(244, 63, 94, 0.1)' } }}>
                      <Trash2 size={16} />
                    </IconButton>
                  </div>
                </TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default TransactionTable;
