import { create } from 'zustand';
import { City } from '../types/weather';
import { cities } from '../data/mockWeather';

type ViewMode = 'single' | 'comparison' | 'map';

interface WeatherState {
  cities: City[];
  currentCityId: string;
  currentCity: City;
  isAutoScroll: boolean;
  viewMode: ViewMode;
  comparisonCityIds: string[];
  setCurrentCity: (cityId: string) => void;
  toggleAutoScroll: () => void;
  setAutoScroll: (value: boolean) => void;
  setViewMode: (mode: ViewMode) => void;
  toggleComparisonCity: (cityId: string) => void;
  setComparisonCities: (cityIds: string[]) => void;
}

export const useWeatherStore = create<WeatherState>((set, get) => ({
  cities,
  currentCityId: cities[0].id,
  currentCity: cities[0],
  isAutoScroll: true,
  viewMode: 'single',
  comparisonCityIds: [cities[0].id, cities[1].id, cities[2].id],
  setCurrentCity: (cityId: string) => {
    const city = get().cities.find(c => c.id === cityId);
    if (city) {
      set({ currentCityId: cityId, currentCity: city });
    }
  },
  toggleAutoScroll: () => set(state => ({ isAutoScroll: !state.isAutoScroll })),
  setAutoScroll: (value: boolean) => set({ isAutoScroll: value }),
  setViewMode: (mode: ViewMode) => set({ viewMode: mode }),
  toggleComparisonCity: (cityId: string) => {
    set(state => {
      const exists = state.comparisonCityIds.includes(cityId);
      if (exists) {
        if (state.comparisonCityIds.length > 1) {
          return {
            comparisonCityIds: state.comparisonCityIds.filter(id => id !== cityId),
          };
        }
        return state;
      } else {
        if (state.comparisonCityIds.length < 3) {
          return {
            comparisonCityIds: [...state.comparisonCityIds, cityId],
          };
        } else {
          return {
            comparisonCityIds: [...state.comparisonCityIds.slice(1), cityId],
          };
        }
      }
    });
  },
  setComparisonCities: (cityIds: string[]) => {
    set({ comparisonCityIds: cityIds.slice(0, 3) });
  },
}));
