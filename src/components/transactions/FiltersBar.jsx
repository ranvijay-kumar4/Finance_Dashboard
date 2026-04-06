import React from 'react';
import { MenuItem, Select, FormControl, InputLabel, Button, TextField } from '@mui/material';
import { Search, ArrowUpDown } from 'lucide-react';

const FiltersBar = ({ 
  searchQuery, setSearchQuery, 
  typeFilter, setTypeFilter, 
  categoryFilter, setCategoryFilter, 
  sortBy, setSortBy, 
  sortOrder, setSortOrder, 
  startDate, setStartDate,
  endDate, setEndDate,
  categories 
}) => {
  return (
    <div className="flex flex-col gap-4 p-4 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 transition-colors">
      
      {/* Top Search & Date Row */}
      <div className="flex flex-col md:flex-row gap-4 w-full">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search by name or category..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-[9px] h-[40px] bg-transparent border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm"
          />
        </div>
        
        <div className="flex items-center gap-2">
          <TextField
             type="date"
             size="small"
             value={startDate || ''}
             onChange={(e) => setStartDate(e.target.value)}
             InputLabelProps={{ shrink: true }}
             sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px', height: '40px' } }}
             placeholder="Start Date"
          />
          <span className="text-slate-400 dark:text-slate-500">-</span>
          <TextField
             type="date"
             size="small"
             value={endDate || ''}
             onChange={(e) => setEndDate(e.target.value)}
             InputLabelProps={{ shrink: true }}
             sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px', height: '40px' } }}
             placeholder="End Date"
          />
        </div>
      </div>

      {/* Bottom Dropdowns Row */}
      <div className="flex flex-wrap items-center gap-3 w-full">
        <FormControl size="small" sx={{ minWidth: 120, flex: 1, height: '40px' }}>
          <InputLabel id="type-filter">Type</InputLabel>
          <Select
            labelId="type-filter"
            label="Type"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            sx={{ borderRadius: '12px', height: '40px' }}
          >
            <MenuItem value="all">All Types</MenuItem>
            <MenuItem value="income">Income</MenuItem>
            <MenuItem value="expense">Expense</MenuItem>
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ minWidth: 150, flex: 1, height: '40px' }}>
          <InputLabel id="category-filter">Category</InputLabel>
          <Select
            labelId="category-filter"
            label="Category"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            sx={{ borderRadius: '12px', height: '40px' }}
          >
            <MenuItem value="all">All Categories</MenuItem>
            {categories.map(cat => (
              <MenuItem key={cat} value={cat}>{cat}</MenuItem>
            ))}
          </Select>
        </FormControl>

        <div className="flex items-center gap-2 lg:border-l lg:border-slate-200 dark:lg:border-slate-700 lg:pl-3 ml-auto">
          <FormControl size="small" sx={{ minWidth: 110, height: '40px' }}>
            <Select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              sx={{ borderRadius: '12px', height: '40px' }}
            >
              <MenuItem value="date">Date</MenuItem>
              <MenuItem value="amount">Amount</MenuItem>
            </Select>
          </FormControl>
          
          <Button 
            variant="outlined" 
            onClick={() => setSortOrder(prev => prev === 'desc' ? 'asc' : 'desc')}
            sx={{ minWidth: '40px', height: '40px', borderRadius: '12px', borderColor: 'var(--mui-palette-divider)', color: 'var(--mui-palette-text-secondary)' }}
          >
            <ArrowUpDown size={18} className={`transition-transform duration-300 ${sortOrder === 'asc' ? 'rotate-180' : ''}`} />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default FiltersBar;
