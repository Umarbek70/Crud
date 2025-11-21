import { Outlet } from 'react-router-dom';
import React from 'react';
import Header from './Header';

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      
      {/* Asosiy Kontent - max-w-6xl mx-auto p-4 global container */}
      <main className="flex-grow container max-w-6xl mx-auto p-4 sm:p-6 lg:p-8">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white p-4 mt-8">
        <div className="container max-w-6xl mx-auto text-center text-sm">
          &copy; {new Date().getFullYear()} Cars Management App. Powered by React, RTK Query & Tailwind.
        </div>
      </footer>
    </div>
  );
};

export default Layout;