import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import SpaceCarousel from '../components/SpaceCarousel';
import ReservationList from '../components/ReservationList';
import CalendarWeek from '../components/CalendarWeek';
import ModalConfirm from '../components/ModalConfirm';
import ModalEdit from '../components/ModalEdit';
import VenueDetailModal from '../components/VenueDetailModal';
import { getAllVenues } from '../services/venueService';
import { getAllBookings, createBooking, deleteBooking, updateBookingStatus } from '../services/bookingService';
import { getAllUsers } from '../services/userService';

export default function UserHome() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [spaces, setSpaces] = useState([]);
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState({
    location: 'CajuHub (fixo)',
    eventName: '',
    date: '',
    start: '',
    end: '',
    spaceId: ''
  });
  const [reservations, setReservations] = useState([]);
  const [showConfirm, setShowConfirm] = useState(false);
  const [pending, setPending] = useState(null);
  const [editItem, setEditItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedVenue, setSelectedVenue] = useState(null);

  // Função helper para transformar dados da API
  function transformBooking(booking, venues) {
    const venue = venues.find(v => v.id === booking.venueId);
    const bookingDate = new Date(booking.date);
    const startTime = new Date(booking.startTime);
    const endTime = new Date(booking.endTime);
    
    console.log('🔄 Transformando booking:', {
      original_date: booking.date,
      parsed_date: bookingDate.toISOString(),
      display_date: bookingDate.toLocaleDateString('pt-BR')
    });
    
    return {
      ...booking,
      spaceName: venue?.name || 'Espaço não encontrado',
      date: bookingDate.toLocaleDateString('pt-BR'),
      start: startTime.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      end: endTime.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
    };
  }

  // Carregar venues e bookings da API
  useEffect(() => {
    if (!user) {
      navigate('/');
      return;
    }

    loadData();
  }, [user, navigate]);

  async function loadData() {
    try {
      setLoading(true);
      
      // Carrega dados em paralelo
      const [venuesData, bookingsData, usersData] = await Promise.all([
        getAllVenues(),
        getAllBookings(),
        getAllUsers()
      ]);
      
      setSpaces(venuesData);
      setUsers(usersData);

      // Carrega bookings do usuário
      const userBookings = bookingsData
        .filter(b => b.userId === user.id)
        .map(b => transformBooking(b, venuesData));
      setReservations(userBookings);
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
      alert('Erro ao carregar dados. Por favor, tente novamente.');
    } finally {
      setLoading(false);
    }
  }

  async function onReserveClick() {
    if (!search.eventName || !search.date || !search.start || !search.end || !search.spaceId) {
      alert('Preencha nome do evento, data, horário e sala.');
      return;
    }

    // Verifica conflitos localmente
    const conflict = reservations.some(
      r =>
        r.venueId === search.spaceId &&
        r.date === search.date &&
        r.status !== 'cancelled' &&
        !(search.end <= new Date(r.startTime).toTimeString().slice(0, 5) || 
          search.start >= new Date(r.endTime).toTimeString().slice(0, 5))
    );

    if (conflict) {
      alert('❌ Sala não disponível nesse horário ou data.');
      return;
    }

    const space = spaces.find(s => s.id === search.spaceId);
    
    console.log('📅 Data selecionada no input:', search.date);
    console.log('⏰ Horários selecionados:', search.start, '-', search.end);
    
    // Prepara dados para envio à API
    // Cria data mantendo exatamente o dia selecionado
    const [year, month, day] = search.date.split('-').map(Number);
    const [startHour, startMinute] = search.start.split(':').map(Number);
    const [endHour, endMinute] = search.end.split(':').map(Number);
    
    // Cria datas em UTC para evitar problemas de timezone
    const dateUTC = new Date(Date.UTC(year, month - 1, day, 12, 0, 0)); // Meio-dia UTC
    const startTimeUTC = new Date(Date.UTC(year, month - 1, day, startHour, startMinute, 0));
    const endTimeUTC = new Date(Date.UTC(year, month - 1, day, endHour, endMinute, 0));
    
    console.log('📤 Datas que serão enviadas:', {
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

    const displayDate = new Date(year, month - 1, day).toLocaleDateString('pt-BR');

    setPending({
      ...bookingData,
      spaceName: space.name,
      spaceShort: space.description,
      displayDate: displayDate,  // Para exibição no modal
      displayStart: search.start, // Para exibição no modal
      displayEnd: search.end      // Para exibição no modal
    });
    setShowConfirm(true);
  }

  async function confirmReservation(bookingData) {
    try {
      console.log('📤 Enviando reserva:', bookingData);
      const newBooking = await createBooking(bookingData);
      console.log('✅ Reserva criada:', newBooking);
      setShowConfirm(false);
      setPending(null);
      
      // Recarrega bookings
      await loadData();
      
      alert('✅ Reserva criada com sucesso!');
      
      // Limpa o formulário
      setSearch({
        location: 'CajuHub (fixo)',
        eventName: '',
        date: '',
        start: '',
        end: '',
        spaceId: ''
      });
    } catch (error) {
      console.error('Erro ao criar reserva:', error);
      const errorMsg = error.response?.data?.message || 'Erro ao criar reserva. Tente novamente.';
      alert(`❌ ${errorMsg}`);
      setShowConfirm(false);
      setPending(null);
    }
  }

  function handleEdit(r) {
    setEditItem(r);
  }

  async function handleCancel(id) {
    if (!confirm('Tem certeza que deseja cancelar esta reserva?')) {
      return;
    }

    try {
      await deleteBooking(id);
      await loadData();
      alert('Reunião cancelada com sucesso');
    } catch (error) {
      console.error('Erro ao cancelar reserva:', error);
      alert('Erro ao cancelar reserva. Tente novamente.');
    }
  }

  async function saveEdit(updated) {
    try {
      await updateBookingStatus(updated.id, updated.status || 'confirmed');
      await loadData();
      setEditItem(null);
      alert('Reserva atualizada com sucesso');
    } catch (error) {
      console.error('Erro ao atualizar reserva:', error);
      alert('Erro ao atualizar reserva. Tente novamente.');
    }
  }

  function handleLogout() {
    logout();
    navigate('/');
  }

  function handleSpaceClick(venue) {
    setSelectedVenue(venue);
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
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header
        title="CajuHub-loc"
        user={user}
        onLogout={handleLogout}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="mb-6 sm:mb-8">
          <SearchBar search={search} setSearch={setSearch} spaces={spaces} onReserve={onReserveClick} />
        </div>

        <div className="mb-8 sm:mb-10">
          <SpaceCarousel spaces={spaces} onSpaceClick={handleSpaceClick} />
        </div>

        <section className="mb-8 sm:mb-10">
          <h2 className="text-xl sm:text-2xl font-bold text-cajuhubBrown mb-4 sm:mb-5 flex items-center gap-2">
            <svg className="w-6 h-6 sm:w-7 sm:h-7 text-cajuhubOrange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            Minhas Reservas
          </h2>
          <ReservationList reservations={reservations} users={users} onEdit={handleEdit} onCancel={handleCancel} />
        </section>

        <section>
          <h2 className="text-xl sm:text-2xl font-bold text-cajuhubBrown mb-4 sm:mb-5 flex items-center gap-2">
            <svg className="w-6 h-6 sm:w-7 sm:h-7 text-cajuhubOrange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Calendário Semanal
          </h2>
          <CalendarWeek reservations={reservations} users={users} onEdit={handleEdit} />
        </section>
      </main>

      <ModalConfirm
        show={showConfirm}
        reservation={pending}
        onClose={() => {
          setShowConfirm(false);
          setPending(null);
        }}
        onConfirm={confirmReservation}
      />

      <ModalEdit
        show={!!editItem}
        reservation={editItem}
        onClose={() => setEditItem(null)}
        onSave={saveEdit}
        onCancel={id => {
          handleCancel(id);
          setEditItem(null);
        }}
      />

      {selectedVenue && (
        <VenueDetailModal
          venue={selectedVenue}
          onClose={() => setSelectedVenue(null)}
        />
      )}
    </div>
  );
}
