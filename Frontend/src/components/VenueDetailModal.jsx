import React, { useState } from 'react';
import { getImageUrl } from '../utils/imageHelpers';

export default function VenueDetailModal({ venue, onClose }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!venue) return null;

  // Combinar mainImage e images em uma única lista
  const allImages = [];
  if (venue.mainImage) {
    allImages.push(venue.mainImage);
  }
  if (venue.images && venue.images.length > 0) {
    // Adicionar apenas imagens que não sejam a mainImage
    venue.images.forEach(img => {
      if (img !== venue.mainImage) {
        allImages.push(img);
      }
    });
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % allImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + allImages.length) % allImages.length);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="relative bg-gradient-to-r from-cajuhubBrown to-cajuhubOrange text-white p-6">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full transition-all"
            aria-label="Fechar"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          
          <h2 className="text-2xl sm:text-3xl font-bold pr-12">{venue.name}</h2>
          
          {venue.isHighlight && (
            <div className="inline-flex items-center gap-1 mt-2 bg-white bg-opacity-20 px-3 py-1 rounded-full text-sm font-semibold">
              ⭐ Espaço em Destaque
            </div>
          )}
        </div>

        {/* Content */}
        <div className="overflow-y-auto max-h-[calc(90vh-80px)]">
          {/* Galeria de Imagens */}
          {allImages.length > 0 && (
            <div className="relative bg-gray-100">
              <div className="relative h-96">
                <img
                  src={getImageUrl(allImages[currentImageIndex])}
                  alt={`${venue.name} - Imagem ${currentImageIndex + 1}`}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/800x600/5C3B1E/FFFFFF?text=' + encodeURIComponent(venue.name);
                  }}
                />

                {/* Contador */}
                {allImages.length > 1 && (
                  <div className="absolute bottom-4 right-4 bg-black bg-opacity-60 text-white px-3 py-1.5 rounded-full text-sm font-medium">
                    {currentImageIndex + 1} / {allImages.length}
                  </div>
                )}

                {/* Botões de navegação */}
                {allImages.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-75 text-white p-3 rounded-full transition-all"
                      aria-label="Imagem anterior"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>

                    <button
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-75 text-white p-3 rounded-full transition-all"
                      aria-label="Próxima imagem"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </>
                )}
              </div>

              {/* Miniaturas */}
              {allImages.length > 1 && (
                <div className="flex gap-2 p-4 overflow-x-auto bg-gray-50">
                  {allImages.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                        index === currentImageIndex
                          ? 'border-cajuhubOrange scale-110'
                          : 'border-gray-300 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={getImageUrl(img)}
                        alt={`Miniatura ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Informações */}
          <div className="p-6 space-y-6">
            {/* Descrição */}
            {venue.description && (
              <div>
                <h3 className="text-lg font-bold text-cajuhubBrown mb-2 flex items-center gap-2">
                  <svg className="w-5 h-5 text-cajuhubOrange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Descrição
                </h3>
                <p className="text-gray-700 leading-relaxed">{venue.description}</p>
              </div>
            )}

            {/* Detalhes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Localização */}
              <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                <svg className="w-6 h-6 text-cajuhubOrange flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div>
                  <div className="font-semibold text-cajuhubBrown mb-1">Localização</div>
                  <div className="text-sm text-gray-600">{venue.location}</div>
                </div>
              </div>

              {/* Capacidade */}
              <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                <svg className="w-6 h-6 text-cajuhubOrange flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <div>
                  <div className="font-semibold text-cajuhubBrown mb-1">Capacidade</div>
                  <div className="text-sm text-gray-600">Até {venue.capacity} pessoas</div>
                </div>
              </div>
            </div>

            {/* Botão de Ação */}
            <div className="flex gap-3 pt-4 border-t border-gray-200">
              <button
                onClick={onClose}
                className="flex-1 px-6 py-3 bg-cajuhubOrange text-white rounded-lg font-semibold hover:bg-cajuhubOrangeDark transition-all shadow-md hover:shadow-lg"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
