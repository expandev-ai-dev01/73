import React from 'react';
import { Outlet, Link } from 'react-router-dom';

const RootLayout = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="text-lg font-semibold">
            Transporte Escolar
          </Link>
          <nav>
            <Link to="/" className="text-sm text-gray-600 hover:text-gray-900">
              Início
            </Link>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-4">
        <Outlet />
      </main>

      <footer className="mt-12 text-center text-sm text-gray-500 p-6">
        © {new Date().getFullYear()} Sistema de Gerenciamento de Transporte Escolar
      </footer>
    </div>
  );
};

export default RootLayout;
