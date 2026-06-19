import React, { useRef, useEffect, useState, useCallback } from 'react';
import { useWeatherStore } from '../store/useWeatherStore';
import WeatherCard from './WeatherCard';
import WeatherIcon from './WeatherIcon';
import { getWeatherColors, getWeatherLabel } from '../utils/weatherColors';

interface CityWeatherColumnProps {
  cityId: string;
  onSelect: () => void;
  isSelected: boolean;
}

const CityWeatherColumn: React.FC<CityWeatherColumnProps> = ({ cityId, onSelect, isSelected }) => {
  const { cities, isAutoScroll, setAutoScroll } = useWeatherStore();
  const city = cities.find(c => c.id === cityId);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const animationRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);
  const positionRef = useRef<number>(0);

  const todayWeather = city?.weather[0];
  const colors = todayWeather ? getWeatherColors(todayWeather.weatherType) : null;

  const startAutoScroll = useCallback(() => {
    if (!scrollRef.current) return;

    const animate = (timestamp: number) => {
      if (!scrollRef.current) return;

      if (!lastTimeRef.current) lastTimeRef.current = timestamp;
      const delta = timestamp - lastTimeRef.current;
      lastTimeRef.current = timestamp;

      const speed = 0.3;
      positionRef.current += speed * (delta / 16);

      const maxScroll = scrollRef.current.scrollWidth / 2;
      if (positionRef.current >= maxScroll) {
        positionRef.current = 0;
      }

      scrollRef.current.scrollLeft = positionRef.current;
      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);
  }, []);

  const stopAutoScroll = useCallback(() => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    }
    lastTimeRef.current = 0;
  }, []);

  useEffect(() => {
    if (isAutoScroll && !isDragging) {
      startAutoScroll();
    } else {
      stopAutoScroll();
    }
    return () => stopAutoScroll();
  }, [isAutoScroll, isDragging, startAutoScroll, stopAutoScroll]);

  useEffect(() => {
    positionRef.current = 0;
    if (scrollRef.current) {
      scrollRef.current.scrollLeft = 0;
    }
  }, [cityId]);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setAutoScroll(false);
    setStartX(e.pageX - (scrollRef.current?.offsetLeft || 0));
    setScrollLeft(scrollRef.current?.scrollLeft || 0);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - (scrollRef.current?.offsetLeft || 0);
    const walk = (x - startX) * 2;
    if (scrollRef.current) {
      scrollRef.current.scrollLeft = scrollLeft - walk;
      positionRef.current = scrollRef.current.scrollLeft;
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    setAutoScroll(false);
    setStartX(e.touches[0].pageX - (scrollRef.current?.offsetLeft || 0));
    setScrollLeft(scrollRef.current?.scrollLeft || 0);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const x = e.touches[0].pageX - (scrollRef.current?.offsetLeft || 0);
    const walk = (x - startX) * 2;
    if (scrollRef.current) {
      scrollRef.current.scrollLeft = scrollLeft - walk;
      positionRef.current = scrollRef.current.scrollLeft;
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  if (!city || !todayWeather || !colors) return null;

  const duplicatedWeather = [...city.weather, ...city.weather];

  return (
    <div
      className={`flex flex-col h-full border-2 transition-all cursor-pointer
        ${isSelected ? 'border-white scale-[1.02]' : 'border-white/30'}
      `}
      style={{
        backgroundColor: colors.bgTo,
        minWidth: '33.33%',
        maxWidth: '33.33%',
      }}
      onClick={() => {
        if (!isDragging) {
          onSelect();
        }
      }}
    >
      <div
        className="flex flex-col items-center py-3 border-b-2"
        style={{ borderColor: colors.accent, backgroundColor: colors.bgFrom }}
      >
        <div
          className="font-pixel text-white pixel-text-shadow text-xs md:text-sm"
          style={{ color: colors.text }}
        >
          {city.name}
        </div>
        <div className="flex items-center gap-2 mt-1">
          <WeatherIcon type={todayWeather.weatherType} size={2} />
          <div className="flex flex-col">
            <div
              className="font-pixel text-xl md:text-2xl pixel-text-shadow"
              style={{ color: colors.accent }}
            >
              {todayWeather.highTemp}°
            </div>
            <div
              className="font-pixel text-[8px] pixel-text-shadow"
              style={{ color: colors.text }}
            >
              {getWeatherLabel(todayWeather.weatherType)}
            </div>
          </div>
        </div>
      </div>

      <div className="relative flex-1 overflow-hidden">
        <div
          className="absolute inset-y-0 left-0 w-8 z-10 pointer-events-none"
          style={{
            background: `linear-gradient(to right, ${colors.bgTo}, transparent)`,
          }}
        />
        <div
          className="absolute inset-y-0 right-0 w-8 z-10 pointer-events-none"
          style={{
            background: `linear-gradient(to left, ${colors.bgTo}, transparent)`,
          }}
        />

        <div
          ref={scrollRef}
          className={`w-full h-full overflow-x-hidden scrollbar-hide cursor-grab select-none
            ${isDragging ? 'cursor-grabbing' : ''}
          `}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseLeave}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div className="flex items-center h-full">
            {duplicatedWeather.map((weather, index) => (
              <WeatherCard
                key={`${city.id}-${weather.date}-${index}`}
                weather={weather}
                isToday={index === 0}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const ComparisonWeatherBar: React.FC = () => {
  const { comparisonCityIds, setCurrentCity, currentCityId } = useWeatherStore();

  return (
    <div className="flex h-full w-full">
      {comparisonCityIds.map((cityId) => (
        <CityWeatherColumn
          key={cityId}
          cityId={cityId}
          onSelect={() => setCurrentCity(cityId)}
          isSelected={currentCityId === cityId}
        />
      ))}
    </div>
  );
};

export default ComparisonWeatherBar;
