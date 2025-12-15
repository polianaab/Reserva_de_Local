import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register as registerService } from '../services/authService';

export default function Register(){
  const nav = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleCreate() {
    if (!name || !email || !password || !confirm) {
      setError('Preencha todos os campos obrigatórios');
      return;
    }
    
    if (password !== confirm) {
      setError('As senhas não coincidem');
      return;
    }

    if (password.length < 6) {
      setError('A senha deve ter pelo menos 6 caracteres');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await registerService({ name, email, password });
      alert('Conta criada com sucesso!');
      nav('/home');
    } catch (err) {
      console.error('Erro ao registrar:', err);
      setError(err.response?.data?.error || 'Erro ao criar conta. Este email pode já estar cadastrado.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-cajuhubBrown via-gray-800 to-gray-900 px-4 py-8">
      <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-2xl w-full max-w-md animate-fadeIn">
        {/* Logo/Título */}
        <div className="text-center mb-6">
          <div className="bg-green-600 text-white w-16 h-16 rounded-2xl flex items-center justify-center text-3xl font-bold mb-3 shadow-lg">
            C
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-cajuhubBrown">Criar Conta</h1>
          <p className="text-sm text-gray-600 mt-1">Junte-se ao CajuHub Loc</p>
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
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Nome Completo *</label>
            <input 
              className="border-2 border-gray-300 p-3 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent transition-all" 
              placeholder="Seu nome completo" 
              value={name} 
              onChange={e => setName(e.target.value)}
              disabled={loading}
            />
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email *</label>
            <input 
              className="border-2 border-gray-300 p-3 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent transition-all" 
              placeholder="seu@email.com" 
              type="email"
              value={email} 
              onChange={e => setEmail(e.target.value)}
              disabled={loading}
            />
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Senha *</label>
            <input 
              className="border-2 border-gray-300 p-3 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent transition-all" 
              placeholder="Mínimo 6 caracteres" 
              type="password" 
              value={password} 
              onChange={e => setPassword(e.target.value)}
              disabled={loading}
            />
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Confirmar Senha *</label>
            <input 
              className="border-2 border-gray-300 p-3 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent transition-all" 
              placeholder="Repita sua senha" 
              type="password" 
              value={confirm} 
              onChange={e => setConfirm(e.target.value)}
              disabled={loading}
            />
          </div>
        </div>
        
        <button 
          onClick={handleCreate} 
          className="mt-6 bg-green-600 text-white w-full py-3 rounded-lg font-semibold text-base hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
          disabled={loading}
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Criando conta...
            </span>
          ) : 'Criar Conta'}
        </button>
        
        <p className="mt-6 text-sm text-center text-gray-600">
          Já tem conta? <Link to="/" className="text-cajuhubOrange font-semibold hover:text-cajuhubOrangeDark hover:underline">Entrar</Link>
        </p>
      </div>
    </div>
  );
}
