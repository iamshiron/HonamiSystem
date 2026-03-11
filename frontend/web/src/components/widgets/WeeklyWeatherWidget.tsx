import {HugeiconsIcon} from "@hugeicons/react";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "#/components/ui/card.tsx";
import type {WeeklyWeatherData} from "#/types/widgets.ts";
import {conditionIcons, conditionColors} from "./weather-utils.tsx";

interface WeeklyWeatherWidgetProps {
    data: WeeklyWeatherData;
}

export function WeeklyWeatherWidget({data}: WeeklyWeatherWidgetProps) {
    return (
        <Card size="sm" className="w-[420px]">
            <CardHeader className="border-b border-border/50 pb-3">
                <CardTitle className="flex items-center gap-2">
                    <span className="text-base">7-Day Forecast</span>
                    <span className="text-xs text-muted-foreground font-normal">
						{data.location}
					</span>
                </CardTitle>
            </CardHeader>
            <CardContent className="pt-3 px-2">
                <div className="space-y-1">
                    {data.days.map((day) => {
                        const DayIcon = conditionIcons[day.condition];
                        const color = conditionColors[day.condition];
                        return (
                            <div
                                key={day.day}
                                className="flex items-center gap-3 px-2 py-1.5 rounded-md hover:bg-muted/50 transition-colors"
                            >
                                <div className="w-12 text-xs text-muted-foreground">
                                    {day.day}
                                </div>
                                <div className="w-14 text-[10px] text-muted-foreground/60">
                                    {day.date}
                                </div>
                                <HugeiconsIcon icon={DayIcon} className={`size-5 ${color}`}/>
                                <div className="flex-1 flex items-center justify-end gap-2">
                                    <div className="flex items-center gap-1 w-12 justify-end">
										<span className="text-xs text-muted-foreground">
											{day.low}°
										</span>
                                    </div>
                                    <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-gradient-to-r from-blue-400 to-amber-400 rounded-full"
                                            style={{
                                                width: `${Math.min(
                                                    100,
                                                    Math.max(20, ((day.high - day.low) / 20) * 100),
                                                )}%`,
                                                marginLeft: `${Math.max(0, Math.min(80, ((day.low - 10) / 30) * 80))}%`,
                                            }}
                                        />
                                    </div>
                                    <div className="flex items-center gap-1 w-8 justify-end">
                                        <span className="text-xs font-medium">{day.high}°</span>
                                    </div>
                                </div>
                                <div className="w-10 text-[10px] text-blue-400 text-right">
                                    {day.precipitation}%
                                </div>
                            </div>
                        );
                    })}
                </div>
            </CardContent>
        </Card>
    );
}
