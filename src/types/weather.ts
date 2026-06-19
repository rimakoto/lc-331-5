export type WeatherType = 'sunny' | 'cloudy' | 'rainy' | 'thunderstorm' | 'partly-cloudy';

export interface DailyWeather {
  date: string;
  dayName: string;
  weatherType: WeatherType;
  highTemp: number;
  lowTemp: number;
}

export interface City {
  id: string;
  name: string;
  weather: DailyWeather[];
}

export interface WeatherColors {
  bgFrom: string;
  bgTo: string;
  accent: string;
  text: string;
}
