# HonamiSystem — .NET 10 + React 19 + Nx monorepo

> **Use pnpm** (not npm/yarn). **Use podman** (not docker).

## Commands

### Frontend (`frontend/web`)
```bash
pnpm dev        # Dev server (port 1910)
pnpm build      # Production build
```

### Backend (`backend/server`)
```bash
dotnet run      # API server (port 1920)
dotnet ef migrations add <Name>   # Create migration
dotnet ef database update         # Apply migrations
```

### Infrastructure
```bash
podman compose up -d          # Start all services
podman compose down -v        # Stop and remove volumes
```

### Root
```bash
pnpm format           # Format with Biome
pnpm exec nx graph    # Visualize project graph
```

## Reference

- Architecture: `docs/architecture.md`
- Environment: `.env.example`
