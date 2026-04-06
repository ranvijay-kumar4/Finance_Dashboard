import React, { useState, useEffect } from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField, MenuItem, IconButton, FormHelperText } from '@mui/material';
import { X } from 'lucide-react';

const TransactionFormModal = ({ open, onClose, onSave, initialData }) => {
  const [formData, setFormData] = useState({ name: '', date: '', amount: '', category: '', type: 'expense' });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({ 
        ...initialData,
        name: initialData.name || '' // Handling legacy transactions gracefully
      });
    } else {
      setFormData({ name: '', date: new Date().toISOString().split('T')[0], amount: '', category: '', type: 'expense' });
    }
    setErrors({});
  }, [initialData, open]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: null });
    }
  };

  const handleSave = () => {
    const newErrors = {};
    if (!formData.name || formData.name.trim() === '') newErrors.name = "Transaction name is required";
    if (!formData.amount || isNaN(formData.amount) || Number(formData.amount) <= 0) newErrors.amount = "Must be a valid positive amount";
    if (!formData.category || formData.category.trim() === '') newErrors.category = "Category is required";
    if (!formData.date) newErrors.date = "Date is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSave({
      ...formData,
      amount: parseFloat(formData.amount),
      id: initialData?.id || Date.now().toString()
    });
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: '24px', padding: '4px', bgcolor: 'var(--mui-palette-background-paper)', backgroundImage: 'none' } }}>
      <div className="flex justify-between items-center px-6 pt-6 pb-2">
         <DialogTitle sx={{ p: 0, fontWeight: 700, fontSize: '1.25rem' }}>
           {initialData ? 'Edit Transaction' : 'New Transaction'}
         </DialogTitle>
         <IconButton onClick={onClose} size="small"><X size={20} /></IconButton>
      </div>
      
      <DialogContent sx={{ px: 6, pb: 2 }}>
        <div className="space-y-5 pt-2">
          
          <TextField
            label="Transaction Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            fullWidth
            error={!!errors.name}
            helperText={errors.name}
            placeholder="e.g. Zomato, Rent, Walmart"
            sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
          />

          <div className="grid grid-cols-2 gap-4">
            <TextField
              label="Date"
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              fullWidth
              error={!!errors.date}
              helperText={errors.date}
              InputLabelProps={{ shrink: true }}
              sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
            />
            <TextField
               label="Amount (₹)"
               type="number"
               name="amount"
               value={formData.amount}
               onChange={handleChange}
               fullWidth
               error={!!errors.amount}
               helperText={errors.amount}
               InputProps={{ inputProps: { min: 0.01, step: 0.01 } }}
               sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
             />
          </div>

          <div className="grid grid-cols-2 gap-4">
             <TextField
               label="Type"
               select
               name="type"
               value={formData.type}
               onChange={handleChange}
               fullWidth
               sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
             >
               <MenuItem value="expense">Expense</MenuItem>
               <MenuItem value="income">Income</MenuItem>
             </TextField>
             <div>
               <TextField
                 label="Category"
                 name="category"
                 value={formData.category}
                 onChange={handleChange}
                 fullWidth
                 error={!!errors.category}
                 placeholder="e.g. Food"
                 sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
               />
               {errors.category && <FormHelperText error sx={{ mt: 0 }}>{errors.category}</FormHelperText>}
             </div>
          </div>
        </div>
      </DialogContent>
      <DialogActions sx={{ px: 6, pb: 6, pt: 2, justifyContent: 'space-between' }}>
        <Button onClick={onClose} color="inherit" sx={{ fontWeight: 600, borderRadius: '10px', px: 3, py: 1 }}>Cancel</Button>
        <Button onClick={handleSave} variant="contained" sx={{ backgroundColor: '#6366f1', borderRadius: '10px', fontWeight: 600, px: 4, py: 1, boxShadow: 'none', '&:hover': { backgroundColor: '#4f46e5', boxShadow: '0 4px 6px -1px rgba(79, 70, 229, 0.4)' } }}>
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default TransactionFormModal;
