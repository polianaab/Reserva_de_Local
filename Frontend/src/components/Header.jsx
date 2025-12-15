import React from 'react';
import logo from '../assets/logo.jpg';
export default function Header({title, user, onLogout}){
  return (
    <header className="bg-cajuhubBrown text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
          {/* Logo e Título */}
          <div className="flex items-center gap-3 sm:gap-4">
            <img src={logo} alt="logo" className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg shadow-md" />
            <div>
              <div className="text-base sm:text-lg font-bold">{title}</div>
              <div className="text-xs sm:text-sm text-gray-200 hidden sm:block">
                Bem-vindo ao CajuHub-Loc, encontre o espaço ideal para a sua reunião
              </div>
            </div>
          </div>
          
          {/* Usuário e Sair */}
          <div className="flex items-center gap-3 sm:gap-4 w-full sm:w-auto justify-between sm:justify-end">
            <div className="text-xs sm:text-sm text-gray-100">
              Olá, <span className="font-semibold">{user?.name}</span>
            </div>
            <button 
              onClick={onLogout} 
              className="bg-white text-cajuhubBrown px-4 py-1.5 sm:py-2 rounded-lg font-medium text-sm hover:bg-gray-100 hover:shadow-md transition-all"
            >
              Sair
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
