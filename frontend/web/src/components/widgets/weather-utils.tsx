import {
	SunriseIcon,
	CloudIcon,
	CloudMidRainIcon,
	CloudSnowIcon,
	CloudAngledRainZapIcon,
} from "@hugeicons/core-free-icons";
import type { WeatherCondition } from "#/types/widgets.ts";

export const conditionIcons = {
	sunny: SunriseIcon,
	cloudy: CloudIcon,
	rainy: CloudMidRainIcon,
	snowy: CloudSnowIcon,
	stormy: CloudAngledRainZapIcon,
	"partly-cloudy": CloudIcon,
};

export const conditionColors: Record<WeatherCondition, string> = {
	sunny: "text-amber-500",
	cloudy: "text-slate-400",
	rainy: "text-blue-400",
	snowy: "text-cyan-300",
	stormy: "text-purple-500",
	"partly-cloudy": "text-amber-400",
};

export const conditionBackgrounds: Record<WeatherCondition, string> = {
	sunny: "bg-amber-500/10",
	cloudy: "bg-slate-400/10",
	rainy: "bg-blue-400/10",
	snowy: "bg-cyan-300/10",
	stormy: "bg-purple-500/10",
	"partly-cloudy": "bg-amber-400/10",
};

export function getConditionIcon(condition: WeatherCondition) {
	return conditionIcons[condition];
}

export function getConditionColor(condition: WeatherCondition) {
	return conditionColors[condition];
}
