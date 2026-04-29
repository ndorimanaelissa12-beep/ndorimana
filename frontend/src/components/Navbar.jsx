import React from 'react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();

  const getRoleColor = (role) => {
    switch(role) {
      case 'admin': return 'bg-red-500';
      case 'mechanic': return 'bg-cyan-500';
      case 'customer': return 'bg-purple-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <nav className="flex justify-between items-center bg-white p-4 shadow-md mb-5">
      <div className="flex items-center">
        <h2 className="text-xl font-bold text-gray-800">🔧 Garage Management</h2>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-gray-800">{user?.name}</span>
          <span className={`${getRoleColor(user?.role)} text-white px-3 py-1 rounded-full text-xs font-semibold`}>
            {user?.role.charAt(0).toUpperCase() + user?.role.slice(1)}
          </span>
        </div>
        <button className="btn-logout" onClick={logout}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
