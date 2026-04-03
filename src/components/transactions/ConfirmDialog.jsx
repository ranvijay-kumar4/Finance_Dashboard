import React from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, DialogContentText } from '@mui/material';

const ConfirmDialog = ({ open, title, description, onConfirm, onCancel }) => {
  return (
    <Dialog open={open} onClose={onCancel} PaperProps={{ sx: { borderRadius: '16px', bgcolor: 'var(--mui-palette-background-paper)', backgroundImage: 'none' } }}>
      <DialogTitle sx={{ fontWeight: 'bold' }}>{title}</DialogTitle>
      <DialogContent>
        <DialogContentText>{description}</DialogContentText>
      </DialogContent>
      <DialogActions sx={{ p: 2, pt: 0 }}>
        <Button onClick={onCancel} color="inherit" sx={{ fontWeight: 600 }}>Cancel</Button>
        <Button onClick={onConfirm} color="error" variant="contained" sx={{ borderRadius: '8px', fontWeight: 600, boxShadow: 'none' }}>Delete</Button>
      </DialogActions>
    </Dialog>
  );
};

export default ConfirmDialog;
