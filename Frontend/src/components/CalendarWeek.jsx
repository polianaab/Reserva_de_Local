import React, { useState, useMemo } from 'react';

const weekDays = ['SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SAB', 'DOM'];

// Função para obter o início da semana (segunda-feira)
function getMonday(date) {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1); // Ajusta para segunda-feira
  return new Date(d.setDate(diff));
}

// Função para obter todos os dias da semana
function getWeekDays(monday) {
  return Array.from({ length: 7 }, (_, i) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + i);
    return date;
  });
}

// Função para verificar se uma data está no mesmo dia
function isSameDay(date1, date2) {
  return (
    date1.getDate() === date2.getDate() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getFullYear() === date2.getFullYear()
  );
}

export default function CalendarWeek({ reservations = [], users = [], onEdit }) {
  const [currentWeek, setCurrentWeek] = useState(new Date());

  // Calcula a segunda-feira da semana atual
  const monday = useMemo(() => getMonday(currentWeek), [currentWeek]);
  
  // Obtém todos os dias da semana
  const weekDays = useMemo(() => getWeekDays(monday), [monday]);

  // Filtra e organiza reservas por dia
  const reservationsByDay = useMemo(() => {
    return weekDays.map(weekDate => {
      return reservations.filter(r => {
        try {
          // Tenta parsear a data da reserva
          let reservationDate;
          if (r.date instanceof Date) {
            reservationDate = r.date;
          } else if (typeof r.date === 'string') {
            // Tenta diferentes formatos
            if (r.date.includes('/')) {
              // Formato DD/MM/YYYY
              const [day, month, year] = r.date.split('/');
              reservationDate = new Date(year, month - 1, day);
            } else {
              // Formato ISO
              reservationDate = new Date(r.date);
            }
          }
          
          return reservationDate && !isNaN(reservationDate) && isSameDay(reservationDate, weekDate);
        } catch (error) {
          console.error('Erro ao parsear data:', r.date, error);
          return false;
        }
      });
    });
  }, [reservations, weekDays]);

  // Navegar para semana anterior
  const previousWeek = () => {
    const newDate = new Date(currentWeek);
    newDate.setDate(newDate.getDate() - 7);
    setCurrentWeek(newDate);
  };

  // Navegar para próxima semana
  const nextWeek = () => {
    const newDate = new Date(currentWeek);
    newDate.setDate(newDate.getDate() + 7);
    setCurrentWeek(newDate);
  };

  // Voltar para semana atual
  const today = () => {
    setCurrentWeek(new Date());
  };

  // Verificar se é a semana atual
  const isCurrentWeek = useMemo(() => {
    const todayMonday = getMonday(new Date());
    return isSameDay(monday, todayMonday);
  }, [monday]);

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-3 sm:p-5 overflow-auto shadow-sm">
      
      {/* Navegação de Semanas */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={previousWeek}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          title="Semana anterior"
        >
          <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <div className="text-center">
          <div className="font-bold text-gray-900">
            {monday.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}
          </div>
          <div className="text-sm text-gray-600">
            {monday.toLocaleDateString('pt-BR')} - {weekDays[6].toLocaleDateString('pt-BR')}
          </div>
        </div>

        <div className="flex gap-2">
          {!isCurrentWeek && (
            <button
              onClick={today}
              className="px-3 py-1 text-sm bg-cajuhubOrange text-white rounded-lg hover:bg-cajuhubOrangeDark transition-colors"
            >
              Hoje
            </button>
          )}
          <button
            onClick={nextWeek}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            title="Próxima semana"
          >
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Cabeçalho dos dias da semana */}
      <div className="grid grid-cols-7 gap-1 sm:gap-2 mb-3">
        {['SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SAB', 'DOM'].map((day, index) => {
          const date = weekDays[index];
          const isToday = isSameDay(date, new Date());
          
          return (
            <div
              key={day}
              className={`text-center rounded-lg p-2 ${
                isToday
                  ? 'bg-cajuhubOrange text-white'
                  : 'bg-cajuhubBrown text-white'
              }`}
            >
              <div className="text-[10px] sm:text-xs font-bold">{day}</div>
              <div className="text-xs sm:text-sm font-medium mt-1">
                {date.getDate()}
              </div>
            </div>
          );
        })}
      </div>

      {/* Conteúdo dos dias */}
      <div className="grid grid-cols-7 gap-1 sm:gap-3 min-h-[220px]">
        {reservationsByDay.map((dayReservations, col) => {
          const isToday = isSameDay(weekDays[col], new Date());
          
          return (
            <div
              key={col}
              className={`border-2 rounded-lg p-1 sm:p-2 min-h-[200px] transition-colors ${
                isToday
                  ? 'border-cajuhubOrange bg-orange-50'
                  : 'border-gray-200 bg-gray-50 hover:bg-gray-100'
              }`}
            >
              {/* Eventos do dia */}
              {dayReservations.length === 0 ? (
                <div className="flex items-center justify-center h-full text-gray-400 text-xs">
                  {/* Vazio */}
                </div>
              ) : (
                dayReservations.map(ev => {
                  // Localiza o usuário dono da reserva
                  const user = users?.find(u => u.id === ev.userId);

                  return (
                    <div
                      key={ev.id}
                      className="mb-1 sm:mb-2 p-1.5 sm:p-2 rounded-lg bg-gradient-to-br from-cajuhubOrange to-cajuhubOrangeDark text-white text-[10px] sm:text-sm cursor-pointer hover:shadow-lg transition-all transform hover:scale-105"
                      onClick={() => onEdit && onEdit(ev)}
                    >
                      {/* Nome do evento */}
                      <div className="font-bold leading-tight line-clamp-2">{ev.eventName}</div>

                      {/* Horário */}
                      <div className="text-[9px] sm:text-xs opacity-90 mt-0.5">
                        {ev.start} - {ev.end}
                      </div>

                      {/* Nome do espaço */}
                      <div className="text-[8px] sm:text-[10px] mt-1 opacity-80 leading-tight">
                        📍 {ev.spaceName || ev.venue?.name}
                      </div>

                      {/* Nome do usuário */}
                      {user && (
                        <div className="text-[8px] sm:text-[10px] mt-1 opacity-90 leading-tight hidden sm:block">
                          👤 {user.name}
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          );
        })}
      </div>

      {/* Legenda */}
      <div className="mt-4 pt-4 border-t border-gray-200 flex flex-wrap gap-4 text-xs text-gray-600">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-cajuhubOrange"></div>
          <span>Dia atual</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-gradient-to-br from-cajuhubOrange to-cajuhubOrangeDark"></div>
          <span>Reservas</span>
        </div>
      </div>
    </div>
  );
}
