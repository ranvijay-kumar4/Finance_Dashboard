import React from 'react';
import { MenuItem, Select, FormControl, InputLabel, Button } from '@mui/material';
import { Search, ArrowUpDown } from 'lucide-react';

const FiltersBar = ({ searchQuery, setSearchQuery, typeFilter, setTypeFilter, categoryFilter, setCategoryFilter, sortBy, setSortBy, sortOrder, setSortOrder, categories }) => {
  return (
    <div className="flex flex-col lg:flex-row gap-4 p-4 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 items-end lg:items-center transition-colors">
      <div className="flex-1 w-full relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input 
          type="text" 
          placeholder="Search category or type..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-[9px] bg-transparent border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm"
        />
      </div>

      <div className="flex flex-wrap gap-3 w-full lg:w-auto">
        <FormControl size="small" sx={{ minWidth: 120, flex: 1 }}>
          <InputLabel id="type-filter">Type</InputLabel>
          <Select
            labelId="type-filter"
            label="Type"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            sx={{ borderRadius: '12px' }}
          >
            <MenuItem value="all">All Types</MenuItem>
            <MenuItem value="income">Income</MenuItem>
            <MenuItem value="expense">Expense</MenuItem>
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ minWidth: 150, flex: 1 }}>
          <InputLabel id="category-filter">Category</InputLabel>
          <Select
            labelId="category-filter"
            label="Category"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            sx={{ borderRadius: '12px' }}
          >
            <MenuItem value="all">All Categories</MenuItem>
            {categories.map(cat => (
              <MenuItem key={cat} value={cat}>{cat}</MenuItem>
            ))}
          </Select>
        </FormControl>

        <div className="flex items-center gap-2 lg:border-l lg:border-slate-200 dark:lg:border-slate-700 lg:pl-3">
          <FormControl size="small" sx={{ minWidth: 110 }}>
            <Select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              sx={{ borderRadius: '12px' }}
            >
              <MenuItem value="date">Date</MenuItem>
              <MenuItem value="amount">Amount</MenuItem>
            </Select>
          </FormControl>
          
          <Button 
            variant="outlined" 
            onClick={() => setSortOrder(prev => prev === 'desc' ? 'asc' : 'desc')}
            sx={{ minWidth: '40px', padding: '7px 0', borderRadius: '12px', borderColor: 'var(--mui-palette-divider)', color: 'var(--mui-palette-text-secondary)' }}
          >
            <ArrowUpDown size={18} className={`transition-transform duration-300 ${sortOrder === 'asc' ? 'rotate-180' : ''}`} />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default FiltersBar;
