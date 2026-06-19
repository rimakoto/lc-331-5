import { WeatherType, WeatherColors } from '../types/weather';

export const getWeatherColors = (type: WeatherType): WeatherColors => {
  const colors: Record<WeatherType, WeatherColors> = {
    sunny: {
      bgFrom: '#ff9a56',
      bgTo: '#ff6b35',
      accent: '#ffd700',
      text: '#fff8e7',
    },
    'partly-cloudy': {
      bgFrom: '#7eb8da',
      bgTo: '#5a9bc7',
      accent: '#ffe066',
      text: '#e8f4fc',
    },
    cloudy: {
      bgFrom: '#6b7b8c',
      bgTo: '#4a5568',
      accent: '#a8c5ff',
      text: '#e2e8f0',
    },
    rainy: {
      bgFrom: '#2c5282',
      bgTo: '#1a365d',
      accent: '#63b3ed',
      text: '#bee3f8',
    },
    thunderstorm: {
      bgFrom: '#44337a',
      bgTo: '#1a1a2e',
      accent: '#f6e05e',
      text: '#e9d8fd',
    },
  };
  return colors[type];
};

export const getWeatherLabel = (type: WeatherType): string => {
  const labels: Record<WeatherType, string> = {
    sunny: '晴',
    'partly-cloudy': '多云',
    cloudy: '阴',
    rainy: '雨',
    thunderstorm: '雷暴',
  };
  return labels[type];
};
