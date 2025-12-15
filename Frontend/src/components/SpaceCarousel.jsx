import React, { useRef } from 'react';
import { getImageUrl } from '../utils/imageHelpers';

export default function SpaceCarousel({ spaces = [], onSpaceClick }) {
  const ref = useRef();

  function scroll(dir) {
    if (!ref.current) return;
    ref.current.scrollBy({ left: dir * 320, behavior: 'smooth' });
  }

  return (
    <div className="animate-fadeIn">
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <h3 className="text-lg sm:text-xl font-bold text-cajuhubBrown">Conheça nossos espaços</h3>
        <div className="flex gap-2">
          <button 
            onClick={() => scroll(-1)} 
            className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center border-2 border-cajuhubOrange text-cajuhubOrange rounded-lg hover:bg-cajuhubOrange hover:text-white font-bold text-xl transition-all shadow-sm hover:shadow-md"
          >
            ‹
          </button>
          <button 
            onClick={() => scroll(1)} 
            className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center border-2 border-cajuhubOrange text-cajuhubOrange rounded-lg hover:bg-cajuhubOrange hover:text-white font-bold text-xl transition-all shadow-sm hover:shadow-md"
          >
            ›
          </button>
        </div>
      </div>

      <div ref={ref} className="flex gap-4 sm:gap-5 overflow-x-auto py-2 scrollbar-hide">
        {spaces.map((s) => (
          <div 
            key={s.id} 
            onClick={() => onSpaceClick && onSpaceClick(s)}
            className="min-w-[280px] sm:min-w-[320px] bg-white border border-gray-200 rounded-xl shadow-md hover:shadow-xl p-4 sm:p-5 transition-all transform hover:-translate-y-1 cursor-pointer"
          >
            <div className="h-40 sm:h-48 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg overflow-hidden mb-3 sm:mb-4 group relative">
              {s.mainImage ? (
                <>
                  <img 
                    src={getImageUrl(s.mainImage)} 
                    alt={s.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/800x600/5C3B1E/FFFFFF?text=' + encodeURIComponent(s.name);
                    }}
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all flex items-center justify-center">
                    <div className="transform scale-0 group-hover:scale-100 transition-transform bg-white bg-opacity-90 rounded-full p-3">
                      <svg className="w-6 h-6 text-cajuhubOrange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </div>
                  </div>
                  {s.isHighlight && (
                    <div className="absolute top-2 right-2 bg-cajuhubOrange text-white px-2 py-1 rounded-full text-xs font-semibold shadow-lg">
                      ⭐ Destaque
                    </div>
                  )}
                </>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-gray-400">
                  <svg className="w-12 h-12 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  <span className="text-sm">Sem imagem</span>
                </div>
              )}
            </div>

            <div>
              <div className="font-bold text-cajuhubBrown text-lg sm:text-xl mb-1">{s.name}</div>
              <div className="text-sm text-gray-600 mb-2 flex items-center gap-1">
                <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {s.location}
              </div>
              <div className="text-sm text-gray-600 mb-3 line-clamp-2">{s.description}</div>
              <div className="flex items-center gap-2 text-sm">
                <svg className="w-5 h-5 text-cajuhubOrange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <span className="font-semibold text-gray-700">Até {s.capacity} pessoas</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
