import type { WeeklyWeatherData } from "../types";
import { conditionColors } from "../weather-utils";

interface WeeklyWidgetProps {
    data: WeeklyWeatherData;
}

export function WeeklyWidget({ data }: WeeklyWidgetProps) {
    return (
        <div class="w-[420px] bg-card border border-border rounded-lg shadow-sm">
            <div class="border-b border-border/50 pb-3 px-4 pt-4">
                <div class="flex items-center gap-2 font-semibold">
                    <span class="text-base">7-Day Forecast</span>
                    <span class="text-xs text-muted-foreground font-normal">
                        {data.location}
                    </span>
                </div>
            </div>
            <div class="pt-3 px-2 pb-3">
                <div class="space-y-1">
                    {data.days.map((day) => {
                        const color = conditionColors[day.condition];
                        return (
                            <div
                                class="flex items-center gap-3 px-2 py-1.5 rounded-md hover:bg-muted/50 transition-colors"
                            >
                                <div class="w-12 text-xs text-muted-foreground">
                                    {day.day}
                                </div>
                                <div class="w-14 text-[10px] text-muted-foreground/60">
                                    {day.date}
                                </div>
                                <span class={`text-lg ${color}`}>
                                    {day.condition === "sunny" && "☀"}
                                    {day.condition === "cloudy" && "☁"}
                                    {day.condition === "rainy" && "🌧"}
                                    {day.condition === "snowy" && "❄"}
                                    {day.condition === "stormy" && "⛈"}
                                    {day.condition === "partly-cloudy" && "⛅"}
                                </span>
                                <div class="flex-1 flex items-center justify-end gap-2">
                                    <div class="flex items-center gap-1 w-12 justify-end">
                                        <span class="text-xs text-muted-foreground">
                                            {day.low}°
                                        </span>
                                    </div>
                                    <div class="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
                                        <div
                                            class="h-full bg-gradient-to-r from-blue-400 to-amber-400 rounded-full"
                                            style={{
                                                width: `${Math.min(
                                                    100,
                                                    Math.max(20, ((day.high - day.low) / 20) * 100),
                                                )}%`,
                                                marginLeft: `${Math.max(0, Math.min(80, ((day.low - 10) / 30) * 80))}%`,
                                            }}
                                        />
                                    </div>
                                    <div class="flex items-center gap-1 w-8 justify-end">
                                        <span class="text-xs font-medium">{day.high}°</span>
                                    </div>
                                </div>
                                <div class="w-10 text-[10px] text-blue-400 text-right">
                                    {day.precipitation}%
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
