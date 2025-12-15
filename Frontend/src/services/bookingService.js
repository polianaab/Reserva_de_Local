import api from '../config/api';

// Listar todas as reservas
export const getAllBookings = async () => {
  const response = await api.get('/bookings');
  return response.data;
};

// Criar nova reserva
export const createBooking = async (bookingData) => {
  const response = await api.post('/bookings', bookingData);
  return response.data;
};

// Atualizar status da reserva
export const updateBookingStatus = async (id, status) => {
  const response = await api.put(`/bookings/${id}`, { status });
  return response.data;
};

// Deletar reserva
export const deleteBooking = async (id) => {
  await api.delete(`/bookings/${id}`);
};

// Verificar disponibilidade de um venue em uma data/horário
export const checkAvailability = async (venueId, date, startTime, endTime) => {
  try {
    const bookings = await getAllBookings();

    // Filtra reservas do mesmo venue na mesma data
    const conflicts = bookings.filter(booking => {
      if (booking.venueId !== venueId) return false;
      if (booking.status === 'cancelled') return false;

      // Compara datas (assumindo formato ISO)
      const bookingDate = new Date(booking.date).toISOString().split('T')[0];
      const checkDate = new Date(date).toISOString().split('T')[0];
      if (bookingDate !== checkDate) return false;

      // Verifica sobreposição de horários
      const bookingStart = new Date(booking.startTime);
      const bookingEnd = new Date(booking.endTime);
      const checkStart = new Date(startTime);
      const checkEnd = new Date(endTime);

      return checkStart < bookingEnd && checkEnd > bookingStart;
    });

    return {
      available: conflicts.length === 0,
      conflicts
    };
  } catch (error) {
    console.error('Erro ao verificar disponibilidade:', error);
    throw error;
  }
};
