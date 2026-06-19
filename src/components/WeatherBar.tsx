import React, { useRef, useEffect, useState, useCallback } from 'react';
import { useWeatherStore } from '../store/useWeatherStore';
import WeatherCard from './WeatherCard';

export const WeatherBar: React.FC = () => {
  const { currentCity, isAutoScroll, setAutoScroll } = useWeatherStore();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const animationRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);
  const positionRef = useRef<number>(0);

  const startAutoScroll = useCallback(() => {
    if (!scrollRef.current) return;

    const animate = (timestamp: number) => {
      if (!scrollRef.current) return;

      if (!lastTimeRef.current) lastTimeRef.current = timestamp;
      const delta = timestamp - lastTimeRef.current;
      lastTimeRef.current = timestamp;

      const speed = 0.5;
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
  }, [currentCity.id]);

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

  const duplicatedWeather = [...currentCity.weather, ...currentCity.weather];

  return (
    <div className="relative w-full">
      <div
        className="absolute inset-y-0 left-0 w-16 md:w-24 z-10 pointer-events-none"
        style={{
          background: 'linear-gradient(to right, rgba(15, 52, 96, 1), rgba(15, 52, 96, 0))',
        }}
      />
      <div
        className="absolute inset-y-0 right-0 w-16 md:w-24 z-10 pointer-events-none"
        style={{
          background: 'linear-gradient(to left, rgba(15, 52, 96, 1), rgba(15, 52, 96, 0))',
        }}
      />

      <div
        ref={scrollRef}
        className={`w-full overflow-x-hidden scrollbar-hide cursor-grab select-none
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
        <div className="flex items-center">
          {duplicatedWeather.map((weather, index) => (
            <WeatherCard
              key={`${weather.date}-${index}`}
              weather={weather}
              isToday={index === 0}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default WeatherBar;
