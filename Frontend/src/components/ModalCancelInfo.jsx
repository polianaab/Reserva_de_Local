import React from 'react';

export default function ModalCancelInfo({ show, info, onClose }) {
  if (!show || !info) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 px-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl p-6 sm:p-8 animate-fadeIn">

        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
              Reserva Cancelada
            </h3>
          </div>
          <button 
            onClick={onClose} 
            className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-all"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <p className="text-gray-700 mb-4">
          O administrador cancelou a sua reserva:
        </p>

        <div className="bg-orange-50 border-l-4 border-orange-400 rounded-lg p-4 mb-4">
          <div className="font-bold text-gray-900 text-lg mb-1">
            {info.spaceName} • {info.eventName}
          </div>
          <div className="text-gray-600 text-sm">
            {info.date} • {info.start} – {info.end}
          </div>
        </div>

        {info.cancelReason && (
          <div className="bg-gray-50 border border-gray-200 p-4 rounded-xl text-gray-700 text-sm mb-6">
            <div className="flex items-start gap-2">
              <svg className="w-5 h-5 text-gray-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
              </svg>
              <div>
                <span className="font-semibold text-gray-900">Motivo informado:</span><br />
                <span className="text-gray-700">{info.cancelReason}</span>
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-cajuhubOrange text-white rounded-lg font-semibold hover:bg-cajuhubOrangeDark shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
          >
            Entendido
          </button>
        </div>

      </div>
    </div>
  );
}
