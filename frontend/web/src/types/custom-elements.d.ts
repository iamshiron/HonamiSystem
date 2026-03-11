import "react";

declare module "react" {
	namespace JSX {
		interface IntrinsicElements {
			"honami-widget": React.DetailedHTMLProps<
				React.HTMLAttributes<HTMLElement> & {
					type: string;
					"data-payload": string;
				},
				HTMLElement
			>;
		}
	}
}
