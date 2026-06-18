import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Clock, BarChart3 } from 'lucide-react';

const Navbar = () => {
  
  const linkStyle = ({ isActive }) => 
    `flex items-center gap-2 px-4 py-2 rounded-md font-medium transition-colors ${
      isActive 
        ? 'bg-[#1B4332] text-white' 
        : 'text-[#6b6375] hover:text-[#08060d]' 
    }`;

  return (
    <nav className="w-full bg-white border-b border-[#e5e4e7] px-6 py-4 flex items-center justify-between sticky top-0 z-50">
      
      <div className="text-2xl font-bold text-[#1B4332] tracking-tight">
        KeenKeeper
      </div>

     
      <div className="flex items-center gap-2">
        
        <NavLink to="/" className={linkStyle}>
          <Home size={18} />
          <span>Home</span>
        </NavLink>

        
        <NavLink to="/timeline" className={linkStyle}>
          <Clock size={18} />
          <span>Timeline</span>
        </NavLink>

        
        <NavLink to="/stats" className={linkStyle}>
          <BarChart3 size={18} />
          <span>Stats</span>
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;