import React from "react";
import { NavLink } from "react-router-dom";


const Header = () => {
  return (
    <header className="bg-black bg-opacity-75 text-white py-4 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">Saffron Kitchen</h1>
        <nav className="space-x-6">
          <NavLink to="/" className={({ isActive }) => isActive ? "text-yellow-400" : ""}>Home</NavLink>
          <NavLink to="/favorites" className={({ isActive }) => isActive ? "text-yellow-400" : ""}>Favorites</NavLink>
          <NavLink to="/about" className={({ isActive }) => isActive ? "text-yellow-400" : ""}>About</NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Header;
