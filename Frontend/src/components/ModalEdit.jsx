import React, { useEffect, useState } from 'react';
export default function ModalEdit({show, reservation, onClose, onSave, onCancel}) {
  const [local, setLocal] = useState(null);
  useEffect(()=>{ if(show && reservation){ setLocal({...reservation}); } else setLocal(null); }, [show, reservation]);
  if(!show || !local) return null;
  function handleSave(){ onSave(local); }
  function handleCancel(){ if(window.confirm('Deseja cancelar essa reserva?')) onCancel(local.id); }
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 px-4" onClick={(e)=>{ if(e.target===e.currentTarget) onClose(); }}>
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl p-6 sm:p-8 animate-fadeIn">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl sm:text-2xl font-bold text-cajuhubBrown flex items-center gap-2">
            <svg className="w-6 h-6 text-cajuhubOrange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            Editar Reserva
          </h3>
          <button 
            onClick={onClose} 
            className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-all"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Nome da reunião</label>
            <input 
              className="p-2.5 border-2 border-gray-300 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-cajuhubOrange focus:border-transparent transition-all" 
              value={local.eventName || ''} 
              onChange={(e)=>setLocal({...local, eventName: e.target.value})} 
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Data</label>
            <input 
              type="date" 
              className="p-2.5 border-2 border-gray-300 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-cajuhubOrange focus:border-transparent transition-all" 
              value={local.date} 
              onChange={(e)=>setLocal({...local, date: e.target.value})} 
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Início</label>
            <input 
              type="time" 
              className="p-2.5 border-2 border-gray-300 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-cajuhubOrange focus:border-transparent transition-all" 
              value={local.start} 
              onChange={(e)=>setLocal({...local, start: e.target.value})} 
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Fim</label>
            <input 
              type="time" 
              className="p-2.5 border-2 border-gray-300 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-cajuhubOrange focus:border-transparent transition-all" 
              value={local.end} 
              onChange={(e)=>setLocal({...local, end: e.target.value})} 
            />
          </div>
        </div>
        
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Participantes (separados por vírgula)</label>
          <input 
            className="p-2.5 w-full border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cajuhubOrange focus:border-transparent transition-all" 
            value={(local.participants||[]).join(', ')} 
            onChange={(e)=>setLocal({...local, participants: e.target.value.split(',').map(s=>s.trim()).filter(Boolean)})} 
            placeholder="email1@ex.com, email2@ex.com"
          />
        </div>
        
        <div className="flex flex-col-reverse sm:flex-row justify-between gap-3">
          <button 
            onClick={handleCancel} 
            className="px-5 py-2.5 border-2 border-red-600 text-red-600 rounded-lg font-medium hover:bg-red-50 transition-all"
          >
            Cancelar Reserva
          </button>
          <div className="flex flex-col-reverse sm:flex-row gap-3">
            <button 
              onClick={onClose} 
              className="px-5 py-2.5 border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-all"
            >
              Fechar
            </button>
            <button 
              onClick={handleSave} 
              className="px-5 py-2.5 bg-cajuhubOrange text-white rounded-lg font-semibold hover:bg-cajuhubOrangeDark shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
            >
              Confirmar Alterações
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
