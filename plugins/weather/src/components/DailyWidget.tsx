import type { DailyWeatherData } from "../types";
import { conditionColors, getConditionIcon } from "../weather-utils";
import { HugeiconsIcon } from "@hugeicons/react";
import { SunriseIcon, SunsetIcon } from "@hugeicons/core-free-icons";

interface DailyWidgetProps {
    data: DailyWeatherData;
}

export function DailyWidget({ data }: DailyWidgetProps) {
    const currentColor = conditionColors[data.condition];
    const CurrentIcon = getConditionIcon(data.condition);

    return (
        <div class="w-[420px] bg-card border border-border rounded-lg shadow-sm">
            <div class="border-b border-border/50 pb-3 px-4 pt-4">
                <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2 font-semibold">
                        <HugeiconsIcon icon={CurrentIcon} className={`text-lg ${currentColor}`} size={18} />
                        <span class="text-base">Today's Weather</span>
                    </div>
                    <span class="text-xs text-muted-foreground">{data.date}</span>
                </div>
                <span class="text-xs text-muted-foreground -mt-1 block">
                    {data.location}
                </span>
            </div>
            <div class="pt-3 px-3 pb-3">
                {data.currentTemp !== undefined && (
                    <div class="flex items-center justify-center mb-4">
                        <span class="text-5xl font-light">{data.currentTemp}°</span>
                    </div>
                )}

                <div class="flex items-center justify-center gap-6 mb-4 pb-3 border-b border-border/50">
                    <div class="flex items-center gap-2">
                        <HugeiconsIcon icon={SunriseIcon} className="text-amber-400" size={18} />
                        <div class="text-center">
                            <p class="text-[10px] text-muted-foreground">Sunrise</p>
                            <p class="text-xs font-medium">{data.sunrise}</p>
                        </div>
                    </div>
                    <div class="h-6 w-px bg-border" />
                    <div class="flex items-center gap-2">
                        <HugeiconsIcon icon={SunsetIcon} className="text-orange-400" size={18} />
                        <div class="text-center">
                            <p class="text-[10px] text-muted-foreground">Sunset</p>
                            <p class="text-xs font-medium">{data.sunset}</p>
                        </div>
                    </div>
                </div>

                <div class="flex gap-1 overflow-x-auto pb-1">
                    {data.hourly.map((hour) => {
                        const color = conditionColors[hour.condition];
                        const icon = getConditionIcon(hour.condition);
                        const isCurrentHour = hour.hour === data.currentHour;
                        return (
                            <div
                                class={`flex flex-col items-center gap-1.5 min-w-[40px] px-1.5 py-2 rounded-lg transition-colors ${
                                    isCurrentHour ? "bg-primary/10 ring-1 ring-primary/20" : ""
                                }`}
                            >
                                <span
                                    class={`text-[10px] ${
                                        isCurrentHour
                                            ? "text-primary font-medium"
                                            : "text-muted-foreground"
                                    }`}
                                >
                                    {hour.hour}
                                </span>
                                <HugeiconsIcon icon={icon} className={`text-sm ${color}`} size={16} />
                                <span
                                    class={`text-xs ${isCurrentHour ? "font-medium" : ""}`}
                                >
                                    {hour.temperature}°
                                </span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
