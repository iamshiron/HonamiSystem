import type { WeatherCondition } from "./types.ts";

const conditionIcons: Record<WeatherCondition, string> = {
    sunny: "☀",
    cloudy: "☁",
    rainy: "🌧",
    snowy: "❄",
    stormy: "⛈",
    "partly-cloudy": "⛅",
};

const conditionColors: Record<WeatherCondition, string> = {
    sunny: "text-amber-500",
    cloudy: "text-slate-400",
    rainy: "text-blue-400",
    snowy: "text-cyan-300",
    stormy: "text-purple-500",
    "partly-cloudy": "text-amber-400",
};

const conditionBackgrounds: Record<WeatherCondition, string> = {
    sunny: "bg-amber-500/10",
    cloudy: "bg-slate-400/10",
    rainy: "bg-blue-400/10",
    snowy: "bg-cyan-300/10",
    stormy: "bg-purple-500/10",
    "partly-cloudy": "bg-amber-400/10",
};

export function getConditionIcon(condition: WeatherCondition): string {
    return conditionIcons[condition];
}

export function getConditionColor(condition: WeatherCondition): string {
    return conditionColors[condition];
}

export function getConditionBackground(condition: WeatherCondition): string {
    return conditionBackgrounds[condition];
}

export { conditionIcons, conditionColors, conditionBackgrounds };
