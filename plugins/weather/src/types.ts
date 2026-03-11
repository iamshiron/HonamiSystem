export type WeatherCondition =
    | "sunny"
    | "cloudy"
    | "rainy"
    | "snowy"
    | "stormy"
    | "partly-cloudy";

export interface WeeklyWeatherData {
    location: string;
    days: {
        day: string;
        date: string;
        high: number;
        low: number;
        condition: WeatherCondition;
        precipitation: number;
    }[];
}

export interface DailyWeatherData {
    location: string;
    date: string;
    sunrise: string;
    sunset: string;
    condition: WeatherCondition;
    hourly: {
        hour: string;
        temperature: number;
        condition: WeatherCondition;
    }[];
    currentTemp?: number;
    currentHour?: string;
}

export type WidgetData = WeeklyWeatherData | DailyWeatherData | Record<string, never>;

export interface WidgetProps {
    type: string;
    data: WidgetData;
}
