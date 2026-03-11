using Shiron.HonamiSystem.Server.Plugins;

namespace Shiron.HonamiSystem.Server.Endpoints;

public static class WidgetEndpoints {
    public static IEndpointRouteBuilder MapWidgetEndpoints(this IEndpointRouteBuilder app, PluginRegistry pluginRegistry) {
        var apiGroup = app.MapGroup("/api");

        apiGroup.MapGet("/plugins", () => {
            var plugins = pluginRegistry.GetAllPlugins();
            return Results.Ok(plugins);
        });

        apiGroup.MapGet("/widgets", () => {
            var widgets = pluginRegistry.GetAllWidgets();
            return Results.Ok(widgets);
        });

        apiGroup.MapGet("/widgets/{type}/bundle.js", (string type) => {
            var bundle = pluginRegistry.GetWidgetBundle(type);
            if (bundle is null) {
                return Results.NotFound(new { Error = $"Widget '{type}' not found or has no frontend bundle" });
            }
            return Results.Stream(bundle, "application/javascript");
        });

        apiGroup.MapGet("/widgets/{type}/bundle.css", (string type) => {
            var styles = pluginRegistry.GetWidgetStyles(type);
            if (styles is null) {
                return Results.NotFound(new { Error = $"Widget '{type}' not found or has no styles" });
            }
            return Results.Stream(styles, "text/css");
        });

        return app;
    }
}
