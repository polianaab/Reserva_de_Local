import React, { useEffect, useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

// COMPONENTES
import Sidebar from '../components/Sidebar';
import SearchBar from '../components/SearchBar';
import ReservationList from '../components/ReservationList';
import CalendarWeek from '../components/CalendarWeek';

import ModalConfirm from '../components/ModalConfirm';
import ModalEdit from '../components/ModalEdit';
import ModalCancel from '../components/ModalCancel';
import ModalCancelInfo from '../components/ModalCancelInfo';

// PÁGINAS DA SIDEBAR
import SpacesAdmin from './admin/Spaces';
import UsersAdmin from './admin/Users';
import ScheduleAdmin from './admin/Schedule';

// SERVICES
import { getAllVenues } from '../services/venueService';
import { getAllBookings, createBooking, deleteBooking, updateBookingStatus } from '../services/bookingService';
import { getAllUsers } from '../services/userService';

export default function AdminHome() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [spaces, setSpaces] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [users, setUsers] = useState([]);

  const [selectedReservation, setSelectedReservation] = useState(null);

  const [modalConfirm, setModalConfirm] = useState(false);
  const [modalEdit, setModalEdit] = useState(false);
  const [modalCancel, setModalCancel] = useState(false);
  const [modalCancelInfo, setModalCancelInfo] = useState(false);
  const [cancelInfo, setCancelInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState({
    location: "CajuHub (fixo)",
    eventName: "",
    date: "",
    start: "",
    end: "",
    spaceId: ""
  });

  // Função helper para transformar dados da API
  function transformBooking(booking, venues) {
    const venue = venues.find(v => v.id === booking.venueId);
    const bookingDate = new Date(booking.date);
    const startTime = new Date(booking.startTime);
    const endTime = new Date(booking.endTime);
    
    return {
      ...booking,
      spaceName: venue?.name || 'Espaço não encontrado',
      date: bookingDate.toLocaleDateString('pt-BR'),
      start: startTime.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      end: endTime.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      venue: venue
    };
  }

  // Verificar se é admin e carregar dados
  useEffect(() => {
    if (!user) {
      navigate('/');
      return;
    }

    if (!user.isAdmin) {
      alert('Acesso negado. Apenas administradores podem acessar esta área.');
      navigate('/home');
      return;
    }

    loadData();
  }, [user, navigate]);

  async function loadData() {
    try {
      setLoading(true);
      const [venuesData, bookingsData, usersData] = await Promise.all([
        getAllVenues(),
        getAllBookings(),
        getAllUsers()
      ]);
      
      setSpaces(venuesData);
      setReservations(bookingsData.map(b => transformBooking(b, venuesData)));
      setUsers(usersData);
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
      alert('Erro ao carregar dados. Tente novamente.');
    } finally {
      setLoading(false);
    }
  }

  // CRIAR RESERVA
  async function handleCreateReservation() {
    if (!search.eventName || !search.date || !search.start || !search.end || !search.spaceId) {
      alert("Preencha todos os campos.");
      return;
    }

    const conflict = reservations.some(
      r =>
        r.venueId === search.spaceId &&
        r.date === search.date &&
        r.status !== 'cancelled' &&
        !(search.end <= new Date(r.startTime).toTimeString().slice(0, 5) || 
          search.start >= new Date(r.endTime).toTimeString().slice(0, 5))
    );

    if (conflict) {
      alert("❌ Sala já reservada nesse horário.");
      return;
    }

    const space = spaces.find(s => s.id === search.spaceId);

    console.log('📅 Admin - Data selecionada:', search.date);
    console.log('⏰ Admin - Horários:', search.start, '-', search.end);

    // Cria data mantendo exatamente o dia selecionado
    const [year, month, day] = search.date.split('-').map(Number);
    const [startHour, startMinute] = search.start.split(':').map(Number);
    const [endHour, endMinute] = search.end.split(':').map(Number);
    
    // Cria datas em UTC para evitar problemas de timezone
    const dateUTC = new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
    const startTimeUTC = new Date(Date.UTC(year, month - 1, day, startHour, startMinute, 0));
    const endTimeUTC = new Date(Date.UTC(year, month - 1, day, endHour, endMinute, 0));

    console.log('📤 Admin - Datas a enviar:', {
      date: dateUTC.toISOString(),
      startTime: startTimeUTC.toISOString(),
      endTime: endTimeUTC.toISOString()
    });

    const bookingData = {
      userId: user.id,
      venueId: space.id,
      eventName: search.eventName,
      description: space.description || '',
      date: dateUTC.toISOString(),
      startTime: startTimeUTC.toISOString(),
      endTime: endTimeUTC.toISOString(),
      participants: []
    };

    try {
      await createBooking(bookingData);
      await loadData();

      setSearch({
        location: "CajuHub (fixo)",
        eventName: "",
        date: "",
        start: "",
        end: "",
        spaceId: ""
      });

      alert("✅ Reserva criada com sucesso!");
    } catch (error) {
      console.error('Erro ao criar reserva:', error);
      alert('Erro ao criar reserva. Tente novamente.');
    }
  }

  // EDITAR RESERVA
  async function handleEditReservation(updated) {
    try {
      await updateBookingStatus(updated.id, updated.status || 'confirmed');
      await loadData();
      setModalEdit(false);
      alert('Reserva atualizada com sucesso');
    } catch (error) {
      console.error('Erro ao atualizar reserva:', error);
      alert('Erro ao atualizar reserva. Tente novamente.');
    }
  }

  // ABRIR MODAL DE CANCELAMENTO
  function handleCancelClick(res) {
    setSelectedReservation(res);
    setModalCancel(true);
  }

  // CONFIRMAR CANCELAMENTO
  async function confirmCancelReservation() {
    if (!selectedReservation) return;

    try {
      await deleteBooking(selectedReservation.id);
      await loadData();

      const user = users.find(u => u.id === selectedReservation.userId);

      const msg = {
        id: "n_" + Date.now(),
        userId: selectedReservation.userId,
        userEmail: user?.email || null,
        reservationId: selectedReservation.id,
        title: `Sua reserva "${selectedReservation.eventName}" foi cancelada`,
        message:
          `A reserva em ${selectedReservation.venue?.name} no dia ${new Date(selectedReservation.date).toLocaleDateString()} foi cancelada pelo administrador.`,
        reason: selectedReservation.cancelReason || null,
        createdAt: new Date().toISOString(),
        seen: false
      };

      // Salvando notificações no localStorage (pode ser migrado para API depois)
      const notifications = JSON.parse(localStorage.getItem("notifications") || "[]");
      notifications.push(msg);
      localStorage.setItem("notifications", JSON.stringify(notifications));

      setCancelInfo(msg);
      setModalCancel(false);
      setModalCancelInfo(true);
    } catch (error) {
      console.error('Erro ao cancelar reserva:', error);
      alert('Erro ao cancelar reserva. Tente novamente.');
    }
  }

  // ABRIR MODAL DE EDIÇÃO
  function handleEditClick(res) {
    setSelectedReservation(res);
    setModalEdit(true);
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-cajuhubOrange border-t-transparent mb-4"></div>
        <div className="text-lg sm:text-xl text-gray-600 font-medium">Carregando...</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Sidebar />

      <div className="flex-1 lg:ml-64 p-4 sm:p-6 lg:p-8">
        <Routes>

          {/* HOME DO ADMIN */}
          <Route
            path="/"
            element={
              <div className="max-w-7xl mx-auto">
                <h1 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 text-cajuhubBrown flex items-center gap-3">
                  <svg className="w-8 h-8 text-cajuhubOrange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  Painel Admin
                </h1>

                <h2 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6 text-gray-700">
                  Fazer sua reserva de sala
                </h2>

                <div className="mb-8 sm:mb-12">
                  <SearchBar
                    search={search}
                    setSearch={setSearch}
                    spaces={spaces}
                    onReserve={handleCreateReservation}
                  />
                </div>

                {/* MINHAS RESERVAS */}
                <h3 className="text-xl sm:text-2xl font-bold text-cajuhubBrown mb-4 sm:mb-5 flex items-center gap-2">
                  <svg className="w-6 h-6 sm:w-7 sm:h-7 text-cajuhubOrange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  Minhas Reservas
                </h3>

                <div className="mb-8 sm:mb-12">
                  <ReservationList
                    reservations={reservations.filter(r => r.userId === user.id)}
                    users={users}
                    onEdit={handleEditClick}
                    onCancel={handleCancelClick}
                  />
                </div>

                {/* CALENDÁRIO */}
                <h3 className="text-xl sm:text-2xl font-bold text-cajuhubBrown mb-4 sm:mb-5 flex items-center gap-2">
                  <svg className="w-6 h-6 sm:w-7 sm:h-7 text-cajuhubOrange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  Calendário Semanal
                </h3>

                <CalendarWeek
                  reservations={reservations}
                  users={users}
                  onEdit={handleEditClick}
                  onCancel={handleCancelClick}
                />
              </div>
            }
          />

          {/* ROTAS SIDEBAR */}
          <Route path="spaces" element={<SpacesAdmin />} />
          <Route path="users" element={<UsersAdmin />} />
          <Route path="schedule" element={<ScheduleAdmin />} />

        </Routes>
      </div>

      {/* MODAIS */}
      {modalConfirm && (
        <ModalConfirm
          show={modalConfirm}
          reservation={selectedReservation}
          onClose={() => setModalConfirm(false)}
          onConfirm={async (bookingData) => {
            try {
              await createBooking(bookingData);
              await loadData();
              setModalConfirm(false);
              alert('✅ Reserva criada com sucesso!');
            } catch (error) {
              console.error('Erro ao criar reserva:', error);
              alert('Erro ao criar reserva. Tente novamente.');
            }
          }}
        />
      )}

      {modalEdit && (
        <ModalEdit
          show={modalEdit}
          reservation={selectedReservation}
          onClose={() => setModalEdit(false)}
          onSave={updated => handleEditReservation(updated)}
        />
      )}

      {modalCancel && (
        <ModalCancel
          show={modalCancel}
          reservation={selectedReservation}
          onClose={() => setModalCancel(false)}
          onDelete={confirmCancelReservation}
        />
      )}

      {modalCancelInfo && (
        <ModalCancelInfo
          show={modalCancelInfo}
          info={cancelInfo}
          onClose={() => setModalCancelInfo(false)}
        />
      )}
    </div>
  );
}
