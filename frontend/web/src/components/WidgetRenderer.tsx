import { useEffect, useState } from "react";
import { widgetLoader } from "#/lib/widget-loader";

interface WidgetRendererProps {
	type: string;
	data: unknown;
}

export function WidgetRenderer({ type, data }: WidgetRendererProps) {
	const [isLoaded, setIsLoaded] = useState(widgetLoader.isLoaded(type));
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		if (widgetLoader.isLoaded(type)) {
			setIsLoaded(true);
			return;
		}

		widgetLoader
			.loadWidget(type)
			.then(() => setIsLoaded(true))
			.catch((err) => {
				setError(err.message);
				console.error(`Failed to load widget ${type}:`, err);
			});
	}, [type]);

	if (error) {
		return (
			<div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg text-sm text-destructive">
				Failed to load widget: {error}
			</div>
		);
	}

	if (!isLoaded) {
		return (
			<div className="p-3 bg-muted/50 rounded-lg animate-pulse">
				<div className="h-4 bg-muted rounded w-1/2 mb-2" />
				<div className="h-3 bg-muted rounded w-3/4" />
			</div>
		);
	}

	return <honami-widget type={type} data-payload={JSON.stringify(data)} />;
}
