import React from 'react';
import { useWeatherStore } from '../store/useWeatherStore';

type ViewMode = 'single' | 'comparison' | 'map';

export const ModeToggle: React.FC = () => {
  const { viewMode, setViewMode } = useWeatherStore();

  const modes: { id: ViewMode; label: string; icon: string }[] = [
    { id: 'single', label: '单城市', icon: '●' },
    { id: 'comparison', label: '对比', icon: '◉◉◉' },
    { id: 'map', label: '地图', icon: '▣' },
  ];

  return (
    <div className="flex items-center gap-1 bg-pixel-bg border-2 border-white">
      {modes.map((mode) => (
        <button
          key={mode.id}
          onClick={() => setViewMode(mode.id)}
          className={`font-pixel text-[8px] md:text-[10px] px-2 md:px-3 py-1 md:py-2 transition-all
            ${viewMode === mode.id
              ? 'bg-pixel-accent text-white'
              : 'text-white/70 hover:bg-pixel-bgLight'
            }
          `}
        >
          <span className="mr-1">{mode.icon}</span>
          <span className="hidden md:inline">{mode.label}</span>
        </button>
      ))}
    </div>
  );
};

export default ModeToggle;
