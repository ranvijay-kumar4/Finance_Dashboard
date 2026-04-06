import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Receipt, LineChart, Wallet, X, Briefcase } from 'lucide-react';
import { IconButton } from '@mui/material';

const Sidebar = ({ mobileOpen, setMobileOpen }) => {
  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'Transactions', path: '/transactions', icon: <Receipt size={20} /> },
    { name: 'Investments', path: '/investments', icon: <Briefcase size={20} /> },
    { name: 'Insights', path: '/insights', icon: <LineChart size={20} /> },
  ];

  const sidebarClasses = `
    fixed md:static inset-y-0 left-0 z-50 w-64
    bg-slate-900 border-r border-slate-800 dark:bg-slate-950 dark:border-slate-800/50 
    text-slate-300 min-h-screen flex flex-col transition-transform duration-300 shadow-2xl md:shadow-xl
    ${mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
  `;

  return (
    <>
      {mobileOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 md:hidden" 
          onClick={() => setMobileOpen(false)} 
        />
      )}
      <div className={sidebarClasses}>
        <div className="h-20 flex items-center justify-between px-6 border-b border-slate-800 dark:border-white/5">
          <div className="flex items-center gap-2 text-white font-bold text-xl tracking-wide">
            <div className="bg-indigo-500 p-1.5 rounded-lg shadow-lg shadow-indigo-500/20">
              <Wallet size={20} className="text-white" />
            </div>
            Finance Tracker
          </div>
          <button onClick={() => setMobileOpen(false)} className="md:hidden text-slate-400 hover:text-white transition-colors p-1">
            <X size={24} />
          </button>
        </div>
        
        <nav className="flex-1 py-8 px-4 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                  isActive 
                    ? 'bg-indigo-500/15 text-indigo-400 font-medium shadow-sm ring-1 ring-indigo-500/20' 
                    : 'hover:bg-slate-800/50 dark:hover:bg-white/5 hover:text-slate-100'
                }`
              }
            >
              <div className={`transition-transform duration-200 group-hover:scale-110`}>
                {item.icon}
              </div>
              {item.name}
            </NavLink>
          ))}
        </nav>
        
        <div className="p-4 mb-4">
          <div className="p-4 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-slate-700/50 dark:border-white/10 rounded-2xl relative overflow-hidden">
            <div className="absolute -right-4 -top-4 w-16 h-16 bg-indigo-500/20 rounded-full blur-xl"></div>
            <p className="text-xs text-slate-400 mb-1 font-medium">Total Balance</p>
            <p className="text-2xl font-bold text-white tracking-tight">₹24,532.00</p>
            <div className="mt-3 text-xs text-emerald-400 flex items-center gap-1 font-medium">
              <span className="bg-emerald-400/10 px-1.5 py-0.5 rounded">+2.4%</span> this month
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
