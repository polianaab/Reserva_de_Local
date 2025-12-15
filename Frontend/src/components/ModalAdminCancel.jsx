import React, { useState, useEffect } from 'react';

export default function ModalAdminCancel({ show, reservation, onClose, onConfirm }) {
  const [reason, setReason] = useState('');

  useEffect(() => {
    if (show) setReason('');
  }, [show]);

  if (!show || !reservation) return null;

  function handleConfirm() {
    onConfirm({ ...reservation, cancelReason: reason });
  }

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="w-[640px] bg-white rounded-lg shadow-lg p-6">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-xl font-semibold text-cajuhubBrown">
              Cancelar reserva
            </h3>
            <div className="text-sm text-gray-600">
              {reservation.spaceName} • {reservation.eventName}
            </div>
          </div>
          <button onClick={onClose} className="text-gray-500">X</button>
        </div>

        <div className="mt-4">
          <div className="text-sm text-gray-600">Horário</div>
          <div className="font-medium">
            {reservation.date} • {reservation.start} – {reservation.end}
          </div>
        </div>

        <div className="mt-4">
          <label className="text-sm text-gray-600">Motivo do cancelamento</label>
          <textarea
            className="mt-2 w-full border rounded p-2 h-24"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Opcional, mas recomendado…"
          />
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 border rounded">
            Voltar
          </button>
          <button
            onClick={handleConfirm}
            className="px-4 py-2 bg-red-600 text-white rounded"
          >
            Cancelar reserva
          </button>
        </div>
      </div>
    </div>
  );
}
