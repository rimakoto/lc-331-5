import React, { useState, useRef, useEffect } from 'react';
import { useWeatherStore } from '../store/useWeatherStore';

export const CitySelector: React.FC = () => {
  const { cities, currentCityId, setCurrentCity } = useWeatherStore();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentCity = cities.find(c => c.id === currentCityId);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={dropdownRef} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="pixel-btn flex items-center gap-2 text-white"
      >
        <span className="text-[10px] md:text-xs">{currentCity?.name}</span>
        <span
          className="transition-transform duration-200"
          style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
        >
          ▼
        </span>
      </button>

      {isOpen && (
        <div
          className="absolute top-full right-0 mt-2 bg-pixel-bg border-4 border-white z-50"
          style={{ minWidth: '120px' }}
        >
          {cities.map(city => (
            <button
              key={city.id}
              onClick={() => {
                setCurrentCity(city.id);
                setIsOpen(false);
              }}
              className={`w-full text-left font-pixel text-[10px] px-4 py-3 transition-colors
                ${city.id === currentCityId
                  ? 'bg-pixel-accent text-white'
                  : 'text-white hover:bg-pixel-bgLight'
                }
              `}
            >
              {city.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default CitySelector;
