import { Card, CardContent } from "#/components/ui/card.tsx";

interface TextWidgetProps {
	content: string;
}

export function TextWidget({ content }: TextWidgetProps) {
	return (
		<Card size="sm" className="bg-muted/30 border-border">
			<CardContent className="px-4 py-3">
				<p className="text-sm leading-relaxed whitespace-pre-wrap">{content}</p>
			</CardContent>
		</Card>
	);
}
