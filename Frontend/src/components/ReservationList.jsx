import React from 'react';

export default function ReservationList({ reservations = [], users = [], onEdit, onCancel }) {
  if (!reservations || reservations.length === 0) {
    return (
      <div className="p-6 bg-yellow-50 border-l-4 border-yellow-400 rounded-lg text-gray-700 shadow-sm">
        <div className="flex items-center gap-3">
          <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="font-medium">Nenhuma reserva encontrada.</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3 sm:space-y-4">
      {reservations.map((r) => {
        const user = users?.find(u => u.id === r.userId);

        return (
          <div 
            key={r.id} 
            className="p-4 sm:p-5 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-all animate-fadeIn"
          >
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
              <div className="flex-1">
                <div className="flex items-start gap-2 mb-2">
                  <svg className="w-5 h-5 text-cajuhubOrange mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <div>
                    <div className="font-bold text-cajuhubBrown text-base sm:text-lg">
                      {r.eventName}
                    </div>
                    <div className="text-sm text-gray-600 font-medium">
                      {r.spaceName}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm mt-3">
                  <div className="flex items-center gap-1.5 text-gray-700">
                    <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span>{r.date}</span>
                  </div>
                  
                  <div className="flex items-center gap-1.5 text-gray-700">
                    <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>{r.start} às {r.end}</span>
                  </div>

                  <div className="flex items-center gap-1.5 text-gray-700">
                    <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <span>{r.participants?.length || 0} participantes</span>
                  </div>
                </div>

                {user && (
                  <div className="mt-3 text-xs sm:text-sm text-gray-600 bg-gray-50 rounded-lg p-2">
                    <div className="font-medium text-gray-700">Reservado por:</div>
                    <div className="flex items-center gap-1.5 mt-1">
                      <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      <span>{user.name}</span>
                      {user.email && <span className="text-gray-500">({user.email})</span>}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex sm:flex-col gap-2 justify-end">
                <button 
                  onClick={() => onEdit(r)} 
                  className="flex-1 sm:flex-none px-4 py-2 border-2 border-cajuhubOrange text-cajuhubOrange rounded-lg text-sm font-medium hover:bg-cajuhubOrange hover:text-white transition-all"
                >
                  Editar
                </button>
                <button 
                  onClick={() => onCancel(r)} 
                  className="flex-1 sm:flex-none px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-all shadow-sm hover:shadow-md"
                >
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
