import React, { useEffect, useState } from 'react';
export default function ModalConfirm({show, reservation, onClose, onConfirm}){
  const [emails, setEmails] = useState('');
  useEffect(()=>{ if(show){ setEmails((reservation?.participants||[]).join(', ')); } }, [show, reservation]);
  if(!show || !reservation) return null;
  function handleConfirm(){
    const parsed = emails.split(',').map(s=>s.trim()).filter(Boolean);
    
    // Extrai apenas os campos que a API espera
    const bookingData = {
      userId: reservation.userId,
      venueId: reservation.venueId,
      eventName: reservation.eventName,
      description: reservation.description || '',
      date: reservation.date, // Já está em formato ISO
      startTime: reservation.startTime, // Já está em formato ISO
      endTime: reservation.endTime, // Já está em formato ISO
      participants: parsed
    };
    
    console.log('✅ ModalConfirm enviando:', bookingData);
    onConfirm(bookingData);
  }
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 px-4" onClick={(e)=>{ if(e.target===e.currentTarget) onClose(); }}>
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl p-6 sm:p-8 animate-fadeIn">
        <div className="flex justify-between items-start mb-6">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <svg className="w-6 h-6 text-cajuhubOrange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <h3 className="text-xl sm:text-2xl font-bold text-cajuhubBrown">{reservation.eventName}</h3>
            </div>
            <div className="text-sm sm:text-base text-gray-600 font-medium">{reservation.spaceName}</div>
            <div className="text-xs sm:text-sm text-gray-500 mt-1">{reservation.spaceShort}</div>
          </div>
          <button 
            onClick={onClose} 
            className="ml-4 w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-all"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="bg-gray-50 rounded-xl p-4 sm:p-5 mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="font-semibold">Data e Horário</span>
              </div>
              <div className="font-medium text-gray-900">{reservation.displayDate || reservation.date}</div>
              <div className="text-sm text-gray-600">{reservation.displayStart || reservation.start} – {reservation.displayEnd || reservation.end}</div>
            </div>
            <div>
              <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                <span className="font-semibold">Recursos</span>
              </div>
              <div className="font-medium text-gray-900">{reservation.spaceShort}</div>
            </div>
          </div>
        </div>
        
        <div className="mb-6">
          <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            E-mails dos participantes
          </label>
          <input 
            className="w-full border-2 border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-cajuhubOrange focus:border-transparent transition-all" 
            value={emails} 
            onChange={(e)=>setEmails(e.target.value)} 
            placeholder="ex: joao@ex.com, maria@ex.com"
          />
          <p className="text-xs text-gray-500 mt-2">Separe múltiplos emails por vírgula</p>
        </div>
        
        <div className="flex flex-col-reverse sm:flex-row justify-end gap-3">
          <button 
            onClick={onClose} 
            className="px-6 py-2.5 border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-all"
          >
            Cancelar
          </button>
          <button 
            onClick={handleConfirm} 
            className="px-6 py-2.5 bg-cajuhubOrange text-white rounded-lg font-semibold hover:bg-cajuhubOrangeDark shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
          >
            Confirmar Reserva
          </button>
        </div>
      </div>
    </div>
  );
}
