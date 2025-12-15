import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Login(){
  const nav = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleLogin() {
    if (!email || !password) {
      setError('Preencha email e senha');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const user = await login(email, password);
      
      // Redireciona baseado no papel do usuário
      if (user.isAdmin) {
        nav('/admin');
      } else {
        nav('/home');
      }
    } catch (err) {
      console.error('Erro no login:', err);
      setError(err.response?.data?.error || 'Erro ao fazer login. Verifique suas credenciais.');
    } finally {
      setLoading(false);
    }
  }

  function handleKeyPress(e) {
    if (e.key === 'Enter') {
      handleLogin();
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-cajuhubBrown via-gray-800 to-gray-900 px-4">
      <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-2xl w-full max-w-md animate-fadeIn">
        {/* Logo/Título */}
        <div className="text-center mb-6 sm:mb-8">
          <div className="bg-cajuhubOrange text-white w-16 h-16 rounded-2xl flex items-center justify-center text-3xl font-bold mb-3 shadow-lg">
            C
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-cajuhubBrown">CajuHub Loc</h1>
          <p className="text-sm text-gray-600 mt-1">Faça login para continuar</p>
        </div>
        
        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 text-red-700 px-4 py-3 rounded-lg mb-4 flex items-start gap-2 animate-fadeIn">
            <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            <span className="text-sm">{error}</span>
          </div>
        )}

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email</label>
            <input 
              className="border-2 border-gray-300 p-3 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-cajuhubOrange focus:border-transparent transition-all" 
              placeholder="seu@email.com" 
              type="email"
              value={email} 
              onChange={e => setEmail(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={loading}
            />
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Senha</label>
            <input 
              className="border-2 border-gray-300 p-3 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-cajuhubOrange focus:border-transparent transition-all" 
              placeholder="••••••••" 
              type="password" 
              value={password} 
              onChange={e => setPassword(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={loading}
            />
          </div>
        </div>
        
        <button 
          onClick={handleLogin} 
          className="mt-6 bg-cajuhubOrange text-white w-full py-3 rounded-lg font-semibold text-base hover:bg-cajuhubOrangeDark disabled:bg-gray-400 disabled:cursor-not-allowed shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
          disabled={loading}
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Entrando...
            </span>
          ) : 'Entrar'}
        </button>
        
        <p className="mt-6 text-sm text-center text-gray-600">
          Não tem conta? <Link to="/register" className="text-cajuhubOrange font-semibold hover:text-cajuhubOrangeDark hover:underline">Criar conta</Link>
        </p>

        <div className="mt-6 pt-6 border-t border-gray-200">
          <p className="text-xs font-semibold text-gray-700 mb-2">⚡ Usuários demo:</p>
          <div className="space-y-1.5 text-xs text-gray-600 bg-gray-50 rounded-lg p-3">
            <p><span className="font-semibold text-cajuhubOrange">Admin:</span> admin@eventbooking.com / Admin@123456</p>
            <p><span className="font-semibold text-cajuhubOrange">User:</span> user@eventbooking.com / User@123456</p>
          </div>
        </div>
      </div>
    </div>
  );
}
