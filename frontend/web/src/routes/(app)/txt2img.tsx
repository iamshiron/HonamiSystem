import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/(app)/txt2img')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/(app)/txt2img"!</div>
}
