using System.Reflection;
using Shiron.HonamiSystem.SDK;

namespace Shiron.HonamiSystem.Weather;

public class WeatherPlugin : HonamiPlugin {
    public WeatherPlugin() : base("io.shiron", "weather", "1.0.0") { }

    public override IReadOnlyList<WidgetDefinition> Widgets => [
        new() { Type = "weather-daily", DisplayName = "Daily Weather", Description = "Shows hourly weather for the current day" },
        new() { Type = "weather-weekly", DisplayName = "Weekly Forecast", Description = "Shows 7-day weather forecast" }
    ];

    public override Stream? GetFrontendBundle() {
        var assembly = Assembly.GetExecutingAssembly();
        return assembly.GetManifestResourceStream("Shiron.HonamiSystem.Weather.Resources.frontend.js");
    }

    public override Stream? GetFrontendStyles() {
        var assembly = Assembly.GetExecutingAssembly();
        return assembly.GetManifestResourceStream("Shiron.HonamiSystem.Weather.Resources.frontend.css");
    }

    public override void OnInit() { }
    public override void OnDispose() { }
}
