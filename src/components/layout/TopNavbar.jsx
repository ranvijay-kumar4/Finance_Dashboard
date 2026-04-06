import React, { useState } from 'react';
import { Search, Bell, Menu } from 'lucide-react';
import { Avatar, IconButton, Badge, Menu as MuiMenu, MenuItem, Divider } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useRole } from '../../context/RoleContext';
import { useTheme } from '../../context/ThemeContext';

const TopNavbar = ({ onMenuClick }) => {
  const { role, setRole } = useRole();
  const { darkMode, toggleTheme } = useTheme();
  const navigate = useNavigate();
  
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  
  const [notifAnchorEl, setNotifAnchorEl] = useState(null);
  const notifOpen = Boolean(notifAnchorEl);
  
  const [searchStr, setSearchStr] = useState('');

  const handleClick = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  const handleNotifClick = (event) => setNotifAnchorEl(event.currentTarget);
  const handleNotifClose = () => setNotifAnchorEl(null);

  const handleGlobalSearch = (e) => {
    e.preventDefault();
    if(searchStr.trim() !== '') {
       navigate(`/transactions?search=${encodeURIComponent(searchStr)}`);
    } else {
       navigate(`/transactions`);
    }
  };

  return (
    <header className="h-20 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-4 lg:px-8 static lg:sticky top-0 z-40 transition-colors">
      
      {/* Left section: Mobile Menu & Search */}
      <div className="flex items-center gap-4 flex-1">
        <IconButton 
          edge="start" 
          color="inherit" 
          aria-label="menu" 
          onClick={onMenuClick}
          className="lg:!hidden text-slate-600 dark:text-slate-300"
        >
          <Menu size={24} />
        </IconButton>

        <form onSubmit={handleGlobalSearch} className="hidden md:flex items-center relative w-full max-w-sm">
          <Search className="absolute left-3 text-slate-400 dark:text-slate-500" size={18} />
          <input 
            type="text" 
            placeholder="Global search transactions..." 
            value={searchStr}
            onChange={(e) => setSearchStr(e.target.value)}
            className="w-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 pl-10 pr-4 py-2.5 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all border border-transparent focus:border-indigo-500"
          />
        </form>
      </div>

      {/* Right section: Actions & Profile */}
      <div className="flex items-center gap-2 sm:gap-4">
        
        {/* Theme Toggle */}
        <button 
           onClick={toggleTheme}
           className="w-10 h-10 flex items-center justify-center rounded-xl text-amber-500 bg-amber-50 dark:bg-slate-800 dark:text-indigo-400 hover:bg-amber-100 dark:hover:bg-slate-700 transition-colors"
           aria-label="Toggle Theme"
        >
          {darkMode ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path></svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path></svg>
          )}
        </button>

        {/* Notifications */}
        <IconButton 
           onClick={handleNotifClick}
           sx={{ color: 'var(--mui-palette-text-secondary)', bgcolor: 'var(--mui-palette-action-hover)', borderRadius: '12px' }}
         >
          <Badge color="error" variant="dot">
            <Bell size={20} />
          </Badge>
        </IconButton>

        <MuiMenu
          anchorEl={notifAnchorEl}
          open={notifOpen}
          onClose={handleNotifClose}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          PaperProps={{
            sx: { mt: 1.5, minWidth: 280, maxWidth: 320, borderRadius: '16px', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)' }
          }}
        >
          <div className="px-4 py-3">
             <p className="text-sm font-bold text-slate-800 dark:text-slate-100">Notifications</p>
          </div>
          <Divider />
          <MenuItem onClick={handleNotifClose} sx={{ py: 2, px: 3, display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
            <p className="text-xs font-semibold text-slate-800 dark:text-slate-100 mb-1">System Upgrade Complete</p>
            <p className="text-xs text-slate-500 whitespace-normal">Investments logical engines correctly synchronized processing native assets smoothly.</p>
          </MenuItem>
          <MenuItem onClick={handleNotifClose} sx={{ py: 2, px: 3, display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
            <p className="text-xs font-semibold text-amber-500 mb-1">Budget Tracker Alert</p>
            <p className="text-xs text-slate-500 whitespace-normal">You are rapidly approaching nominal limits processing your tracking distributions.</p>
          </MenuItem>
        </MuiMenu>

        <div className="h-8 w-px bg-slate-200 dark:bg-slate-700 hidden sm:block mx-1 transition-colors"></div>

        {/* Role & Profile Dropdown */}
        <div 
          className="flex items-center gap-3 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 p-1.5 pr-3 rounded-xl transition-colors border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
          onClick={handleClick}
        >
          <Avatar 
            sx={{ width: 36, height: 36, bgcolor: role === 'admin' ? '#6366f1' : '#14b8a6', fontWeight: 600, fontSize: '0.9rem' }}
          >
             {role === 'admin' ? 'AD' : 'VW'}
          </Avatar>
          <div className="hidden sm:flex flex-col">
            <span className="text-sm font-bold text-slate-800 dark:text-slate-100">{role === 'admin' ? 'Admin User' : 'Guest Viewer'}</span>
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 capitalize">{role} Account</span>
          </div>
        </div>

        <MuiMenu
          anchorEl={anchorEl}
          open={open}
          onClose={handleClose}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          PaperProps={{
            sx: { mt: 1.5, minWidth: 200, borderRadius: '16px', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)' }
          }}
        >
          <div className="px-4 py-2 mb-1">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Switch Role</p>
            <div className="flex bg-slate-100 p-1 rounded-lg">
               <button 
                  onClick={() => { setRole('viewer'); handleClose(); }}
                  className={`flex-1 text-xs font-bold py-1.5 rounded-md transition-colors ${role === 'viewer' ? 'bg-white shadow-sm text-slate-800' : 'text-slate-500 hover:text-slate-700'}`}
               >
                  Viewer
               </button>
               <button 
                  onClick={() => { setRole('admin'); handleClose(); }}
                  className={`flex-1 text-xs font-bold py-1.5 rounded-md transition-colors ${role === 'admin' ? 'bg-white shadow-sm text-slate-800' : 'text-slate-500 hover:text-slate-700'}`}
               >
                  Admin
               </button>
            </div>
          </div>
          <Divider />
          <MenuItem onClick={handleClose} sx={{ py: 1.5, px: 3, fontWeight: 500, fontSize: '0.9rem' }}>Settings</MenuItem>
          <MenuItem onClick={handleClose} sx={{ py: 1.5, px: 3, fontWeight: 500, fontSize: '0.9rem', color: '#f43f5e' }}>Logout</MenuItem>
        </MuiMenu>
      </div>
    </header>
  );
};

export default TopNavbar;
