import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Database, Wand2, CalendarDays, LogOut } from 'lucide-react';

const Sidebar = ({ onLogout }) => {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <CalendarDays size={28} color="var(--primary-color)" />
        ChronoWeave
      </div>
      
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
        <NavLink to="/" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <LayoutDashboard size={20} />
          Dashboard
        </NavLink>
        <NavLink to="/data" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <Database size={20} />
          Data Center
        </NavLink>
        <NavLink to="/generate" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <Wand2 size={20} />
          Generator
        </NavLink>
        <NavLink to="/timetables" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <CalendarDays size={20} />
          Timetables
        </NavLink>
      </nav>

      <div style={{ padding: '0 12px', marginTop: 'auto' }}>
        <button 
          onClick={onLogout} 
          className="nav-item" 
          style={{ width: '100%', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', color: 'var(--text-secondary)' }}
        >
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
