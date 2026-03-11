import { render } from "preact";
import { DailyWidget } from "./components/DailyWidget";
import { WeeklyWidget } from "./components/WeeklyWidget";
import type { DailyWeatherData, WeeklyWeatherData } from "./types";
import "./styles.css";

const styleCache = new Map<string, string>();

async function loadStyles(widgetType: string): Promise<string> {
    if (styleCache.has(widgetType)) {
        return styleCache.get(widgetType)!;
    }
    
    const response = await fetch(`/api/widgets/${widgetType}/bundle.css`);
    if (!response.ok) {
        console.warn(`Failed to load styles for ${widgetType}`);
        return "";
    }
    
    const css = await response.text();
    styleCache.set(widgetType, css);
    return css;
}

class HonamiWidgetElement extends HTMLElement {
    async connectedCallback() {
        const type = this.getAttribute("type");
        const payloadRaw = this.getAttribute("data-payload") || "{}";
        const payload = JSON.parse(payloadRaw);

        const shadow = this.attachShadow({ mode: "open" });

        const style = document.createElement("style");
        const css = await loadStyles(type || "");
        style.textContent = css;
        shadow.appendChild(style);

        const container = document.createElement("div");
        shadow.appendChild(container);

        if (type === "weather-daily") {
            render(<DailyWidget data={payload as DailyWeatherData} />, container);
        } else if (type === "weather-weekly") {
            render(<WeeklyWidget data={payload as WeeklyWeatherData} />, container);
        } else {
            container.innerHTML = `
                <div class="p-3 bg-red-100 border border-red-200 rounded-lg">
                    <p>Unknown widget type: <code>${type}</code></p>
                </div>
            `;
        }
    }
}

customElements.define("honami-widget", HonamiWidgetElement);
console.log("[HonamiWeatherPlugin] Custom element registered");
