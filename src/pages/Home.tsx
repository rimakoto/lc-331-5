import React from 'react';
import { useWeatherStore } from '../store/useWeatherStore';
import { getWeatherColors, getWeatherLabel } from '../utils/weatherColors';
import WeatherIcon from '../components/WeatherIcon';
import WeatherBar from '../components/WeatherBar';
import ComparisonWeatherBar from '../components/ComparisonWeatherBar';
import CitySelector from '../components/CitySelector';
import ModeToggle from '../components/ModeToggle';
import PixelChinaMap from '../components/PixelChinaMap';
import PixelBackground from '../components/PixelBackground';

export default function Home() {
  const { currentCity, isAutoScroll, toggleAutoScroll, viewMode, comparisonCityIds, cities } = useWeatherStore();
  const todayWeather = currentCity.weather[0];
  const colors = getWeatherColors(todayWeather.weatherType);

  const comparisonCities = comparisonCityIds
    .map(id => cities.find(c => c.id === id))
    .filter(Boolean);

  const renderSingleView = () => (
    <main className="flex-1 flex flex-col items-center justify-center px-4">
      <div className="flex flex-col items-center gap-4 md:gap-6">
        <div
          className="font-pixel text-white pixel-text-shadow text-xl md:text-3xl lg:text-4xl"
          style={{ color: colors.text }}
        >
          {currentCity.name}
        </div>

        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10">
          <div className="scale-150 md:scale-200">
            <WeatherIcon type={todayWeather.weatherType} size={4} />
          </div>

          <div className="flex flex-col items-center md:items-start gap-2">
            <div
              className="font-pixel text-5xl md:text-7xl lg:text-8xl pixel-text-shadow"
              style={{ color: colors.accent }}
            >
              {todayWeather.highTemp}°
            </div>
            <div
              className="font-pixel text-sm md:text-xl pixel-text-shadow"
              style={{ color: colors.text }}
            >
              {getWeatherLabel(todayWeather.weatherType)}
            </div>
            <div
              className="font-pixel text-[10px] md:text-sm opacity-80"
              style={{ color: colors.text }}
            >
              最低 {todayWeather.lowTemp}°
            </div>
          </div>
        </div>

        <div
          className="font-pixel text-[8px] md:text-sm opacity-70 mt-4 animate-pixel-blink"
          style={{ color: colors.text }}
        >
          ◀ 左右滑动查看未来天气 ▶
        </div>
      </div>
    </main>
  );

  const renderComparisonView = () => (
    <main className="flex-1 flex flex-col items-center justify-center px-2 py-4">
      <div className="w-full flex-1 flex flex-col gap-2">
        <div className="flex items-center justify-between px-2">
          <div
            className="font-pixel text-[10px] md:text-sm pixel-text-shadow"
            style={{ color: colors.accent }}
          >
            ◉◉◉ 三城对比模式
          </div>
          <div className="font-pixel text-[8px] md:text-[10px] text-white/60">
            点击城市栏切换 · 当前显示 {comparisonCities.length}/3
          </div>
        </div>

        <div className="flex-1 min-h-0">
          <ComparisonWeatherBar />
        </div>

        <div className="flex items-center justify-center gap-2 px-2">
          {comparisonCities.map((city, idx) => city && (
            <div
              key={city.id}
              className="flex items-center gap-1 font-pixel text-[8px] text-white/70"
            >
              <span className="text-yellow-400">{idx + 1}.</span>
              <span>{city.name}</span>
              <span className="text-white/50">
                {city.weather[0].highTemp}°/{city.weather[0].lowTemp}°
              </span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );

  const renderMapView = () => (
    <main className="flex-1 flex flex-col items-center justify-center px-2 py-4">
      <div className="w-full flex-1 flex flex-col">
        <div className="flex items-center justify-between px-2 mb-2">
          <div
            className="font-pixel text-[10px] md:text-sm pixel-text-shadow"
            style={{ color: colors.accent }}
          >
            ▣ 全国天气地图
          </div>
          <div className="font-pixel text-[8px] md:text-[10px] text-white/60">
            点击城市查看详情 · 黄色边框=对比城市
          </div>
        </div>

        <div className="flex-1 min-h-0 border-2 border-white/30 bg-pixel-bg/50">
          <PixelChinaMap />
        </div>

        <div className="mt-2 px-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <WeatherIcon type={todayWeather.weatherType} size={1} />
              <span className="font-pixel text-[8px] text-white">
                {currentCity.name}: {getWeatherLabel(todayWeather.weatherType)} {todayWeather.highTemp}°
              </span>
            </div>
            <div className="font-pixel text-[8px] text-white/50">
              对比: {comparisonCities.map(c => c?.name).join(' · ')}
            </div>
          </div>
        </div>
      </div>
    </main>
  );

  const renderFooter = () => {
    if (viewMode === 'single') {
      return (
        <footer className="relative">
          <div
            className="absolute inset-x-0 bottom-full h-8"
            style={{
              background: `linear-gradient(to top, ${colors.bgTo}cc, transparent)`,
            }}
          />

          <div
            className="relative border-t-4 border-b-0 py-3 md:py-4"
            style={{
              backgroundColor: '#0f3460',
              borderColor: colors.accent,
              boxShadow: `0 -4px 0 ${colors.accent}, inset 0 2px 0 ${colors.accent}55`,
            }}
          >
            <div className="flex items-center justify-between px-4 mb-2">
              <div
                className="font-pixel text-[8px] md:text-[10px] pixel-text-shadow"
                style={{ color: colors.accent }}
              >
                未来天气预报
              </div>
              <button
                onClick={toggleAutoScroll}
                className={`font-pixel text-[8px] md:text-[10px] px-3 py-1 border-2 transition-all
                  ${isAutoScroll
                    ? 'bg-green-600 border-green-400 text-white'
                    : 'bg-gray-700 border-gray-500 text-gray-300'
                  }
                `}
              >
                {isAutoScroll ? '● 自动滚动' : '○ 手动模式'}
              </button>
            </div>

            <WeatherBar />

            <div
              className="absolute left-0 right-0 bottom-0 h-1"
              style={{ backgroundColor: colors.accent }}
            />
          </div>
        </footer>
      );
    }
    return null;
  };

  return (
    <div className="relative w-full h-screen overflow-hidden">
      <PixelBackground />

      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background: `linear-gradient(135deg, ${colors.bgFrom} 0%, ${colors.bgTo} 100%)`,
          opacity: viewMode === 'single' ? 1 : 0.6,
        }}
      />

      <div className="relative z-10 flex flex-col h-full">
        <header className="flex items-center justify-between p-4 md:p-6 gap-2">
          <div className="flex items-center gap-3">
            <div className="font-pixel text-white pixel-text-shadow text-[10px] md:text-sm">
              ☁ 像素天气
            </div>
          </div>

          <div className="flex items-center gap-2">
            <ModeToggle />
            <CitySelector />
          </div>
        </header>

        {viewMode === 'single' && renderSingleView()}
        {viewMode === 'comparison' && renderComparisonView()}
        {viewMode === 'map' && renderMapView()}

        {renderFooter()}
      </div>
    </div>
  );
}
