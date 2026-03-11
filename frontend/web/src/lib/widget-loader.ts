export interface WidgetInfo {
	type: string;
	displayName: string;
	description?: string;
	pluginId: string;
}

class WidgetLoader {
	private widgets = new Map<string, WidgetInfo>();
	private loadedPlugins = new Set<string>();
	private loadingPromises = new Map<string, Promise<void>>();
	private initPromise: Promise<void> | null = null;

	async initialize(): Promise<void> {
		if (this.initPromise) {
			return this.initPromise;
		}

		this.initPromise = this.doInitialize();
		return this.initPromise;
	}

	private async doInitialize(): Promise<void> {
		const response = await fetch("/api/widgets");
		if (!response.ok) {
			throw new Error(`Failed to fetch widgets: ${response.statusText}`);
		}

		const widgetList: WidgetInfo[] = await response.json();
		widgetList.forEach((widget) => {
			this.widgets.set(widget.type, widget);
		});
	}

	isInitialized(): boolean {
		return this.widgets.size > 0;
	}

	getWidget(type: string): WidgetInfo | undefined {
		return this.widgets.get(type);
	}

	getAllWidgets(): WidgetInfo[] {
		return Array.from(this.widgets.values());
	}

	async loadWidget(type: string): Promise<void> {
		await this.initialize();

		const widget = this.widgets.get(type);
		if (!widget) {
			throw new Error(`Unknown widget type: ${type}`);
		}

		if (this.loadedPlugins.has(widget.pluginId)) {
			return;
		}

		const existingPromise = this.loadingPromises.get(widget.pluginId);
		if (existingPromise) {
			return existingPromise;
		}

		const promise = this.loadBundle(type);
		this.loadingPromises.set(widget.pluginId, promise);

		try {
			await promise;
			this.loadedPlugins.add(widget.pluginId);
		} finally {
			this.loadingPromises.delete(widget.pluginId);
		}
	}

	private async loadBundle(type: string): Promise<void> {
		return new Promise((resolve, reject) => {
			const script = document.createElement("script");
			script.src = `/api/widgets/${type}/bundle.js`;
			script.async = true;

			script.onload = () => {
				resolve();
			};

			script.onerror = () => {
				reject(new Error(`Failed to load widget bundle: ${type}`));
			};

			document.head.appendChild(script);
		});
	}

	isLoaded(type: string): boolean {
		const widget = this.widgets.get(type);
		return widget ? this.loadedPlugins.has(widget.pluginId) : false;
	}
}

export const widgetLoader = new WidgetLoader();
