import React, { useState, useMemo } from 'react';
import { Button, Menu, MenuItem } from '@mui/material';
import { Download, Plus, ChevronDown } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useTransactions } from '../hooks/useTransactions';
import TransactionTable from '../components/transactions/TransactionTable';
import FiltersBar from '../components/transactions/FiltersBar';
import TransactionFormModal from '../components/transactions/TransactionFormModal';
import ConfirmDialog from '../components/transactions/ConfirmDialog';
import { useRole } from '../context/RoleContext';
import { useToast } from '../context/ToastContext';
import { exportToCSV, exportToJSON, exportToPDF } from '../utils/exporting';

const Transactions = () => {
  const { role } = useRole();
  const { showToast } = useToast();
  const location = useLocation();
  const { transactions, addTransaction, updateTransaction, deleteTransaction } = useTransactions();
  
  const searchParams = new URLSearchParams(location.search);
  const initialSearch = searchParams.get('search') || '';

  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [typeFilter, setTypeFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc'); 
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  React.useEffect(() => {
    const freshSearch = new URLSearchParams(location.search).get('search');
    if (freshSearch !== null) {
      setSearchQuery(freshSearch);
    }
  }, [location.search]);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [transactionToDelete, setTransactionToDelete] = useState(null);

  const [anchorEl, setAnchorEl] = useState(null);
  const exportOpen = Boolean(anchorEl);

  const categories = useMemo(() => {
    return [...new Set(transactions.map(t => t.category))];
  }, [transactions]);

  const filteredTransactions = useMemo(() => {
    return transactions
      .filter(t => {
        // Search by Category OR Name
        const lowerSearch = searchQuery.toLowerCase();
        const matchesSearch = t.category.toLowerCase().includes(lowerSearch) || 
                              (t.name && t.name.toLowerCase().includes(lowerSearch));
                              
        const matchesType = typeFilter === 'all' || t.type === typeFilter;
        const matchesCategory = categoryFilter === 'all' || t.category === categoryFilter;

        let matchesDates = true;
        if (startDate) {
          matchesDates = matchesDates && t.date >= startDate;
        }
        if (endDate) {
          matchesDates = matchesDates && t.date <= endDate;
        }

        return matchesSearch && matchesType && matchesCategory && matchesDates;
      })
      .sort((a, b) => {
        if (sortBy === 'date') {
          return sortOrder === 'desc' 
            ? new Date(b.date).getTime() - new Date(a.date).getTime()
            : new Date(a.date).getTime() - new Date(b.date).getTime();
        } else {
          return sortOrder === 'desc' ? b.amount - a.amount : a.amount - b.amount;
        }
      });
  }, [transactions, searchQuery, typeFilter, categoryFilter, sortBy, sortOrder, startDate, endDate]);

  const handleSaveTransaction = (transactionData) => {
    if (editingTransaction) {
      updateTransaction(transactionData);
      showToast('Transaction successfully updated.', 'success');
    } else {
      addTransaction(transactionData);
      showToast('New transaction created.', 'success');
    }
  };

  const executeDelete = () => {
    if (transactionToDelete) {
      deleteTransaction(transactionToDelete.id);
      showToast('Transaction deleted.', 'info');
    }
    setConfirmOpen(false);
  };

  const handleDeleteRequest = (transaction) => {
    setTransactionToDelete(transaction);
    setConfirmOpen(true);
  };

  const openNewModal = () => {
    setEditingTransaction(null);
    setModalOpen(true);
  };

  const openEditModal = (transaction) => {
    setEditingTransaction(transaction);
    setModalOpen(true);
  };

  const handleExport = (format) => {
    setAnchorEl(null);
    if (filteredTransactions.length === 0) {
      showToast('No transactions to export', 'error');
      return;
    }
    if (format === 'csv') exportToCSV(filteredTransactions);
    if (format === 'json') exportToJSON(filteredTransactions);
    if (format === 'pdf') exportToPDF(filteredTransactions);
    showToast(`Successfully exported to ${format.toUpperCase()}`, 'success');
  };

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 transition-colors duration-300">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white tracking-tight">Transaction History</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Manage and track all your incoming and outgoing payments.</p>
        </div>
        <div className="flex gap-3">
          <Button 
            variant="outlined" 
            endIcon={<ChevronDown size={16} />} 
            onClick={(e) => setAnchorEl(e.currentTarget)}
            sx={{ borderRadius: '12px', textTransform: 'none', fontWeight: 600, borderColor: 'var(--mui-palette-divider)', color: 'var(--mui-palette-text-primary)' }}
          >
            Export
          </Button>
          <Menu anchorEl={anchorEl} open={exportOpen} onClose={() => setAnchorEl(null)} PaperProps={{ sx: { borderRadius: '12px', mt: 1, boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' } }}>
            <MenuItem onClick={() => handleExport('csv')}>Export as CSV</MenuItem>
            <MenuItem onClick={() => handleExport('json')}>Export as JSON</MenuItem>
            <MenuItem onClick={() => handleExport('pdf')}>Export as PDF</MenuItem>
          </Menu>

          {role === 'admin' && (
            <Button onClick={openNewModal} variant="contained" startIcon={<Plus size={18} />} sx={{ borderRadius: '12px', textTransform: 'none', fontWeight: 600, backgroundColor: '#6366f1', boxShadow: '0 4px 6px -1px rgba(99, 102, 241, 0.2)', '&:hover': { backgroundColor: '#4f46e5' } }}>
              New Transaction
            </Button>
          )}
        </div>
      </div>

      <FiltersBar 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        typeFilter={typeFilter}
        setTypeFilter={setTypeFilter}
        categoryFilter={categoryFilter}
        setCategoryFilter={setCategoryFilter}
        sortBy={sortBy}
        setSortBy={setSortBy}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
        startDate={startDate}
        setStartDate={setStartDate}
        endDate={endDate}
        setEndDate={setEndDate}
        categories={categories}
      />

      <TransactionTable 
        transactions={filteredTransactions} 
        onEdit={openEditModal} 
        onDelete={handleDeleteRequest} 
      />

      <TransactionFormModal 
        open={modalOpen} 
        onClose={() => setModalOpen(false)} 
        onSave={handleSaveTransaction} 
        initialData={editingTransaction} 
      />

      <ConfirmDialog 
        open={confirmOpen}
        title="Delete Transaction?"
        description={`Are you sure you want to permanently delete this transaction tracking ${transactionToDelete?.name || transactionToDelete?.category}? This action cannot be undone.`}
        onConfirm={executeDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
};

export default Transactions;
