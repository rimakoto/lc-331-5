import React from 'react';
import { useWeatherStore } from '../store/useWeatherStore';
import WeatherIcon from './WeatherIcon';
import { getWeatherColors } from '../utils/weatherColors';

interface CityMarkerProps {
  cityId: string;
  x: number;
  y: number;
  onClick: () => void;
  isSelected: boolean;
  isInComparison: boolean;
}

const Pixel: React.FC<{ x: number; y: number; color: string; size?: number }> = ({ x, y, color, size = 4 }) => (
  <div
    style={{
      position: 'absolute',
      left: x * size,
      top: y * size,
      width: size,
      height: size,
      backgroundColor: color,
    }}
  />
);

const CityMarker: React.FC<CityMarkerProps> = ({ cityId, x, y, onClick, isSelected, isInComparison }) => {
  const { cities } = useWeatherStore();
  const city = cities.find(c => c.id === cityId);
  const todayWeather = city?.weather[0];
  const colors = todayWeather ? getWeatherColors(todayWeather.weatherType) : null;

  if (!city || !todayWeather || !colors) return null;

  return (
    <div
      className="absolute cursor-pointer transform -translate-x-1/2 -translate-y-full transition-all duration-200 hover:scale-110 z-20"
      style={{ left: `${x}%`, top: `${y}%` }}
      onClick={onClick}
    >
      <div className={`relative ${isSelected ? 'animate-map-bounce' : ''}`}>
        <div className="transform scale-75">
          <WeatherIcon type={todayWeather.weatherType} size={2} />
        </div>
        <div
          className={`absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0
            border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent
          `}
          style={{ borderTopColor: isSelected ? '#ffffff' : colors.accent }}
        />
      </div>
      <div
        className={`absolute -bottom-8 left-1/2 transform -translate-x-1/2 font-pixel text-[8px] whitespace-nowrap px-1 py-0.5 border-2
          ${isSelected ? 'bg-white text-black border-white' : 'bg-black/70 text-white border-white/50'}
          ${isInComparison && !isSelected ? 'ring-2 ring-yellow-400' : ''}
        `}
      >
        {city.name}
        <span className="ml-1 text-[6px] opacity-80">{todayWeather.highTemp}°</span>
      </div>
    </div>
  );
};

export const PixelChinaMap: React.FC = () => {
  const {
    cities,
    currentCityId,
    setCurrentCity,
    toggleComparisonCity,
    comparisonCityIds,
  } = useWeatherStore();

  const p = 4;

  const chinaMapPixels = [
    [18, 8], [19, 8], [20, 8], [21, 8], [22, 8], [23, 8], [24, 8], [25, 8],
    [17, 9], [18, 9], [19, 9], [20, 9], [21, 9], [22, 9], [23, 9], [24, 9], [25, 9], [26, 9], [27, 9], [28, 9],
    [16, 10], [17, 10], [18, 10], [19, 10], [20, 10], [21, 10], [22, 10], [23, 10], [24, 10], [25, 10], [26, 10], [27, 10], [28, 10], [29, 10],
    [15, 11], [16, 11], [17, 11], [18, 11], [19, 11], [20, 11], [21, 11], [22, 11], [23, 11], [24, 11], [25, 11], [26, 11], [27, 11], [28, 11], [29, 11], [30, 11],
    [14, 12], [15, 12], [16, 12], [17, 12], [18, 12], [19, 12], [20, 12], [21, 12], [22, 12], [23, 12], [24, 12], [25, 12], [26, 12], [27, 12], [28, 12], [29, 12], [30, 12], [31, 12],
    [13, 13], [14, 13], [15, 13], [16, 13], [17, 13], [18, 13], [19, 13], [20, 13], [21, 13], [22, 13], [23, 13], [24, 13], [25, 13], [26, 13], [27, 13], [28, 13], [29, 13], [30, 13], [31, 13],
    [12, 14], [13, 14], [14, 14], [15, 14], [16, 14], [17, 14], [18, 14], [19, 14], [20, 14], [21, 14], [22, 14], [23, 14], [24, 14], [25, 14], [26, 14], [27, 14], [28, 14], [29, 14], [30, 14], [31, 14], [32, 14],
    [11, 15], [12, 15], [13, 15], [14, 15], [15, 15], [16, 15], [17, 15], [18, 15], [19, 15], [20, 15], [21, 15], [22, 15], [23, 15], [24, 15], [25, 15], [26, 15], [27, 15], [28, 15], [29, 15], [30, 15], [31, 15], [32, 15],
    [10, 16], [11, 16], [12, 16], [13, 16], [14, 16], [15, 16], [16, 16], [17, 16], [18, 16], [19, 16], [20, 16], [21, 16], [22, 16], [23, 16], [24, 16], [25, 16], [26, 16], [27, 16], [28, 16], [29, 16], [30, 16], [31, 16], [32, 16],
    [10, 17], [11, 17], [12, 17], [13, 17], [14, 17], [15, 17], [16, 17], [17, 17], [18, 17], [19, 17], [20, 17], [21, 17], [22, 17], [23, 17], [24, 17], [25, 17], [26, 17], [27, 17], [28, 17], [29, 17], [30, 17], [31, 17], [32, 17], [33, 17],
    [10, 18], [11, 18], [12, 18], [13, 18], [14, 18], [15, 18], [16, 18], [17, 18], [18, 18], [19, 18], [20, 18], [21, 18], [22, 18], [23, 18], [24, 18], [25, 18], [26, 18], [27, 18], [28, 18], [29, 18], [30, 18], [31, 18], [32, 18], [33, 18],
    [11, 19], [12, 19], [13, 19], [14, 19], [15, 19], [16, 19], [17, 19], [18, 19], [19, 19], [20, 19], [21, 19], [22, 19], [23, 19], [24, 19], [25, 19], [26, 19], [27, 19], [28, 19], [29, 19], [30, 19], [31, 19], [32, 19],
    [12, 20], [13, 20], [14, 20], [15, 20], [16, 20], [17, 20], [18, 20], [19, 20], [20, 20], [21, 20], [22, 20], [23, 20], [24, 20], [25, 20], [26, 20], [27, 20], [28, 20], [29, 20], [30, 20], [31, 20],
    [13, 21], [14, 21], [15, 21], [16, 21], [17, 21], [18, 21], [19, 21], [20, 21], [21, 21], [22, 21], [23, 21], [24, 21], [25, 21], [26, 21], [27, 21], [28, 21], [29, 21], [30, 21],
    [14, 22], [15, 22], [16, 22], [17, 22], [18, 22], [19, 22], [20, 22], [21, 22], [22, 22], [23, 22], [24, 22], [25, 22], [26, 22], [27, 22], [28, 22], [29, 22],
    [15, 23], [16, 23], [17, 23], [18, 23], [19, 23], [20, 23], [21, 23], [22, 23], [23, 23], [24, 23], [25, 23], [26, 23], [27, 23], [28, 23],
    [16, 24], [17, 24], [18, 24], [19, 24], [20, 24], [21, 24], [22, 24], [23, 24], [24, 24], [25, 24], [26, 24], [27, 24],
    [17, 25], [18, 25], [19, 25], [20, 25], [21, 25], [22, 25], [23, 25], [24, 25], [25, 25], [26, 25],
    [19, 26], [20, 26], [21, 26], [22, 26], [23, 26], [24, 26],
  ];

  const highlightPixels = [
    [18, 9], [19, 9], [20, 9], [21, 9], [22, 9], [23, 9], [24, 9], [25, 9],
    [17, 10], [18, 10], [19, 10], [20, 10], [21, 10], [22, 10], [23, 10], [24, 10], [25, 10], [26, 10], [27, 10],
    [16, 11], [17, 11], [18, 11], [19, 11], [20, 11], [21, 11], [22, 11], [23, 11], [24, 11], [25, 11], [26, 11], [27, 11], [28, 11],
    [15, 12], [16, 12], [17, 12], [18, 12], [19, 12], [20, 12], [21, 12], [22, 12], [23, 12], [24, 12], [25, 12], [26, 12], [27, 12], [28, 12], [29, 12],
    [14, 13], [15, 13], [16, 13], [17, 13], [18, 13], [19, 13], [20, 13], [21, 13], [22, 13], [23, 13], [24, 13], [25, 13], [26, 13], [27, 13], [28, 13], [29, 13], [30, 13],
    [13, 14], [14, 14], [15, 14], [16, 14], [17, 14], [18, 14], [19, 14], [20, 14], [21, 14], [22, 14], [23, 14], [24, 14], [25, 14], [26, 14], [27, 14], [28, 14], [29, 14], [30, 14], [31, 14],
  ];

  const cityPositions: Record<string, { x: number; y: number }> = {
    harbin: { x: 82, y: 18 },
    beijing: { x: 68, y: 32 },
    chengdu: { x: 42, y: 52 },
    shanghai: { x: 75, y: 55 },
    guangzhou: { x: 65, y: 82 },
  };

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <div
        className="relative"
        style={{
          width: 45 * p,
          height: 30 * p,
        }}
      >
        {chinaMapPixels.map(([x, y], i) => (
          <Pixel
            key={`map-${i}`}
            x={x}
            y={y}
            color="#2d5a3d"
            size={p}
          />
        ))}

        {highlightPixels.map(([x, y], i) => (
          <Pixel
            key={`highlight-${i}`}
            x={x}
            y={y}
            color="#3d7a52"
            size={p}
          />
        ))}

        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            boxShadow: 'inset 0 0 20px rgba(0,0,0,0.5)',
            borderRadius: '4px',
          }}
        />
      </div>

      {cities.map((city) => (
        <CityMarker
          key={city.id}
          cityId={city.id}
          x={cityPositions[city.id]?.x || 50}
          y={cityPositions[city.id]?.y || 50}
          onClick={() => {
            setCurrentCity(city.id);
            toggleComparisonCity(city.id);
          }}
          isSelected={currentCityId === city.id}
          isInComparison={comparisonCityIds.includes(city.id)}
        />
      ))}

      <div className="absolute bottom-4 left-4 right-4">
        <div className="flex items-center justify-center gap-4">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 border-2 border-yellow-400 bg-black/50" />
            <span className="font-pixel text-[8px] text-white/70">对比城市</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-white" />
            <span className="font-pixel text-[8px] text-white/70">当前选中</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PixelChinaMap;
