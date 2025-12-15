import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Sidebar() {
  const location = useLocation();

  // função para verificar se a rota está ativa
  const isActive = (path) => location.pathname === path;

  return (
    <aside className="w-full lg:w-64 lg:fixed lg:left-0 lg:top-0 bg-gray-900 text-white h-auto lg:h-screen p-4 sm:p-6 shadow-xl flex flex-col lg:overflow-y-auto">
      
      {/* LOGO / TÍTULO */}
      <div className="mb-6 lg:mb-10 flex items-center gap-3">
        <div className="w-10 h-10 bg-cajuhubOrange rounded-xl flex items-center justify-center text-black font-bold text-lg shadow-lg">
          C
        </div>
        <h2 className="text-xl sm:text-2xl font-bold tracking-wide">CajuHub Admin</h2>
      </div>

      {/* MENU */}
      <nav className="flex flex-col gap-2 sm:gap-3 flex-grow">

        <Link
          to="/admin"
          className={`px-4 py-2.5 rounded-lg transition-all font-medium ${
            isActive("/admin")
              ? "bg-cajuhubOrange text-black font-bold shadow-md"
              : "hover:bg-gray-700 hover:shadow-sm"
          }`}
        >
          <div className="flex items-center gap-3">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            <span>Home</span>
          </div>
        </Link>

        <Link
          to="/admin/schedule"
          className={`px-4 py-2.5 rounded-lg transition-all font-medium ${
            isActive("/admin/schedule")
              ? "bg-cajuhubOrange text-black font-bold shadow-md"
              : "hover:bg-gray-700 hover:shadow-sm"
          }`}
        >
          <div className="flex items-center gap-3">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span>Agenda</span>
          </div>
        </Link>

        <Link
          to="/admin/spaces"
          className={`px-4 py-2.5 rounded-lg transition-all font-medium ${
            isActive("/admin/spaces")
              ? "bg-cajuhubOrange text-black font-bold shadow-md"
              : "hover:bg-gray-700 hover:shadow-sm"
          }`}
        >
          <div className="flex items-center gap-3">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
            <span>Espaços</span>
          </div>
        </Link>

        <Link
          to="/admin/users"
          className={`px-4 py-2.5 rounded-lg transition-all font-medium ${
            isActive("/admin/users")
              ? "bg-cajuhubOrange text-black font-bold shadow-md"
              : "hover:bg-gray-700 hover:shadow-sm"
          }`}
        >
          <div className="flex items-center gap-3">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            <span>Usuários</span>
          </div>
        </Link>
      </nav>

      {/* DIVISOR */}
      <div className="border-t border-gray-700 my-4"></div>

      {/* SAIR */}
      <Link
        to="/"
        className="text-red-400 hover:text-red-300 hover:bg-red-800/30 px-4 py-2.5 rounded-lg transition-all font-medium"
      >
        <div className="flex items-center gap-3">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          <span>Sair</span>
        </div>
      </Link>
    </aside>
  );
}
