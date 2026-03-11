import { HugeiconsIcon } from "@hugeicons/react";
import { SunriseIcon, SunsetIcon } from "@hugeicons/core-free-icons";
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from "#/components/ui/card.tsx";
import type { DailyWeatherData } from "#/types/widgets.ts";
import { conditionIcons, conditionColors } from "./weather-utils.tsx";

interface DailyWeatherWidgetProps {
	data: DailyWeatherData;
}

export function DailyWeatherWidget({ data }: DailyWeatherWidgetProps) {
	const CurrentIcon = conditionIcons[data.condition];
	const currentColor = conditionColors[data.condition];

	return (
		<Card size="sm" className="w-[420px]">
			<CardHeader className="border-b border-border/50 pb-3">
				<div className="flex items-center justify-between">
					<CardTitle className="flex items-center gap-2">
						<HugeiconsIcon
							icon={CurrentIcon}
							className={`size-5 ${currentColor}`}
						/>
						<span className="text-base">Today's Weather</span>
					</CardTitle>
					<span className="text-xs text-muted-foreground">{data.date}</span>
				</div>
				<span className="text-xs text-muted-foreground -mt-1">
					{data.location}
				</span>
			</CardHeader>
			<CardContent className="pt-3 px-3">
				{data.currentTemp !== undefined && (
					<div className="flex items-center justify-center mb-4">
						<span className="text-5xl font-light">{data.currentTemp}°</span>
					</div>
				)}

				<div className="flex items-center justify-center gap-6 mb-4 pb-3 border-b border-border/50">
					<div className="flex items-center gap-2">
						<HugeiconsIcon
							icon={SunriseIcon}
							className="size-4 text-amber-500"
						/>
						<div className="text-center">
							<p className="text-[10px] text-muted-foreground">Sunrise</p>
							<p className="text-xs font-medium">{data.sunrise}</p>
						</div>
					</div>
					<div className="h-6 w-px bg-border" />
					<div className="flex items-center gap-2">
						<HugeiconsIcon
							icon={SunsetIcon}
							className="size-4 text-orange-500"
						/>
						<div className="text-center">
							<p className="text-[10px] text-muted-foreground">Sunset</p>
							<p className="text-xs font-medium">{data.sunset}</p>
						</div>
					</div>
				</div>

				<div className="flex gap-1 overflow-x-auto pb-1">
					{data.hourly.map((hour) => {
						const HourIcon = conditionIcons[hour.condition];
						const color = conditionColors[hour.condition];
						const isCurrentHour = hour.hour === data.currentHour;
						return (
							<div
								key={hour.hour}
								className={`flex flex-col items-center gap-1.5 min-w-[40px] px-1.5 py-2 rounded-lg transition-colors ${
									isCurrentHour ? "bg-primary/10 ring-1 ring-primary/20" : ""
								}`}
							>
								<span
									className={`text-[10px] ${
										isCurrentHour
											? "text-primary font-medium"
											: "text-muted-foreground"
									}`}
								>
									{hour.hour}
								</span>
								<HugeiconsIcon icon={HourIcon} className={`size-4 ${color}`} />
								<span
									className={`text-xs ${isCurrentHour ? "font-medium" : ""}`}
								>
									{hour.temperature}°
								</span>
							</div>
						);
					})}
				</div>
			</CardContent>
		</Card>
	);
}
