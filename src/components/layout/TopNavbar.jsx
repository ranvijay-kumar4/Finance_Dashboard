import React from 'react';
import { useLocation } from 'react-router-dom';
import { MenuItem, Select, FormControl, Avatar, IconButton } from '@mui/material';
import { Bell, Search, Menu, Moon, Sun } from 'lucide-react';
import { useRole } from '../../context/RoleContext';
import { useTheme } from '../../context/ThemeContext';

const TopNavbar = ({ onMenuClick }) => {
  const location = useLocation();
  const { role, setRole } = useRole();
  const { darkMode, toggleDarkMode } = useTheme();
  
  const getPageTitle = () => {
    const path = location.pathname.substring(1);
    if (!path) return 'Dashboard';
    return path.charAt(0).toUpperCase() + path.slice(1);
  };

  return (
    <header className="h-20 bg-white/70 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-4 md:px-8 sticky top-0 z-10 shadow-sm transition-colors duration-300">
      <div className="flex items-center gap-4">
        <IconButton onClick={onMenuClick} className="md:hidden text-slate-500 dark:text-slate-400">
          <Menu size={24} />
        </IconButton>
        <h1 className="text-xl md:text-2xl font-bold text-slate-800 dark:text-white tracking-tight">
          {getPageTitle()}
        </h1>
      </div>
      
      <div className="flex items-center gap-3 md:gap-6">
        <div className="relative hidden lg:block">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search transactions..." 
            className="pl-11 pr-4 py-2.5 bg-slate-100 dark:bg-slate-800 border-none rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all w-72 text-slate-800 dark:text-slate-200"
          />
        </div>

        <IconButton onClick={toggleDarkMode} sx={{ color: darkMode ? '#fbbf24' : '#64748b' }}>
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </IconButton>

        <button className="relative hidden sm:block p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors focus:ring-2 focus:ring-slate-200 dark:focus:ring-slate-700 focus:outline-none">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white dark:border-slate-900"></span>
        </button>

        <div className="h-8 w-[1px] bg-slate-200 dark:bg-slate-700 hidden sm:block mx-1"></div>
        
        <FormControl size="small" variant="outlined" sx={{ minWidth: 100 }}>
          <Select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            sx={{
              borderRadius: '24px',
              backgroundColor: darkMode ? '#334155' : '#f1f5f9',
              transition: 'all 0.2s',
              '& fieldset': { border: 'none' },
              '& .MuiSelect-select': { py: 1, px: 2, fontSize: '0.875rem', fontWeight: 600, color: darkMode ? '#f8fafc' : '#334155' },
              '& .MuiSvgIcon-root': { color: darkMode ? '#cbd5e1' : '#64748b' }
            }}
          >
            <MenuItem value="viewer">Viewer</MenuItem>
            <MenuItem value="admin">Admin</MenuItem>
          </Select>
        </FormControl>

        <Avatar 
          src="https://i.pravatar.cc/150?img=11" 
          alt="User Profile" 
          sx={{ width: 36, height: 36, cursor: 'pointer', border: '2px solid white', borderColor: darkMode ? '#1e293b' : 'white', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}
        />
      </div>
    </header>
  );
};

export default TopNavbar;
