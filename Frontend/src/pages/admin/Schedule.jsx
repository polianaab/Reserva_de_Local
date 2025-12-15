import React, { useEffect, useState } from 'react';
import { getAllBookings } from '../../services/bookingService';
import { getAllVenues } from '../../services/venueService';
import { getAllUsers } from '../../services/userService';

export default function Schedule() {
  const [reservations, setReservations] = useState([]);
  const [venues, setVenues] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState({
    venue: '',
    status: '',
    dateFrom: '',
    dateTo: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      setLoading(true);
      const [bookingsData, venuesData, usersData] = await Promise.all([
        getAllBookings(),
        getAllVenues(),
        getAllUsers()
      ]);

      // Transforma os dados
      const transformedBookings = bookingsData.map(booking => {
        const venue = venuesData.find(v => v.id === booking.venueId);
        const user = usersData.find(u => u.id === booking.userId);
        const bookingDate = new Date(booking.date);
        const startTime = new Date(booking.startTime);
        const endTime = new Date(booking.endTime);

        return {
          ...booking,
          spaceName: venue?.name || 'Espaço não encontrado',
          userName: user?.name || 'Usuário não encontrado',
          userEmail: user?.email || '',
          date: bookingDate.toLocaleDateString('pt-BR'),
          dateISO: booking.date,
          start: startTime.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
          end: endTime.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
        };
      });

      // Ordena por data (mais recente primeiro)
      transformedBookings.sort((a, b) => new Date(b.dateISO) - new Date(a.dateISO));

      setReservations(transformedBookings);
      setVenues(venuesData);
      setUsers(usersData);
    } catch (error) {
      console.error('Erro ao carregar agenda:', error);
      alert('Erro ao carregar agenda. Tente novamente.');
    } finally {
      setLoading(false);
    }
  }

  // Filtra reservas
  const filteredReservations = reservations.filter(r => {
    if (filter.venue && r.venueId !== filter.venue) return false;
    if (filter.status && r.status !== filter.status) return false;
    
    if (filter.dateFrom) {
      const rDate = new Date(r.dateISO);
      const fromDate = new Date(filter.dateFrom);
      if (rDate < fromDate) return false;
    }
    
    if (filter.dateTo) {
      const rDate = new Date(r.dateISO);
      const toDate = new Date(filter.dateTo);
      if (rDate > toDate) return false;
    }
    
    return true;
  });

  // Estatísticas
  const stats = {
    total: reservations.length,
    confirmed: reservations.filter(r => r.status === 'confirmed').length,
    pending: reservations.filter(r => r.status === 'pending').length,
    cancelled: reservations.filter(r => r.status === 'cancelled').length
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-cajuhubOrange border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Cabeçalho */}
      <div>
        <h2 className="text-2xl font-bold text-cajuhubBrown mb-2">Agenda Geral</h2>
        <p className="text-gray-600">Visualize e gerencie todas as reservas do sistema</p>
      </div>

      {/* Estatísticas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total</p>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Confirmadas</p>
              <p className="text-2xl font-bold text-green-600">{stats.confirmed}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Pendentes</p>
              <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Canceladas</p>
              <p className="text-2xl font-bold text-red-600">{stats.cancelled}</p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Filtros */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
        <h3 className="font-semibold text-gray-900 mb-4">Filtros</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Espaço</label>
            <select
              value={filter.venue}
              onChange={(e) => setFilter({ ...filter, venue: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cajuhubOrange"
            >
              <option value="">Todos</option>
              {venues.map(v => (
                <option key={v.id} value={v.id}>{v.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <select
              value={filter.status}
              onChange={(e) => setFilter({ ...filter, status: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cajuhubOrange"
            >
              <option value="">Todos</option>
              <option value="confirmed">Confirmadas</option>
              <option value="pending">Pendentes</option>
              <option value="cancelled">Canceladas</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Data de</label>
            <input
              type="date"
              value={filter.dateFrom}
              onChange={(e) => setFilter({ ...filter, dateFrom: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cajuhubOrange"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Data até</label>
            <input
              type="date"
              value={filter.dateTo}
              onChange={(e) => setFilter({ ...filter, dateTo: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cajuhubOrange"
            />
          </div>
        </div>

        {(filter.venue || filter.status || filter.dateFrom || filter.dateTo) && (
          <button
            onClick={() => setFilter({ venue: '', status: '', dateFrom: '', dateTo: '' })}
            className="mt-4 text-sm text-cajuhubOrange hover:text-cajuhubOrangeDark font-medium"
          >
            Limpar filtros
          </button>
        )}
      </div>

      {/* Lista de Reservas */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <h3 className="font-semibold text-gray-900">
            Reservas ({filteredReservations.length})
          </h3>
        </div>

        <div className="divide-y divide-gray-200">
          {filteredReservations.length === 0 ? (
            <div className="p-8 text-center">
              <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              <p className="text-gray-500">Nenhuma reserva encontrada</p>
            </div>
          ) : (
            filteredReservations.map(r => (
              <div key={r.id} className="p-4 hover:bg-gray-50 transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-start gap-3">
                      <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                        r.status === 'confirmed' ? 'bg-green-500' :
                        r.status === 'pending' ? 'bg-yellow-500' :
                        'bg-red-500'
                      }`}></div>
                      <div className="flex-1">
                        <div className="font-semibold text-gray-900">{r.eventName}</div>
                        <div className="text-sm text-gray-600 mt-1">
                          📍 {r.spaceName}
                        </div>
                        <div className="text-sm text-gray-600 mt-1">
                          👤 {r.userName} ({r.userEmail})
                        </div>
                        <div className="flex flex-wrap gap-3 mt-2 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            📅 {r.date}
                          </span>
                          <span className="flex items-center gap-1">
                            ⏰ {r.start} - {r.end}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      r.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                      r.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {r.status === 'confirmed' ? 'Confirmada' :
                       r.status === 'pending' ? 'Pendente' :
                       'Cancelada'}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Botão Atualizar */}
      <div className="flex justify-center">
        <button
          onClick={loadData}
          className="px-6 py-2 bg-cajuhubOrange text-white rounded-lg hover:bg-cajuhubOrangeDark transition-colors font-medium flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Atualizar
        </button>
      </div>
    </div>
  );
}
