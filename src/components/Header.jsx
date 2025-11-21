import { Link, NavLink } from 'react-router-dom';
import React from 'react';

const Header = () => {
  const activeClass = ({ isActive }) =>
    isActive
      ? 'text-indigo-600 border-b-2 border-indigo-600 font-bold'
      : 'text-gray-600 hover:text-indigo-600';

  return (
    <header className="bg-white shadow-md sticky top-0 z-10">
      <div className="container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        {/* Logo/App Name */}
        <Link to="/" className="text-2xl font-extrabold text-gray-900 flex items-center">
          <svg className="w-8 h-8 mr-2 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 17a2 2 0 012-2h14a2 2 0 012 2v2a2 2 0 01-2 2H5a2 2 0 01-2-2v-2zM3 7a2 2 0 012-2h14a2 2 0 012 2v2a2 2 0 01-2 2H5a2 2 0 01-2-2V7zM7 7h.01M17 7h.01"></path></svg>
          CarManager
        </Link>

        {/* Navigatsiya */}
        <nav>
          <ul className="flex space-x-6 text-lg">
            <li>
              <NavLink to="/" className={activeClass}>
                Bosh Sahifa
              </NavLink>
            </li>
            <li>
              <NavLink to="/cars" className={activeClass}>
                Avtomobillar
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;