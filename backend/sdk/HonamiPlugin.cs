namespace Shiron.HonamiSystem.SDK;

public abstract class HonamiPlugin(string group, string name, string version) {
    public string Group { get; init; } = group;
    public string Name { get; init; } = name;
    public string Version { get; init; } = version;
    public string Id => $"{Group}.{Name}";

    public abstract void OnInit();
    public abstract void OnDispose();

    public virtual IReadOnlyList<WidgetDefinition> Widgets => [];
    public virtual Stream? GetFrontendBundle() => null;
    public virtual Stream? GetFrontendStyles() => null;
}
