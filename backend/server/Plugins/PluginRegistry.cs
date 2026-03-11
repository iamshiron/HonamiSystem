using Shiron.HonamiSystem.SDK;

namespace Shiron.HonamiSystem.Server.Plugins;

public class PluginRegistry {
    private readonly List<HonamiPlugin> _plugins = [];
    private HonamiPlugin[] _pluginSnapshot = [];
    private Dictionary<string, HonamiPlugin> _widgetToPlugin = [];

    public void RegisterPlugin(HonamiPlugin plugin) {
        _plugins.Add(plugin);
        _pluginSnapshot = [.. _plugins];
        RebuildWidgetMap();
    }

    public void InitializePlugins() {
        for (var i = 0; i < _plugins.Count; ++i) {
            _plugins[i].OnInit();
        }
    }

    public IReadOnlyList<PluginInfo> GetAllPlugins() {
        return _pluginSnapshot.Select(p => new PluginInfo {
            Id = p.Id,
            Group = p.Group,
            Name = p.Name,
            Version = p.Version,
            WidgetCount = p.Widgets.Count
        }).ToList();
    }

    public IReadOnlyList<WidgetInfo> GetAllWidgets() {
        var widgets = new List<WidgetInfo>();
        foreach (var plugin in _pluginSnapshot) {
            foreach (var widget in plugin.Widgets) {
                widgets.Add(new WidgetInfo {
                    Type = widget.Type,
                    DisplayName = widget.DisplayName,
                    Description = widget.Description,
                    PluginId = plugin.Id
                });
            }
        }
        return widgets;
    }

    public Stream? GetWidgetBundle(string widgetType) {
        if (!_widgetToPlugin.TryGetValue(widgetType, out var plugin)) {
            return null;
        }
        return plugin.GetFrontendBundle();
    }

    public Stream? GetWidgetStyles(string widgetType) {
        if (!_widgetToPlugin.TryGetValue(widgetType, out var plugin)) {
            return null;
        }
        return plugin.GetFrontendStyles();
    }

    public HonamiPlugin? GetPluginForWidget(string widgetType) {
        return _widgetToPlugin.GetValueOrDefault(widgetType);
    }

    private void RebuildWidgetMap() {
        _widgetToPlugin = [];
        foreach (var plugin in _plugins) {
            foreach (var widget in plugin.Widgets) {
                _widgetToPlugin[widget.Type] = plugin;
            }
        }
    }
}

public class PluginInfo {
    public required string Id { get; init; }
    public required string Group { get; init; }
    public required string Name { get; init; }
    public required string Version { get; init; }
    public required int WidgetCount { get; init; }
}

public class WidgetInfo {
    public required string Type { get; init; }
    public required string DisplayName { get; init; }
    public string? Description { get; init; }
    public required string PluginId { get; init; }
}
