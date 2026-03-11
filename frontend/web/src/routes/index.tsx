import {Button} from "#/components/ui/button";
import {Card, CardTitle, CardHeader, CardContent, CardDescription} from "#/components/ui/card";
import {createFileRoute} from "@tanstack/react-router";

export const Route = createFileRoute("/")({component: App});

function App() {
    return (
        <main className="page-wrap p-4">
            <Button>Test Button</Button>

            <Card>
                <CardHeader>
                    <CardTitle>Card Title</CardTitle>
                    <CardDescription>Card Description</CardDescription>
                </CardHeader>

                <CardContent>
                    <p>Card Content</p>
                    <Button>Test Button</Button>
                </CardContent>
            </Card>
        </main>
    );
}
