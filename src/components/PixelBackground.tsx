import React, { useMemo } from 'react';
import { useWeatherStore } from '../store/useWeatherStore';
import { getWeatherColors } from '../utils/weatherColors';

export const PixelBackground: React.FC = () => {
  const { currentCity } = useWeatherStore();
  const todayWeather = currentCity.weather[0];
  const colors = getWeatherColors(todayWeather.weatherType);

  const pixelDots = useMemo(() => {
    const dots: { x: number; y: number; size: number; opacity: number; delay: number }[] = [];
    for (let i = 0; i < 50; i++) {
      dots.push({
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() > 0.7 ? 4 : 2,
        opacity: Math.random() * 0.3 + 0.1,
        delay: Math.random() * 5,
      });
    }
    return dots;
  }, []);

  return (
    <div
      className="fixed inset-0 transition-all duration-1000 ease-in-out"
      style={{
        background: `linear-gradient(135deg, ${colors.bgFrom} 0%, ${colors.bgTo} 100%)`,
      }}
    >
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `
            linear-gradient(${colors.accent}22 1px, transparent 1px),
            linear-gradient(90deg, ${colors.accent}22 1px, transparent 1px)
          `,
          backgroundSize: '32px 32px',
        }}
      />

      {pixelDots.map((dot, i) => (
        <div
          key={i}
          className="absolute animate-pixel-blink"
          style={{
            left: `${dot.x}%`,
            top: `${dot.y}%`,
            width: dot.size,
            height: dot.size,
            backgroundColor: colors.accent,
            opacity: dot.opacity,
            animationDelay: `${dot.delay}s`,
          }}
        />
      ))}

      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at center, transparent 0%, ${colors.bgTo}80 100%)`,
        }}
      />
    </div>
  );
};

export default PixelBackground;
