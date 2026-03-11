import {createFileRoute, Link, Outlet, type LinkOptions} from '@tanstack/react-router'
import {Chat01Icon, TextIcon, WorkflowSquare06Icon, Image03Icon, LibrariesIcon, FolderIcon, SettingsIcon} from "@hugeicons/core-free-icons";
import {Button} from "#/components/ui/button.tsx";
import {HugeiconsIcon, type IconSvgElement} from "@hugeicons/react";
import {ModeToggle} from "#/components/mode-toggle.tsx";

export const Route = createFileRoute('/(app)')({
    component: RouteComponent,
})

type ValidPath = NonNullable<LinkOptions['to']>;

interface Page {
    name: string
    icon: IconSvgElement
}

const pages: Partial<Record<ValidPath, Page>> = {
    "/chat": {
        name: 'Chat',
        icon: Chat01Icon
    },
    "/txt2img": {
        name: 'Text to Image',
        icon: TextIcon
    },
    "/workflow": {
        name: "Workflow Editor",
        icon: WorkflowSquare06Icon
    },
    "/canvas": {
        name: "Canvas",
        icon: Image03Icon
    },
    "/library": {
        name: "Library",
        icon: LibrariesIcon
    },
    "/outputs": {
        name: "Outputs",
        icon: FolderIcon
    }
};

function RouteComponent() {
    const pageEntries = Object.entries(pages) as [ValidPath, Page][]

    return (
        <div className="flex flex-col w-full h-full overflow-hidden">
            {/* Header */}
            <header className="flex-none flex items-center p-2">
                <h1 className="text-2xl">Honami System</h1>
            </header>

            <div className="flex flex-1 min-h-0 w-full">
                {/* Sidebar navigation */}
                <aside className="flex w-12 h-full flex-col justify-between">
                    <div className="flex flex-col gap-2 p-2">
                        {pageEntries.map(([path, page]) => (
                            <Link
                                key={path}
                                to={path}
                            >
                                {({isActive}) => (
                                    <Button
                                        className="w-8 h-8 cursor-pointer"
                                        size="icon"
                                        variant={isActive ? 'default' : 'outline'}
                                    >
                                        <HugeiconsIcon
                                            icon={page.icon}
                                        />
                                    </Button>
                                )}
                            </Link>
                        ))}
                    </div>

                    <div className="flex flex-col gap-2 p-2">
                        <ModeToggle className="w-8 h-8 cursor-pointer"/>

                        <Button className="w-8 h-8 cursor-pointer">
                            <HugeiconsIcon icon={SettingsIcon}/>
                        </Button>
                    </div>
                </aside>

                {/* Main Content Area */}
                <main className="flex-1 overflow-auto bg-background-2 rounded-tl-lg p-1">
                    <Outlet/>
                </main>
            </div>
        </div>
    )
}
