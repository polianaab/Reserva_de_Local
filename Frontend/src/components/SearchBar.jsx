import React from 'react';

export default function SearchBar({search, setSearch, spaces, onReserve}) {
  return (
    <div className="bg-white shadow-lg rounded-xl p-4 sm:p-6 animate-fadeIn">
      <h2 className="text-lg sm:text-xl font-bold text-cajuhubBrown mb-4 sm:mb-6">Nova Reserva</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 sm:gap-4"> 
        {/* LOCAL */}
        <div className="sm:col-span-1 lg:col-span-2">
          <label className="block text-xs font-semibold text-gray-700 mb-1.5">Local</label>
          <input
            readOnly
            value={search.location}
            className="p-2.5 w-full rounded-lg border border-gray-300 bg-gray-50 text-sm focus:outline-none"
          />
        </div>

        {/* NOME DA REUNIÃO */}
        <div className="sm:col-span-2 lg:col-span-3">
          <label className="block text-xs font-semibold text-gray-700 mb-1.5">Nome da Reunião *</label>
          <input
            value={search.eventName}
            onChange={(e) => setSearch({ ...search, eventName: e.target.value })}
            className="p-2.5 w-full rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-cajuhubOrange focus:border-transparent"
            placeholder="Ex: Kickoff Q1"
          />
        </div>

        {/* DIA */}
        <div className="sm:col-span-1 lg:col-span-2">
          <label className="block text-xs font-semibold text-gray-700 mb-1.5">Dia *</label>
          <input
            type="date"
            value={search.date}
            onChange={(e) => setSearch({ ...search, date: e.target.value })}
            className="p-2.5 w-full rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-cajuhubOrange focus:border-transparent"
          />
        </div>

        {/* INÍCIO / FIM */}
        <div className="sm:col-span-2 lg:col-span-3">
          <label className="block text-xs font-semibold text-gray-700 mb-1.5">Horário *</label>
          <div className="flex gap-2">
            <input
              type="time"
              value={search.start}
              onChange={(e) => setSearch({ ...search, start: e.target.value })}
              className="p-2.5 w-full rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-cajuhubOrange focus:border-transparent"
              placeholder="Início"
            />
            <span className="flex items-center text-gray-400">até</span>
            <input
              type="time"
              value={search.end}
              onChange={(e) => setSearch({ ...search, end: e.target.value })}
              className="p-2.5 w-full rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-cajuhubOrange focus:border-transparent"
              placeholder="Fim"
            />
          </div>
        </div>

        {/* SALA */}
        <div className="sm:col-span-2 lg:col-span-2">
          <label className="block text-xs font-semibold text-gray-700 mb-1.5">Sala *</label>
          <select
            value={search.spaceId}
            onChange={(e) => setSearch({ ...search, spaceId: e.target.value })}
            className="p-2.5 w-full rounded-lg border border-gray-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-cajuhubOrange focus:border-transparent hover:border-gray-400"
          >
            <option value="">Selecione</option>
            {spaces.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} ({s.capacity}p)
              </option>
            ))}
          </select>
        </div>

        {/* BOTÃO RESERVAR */}
        <div className="sm:col-span-2 lg:col-span-12 flex justify-center sm:justify-end">
          <button
            onClick={onReserve}
            className="w-full sm:w-auto bg-cajuhubOrange hover:bg-cajuhubOrangeDark text-white font-semibold px-8 sm:px-12 py-3 rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
          >
            Reservar Agora
          </button>
        </div>




      </div>
    </div>
  );
}
