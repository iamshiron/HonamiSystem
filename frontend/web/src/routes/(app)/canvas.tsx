import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/(app)/canvas')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/(app)/canvas"!</div>
}
